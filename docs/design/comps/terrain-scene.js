// Shared helpers for the comps: turn window.MAUA_TERRAIN into three.js geometry.
// A classic script (not a module) so the comps open from the file system: Chrome refuses local
// module imports over file://. Every function takes the THREE namespace as an argument.
// World units: the heightmap is SIZE units wide, centred on the origin, x east, z south, y up.
// The real app builds the same thing in React Three Fiber from public/terrain/.

(() => {
const SIZE = 10;

function heights(data) {
	const bin = atob(data.heights);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return new Uint16Array(bytes.buffer);
}

/** Returns a sampler and the world transform for a given vertical exaggeration. */
function frame(data, exaggeration = 1.6) {
	const h = heights(data);
	const W = data.width;
	const H = data.height;
	const depth = (SIZE * H) / W;
	const metresPerUnit = data.sizeMetres.width / SIZE;
	const at = (x, z) => {
		const px = Math.min(W - 1, Math.max(0, x * W - 0.5));
		const pz = Math.min(H - 1, Math.max(0, z * H - 0.5));
		const x0 = Math.floor(px), z0 = Math.floor(pz);
		const x1 = Math.min(x0 + 1, W - 1), z1 = Math.min(z0 + 1, H - 1);
		const fx = px - x0, fz = pz - z0;
		const a = h[z0 * W + x0] * (1 - fx) + h[z0 * W + x1] * fx;
		const b = h[z1 * W + x0] * (1 - fx) + h[z1 * W + x1] * fx;
		return a * (1 - fz) + b * fz;
	};
	const y = (metres) => ((metres - data.minM) / metresPerUnit) * exaggeration;
	const world = (x, z, metres) => [(x - 0.5) * SIZE, y(metres ?? at(x, z)), (z - 0.5) * depth];
	return { h, W, H, depth, at, y, world, metresPerUnit };
}

/** A displaced plane; `step` skips heightmap pixels (1 = full 512 grid, 2 = 256, 4 = 128). */
function terrainGeometry(THREE, data, fr, step = 2) {
	const cols = Math.floor((fr.W - 1) / step) + 1;
	const rows = Math.floor((fr.H - 1) / step) + 1;
	const pos = new Float32Array(cols * rows * 3);
	const uv = new Float32Array(cols * rows * 2);
	const elev = new Float32Array(cols * rows);
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++) {
			const i = r * cols + c;
			const x = (c * step + 0.5) / fr.W;
			const z = (r * step + 0.5) / fr.H;
			const m = fr.h[r * step * fr.W + c * step];
			const [wx, wy, wz] = fr.world(x, z, m);
			pos.set([wx, wy, wz], i * 3);
			uv.set([x, 1 - z], i * 2);
			elev[i] = m;
		}
	const index = [];
	for (let r = 0; r < rows - 1; r++)
		for (let c = 0; c < cols - 1; c++) {
			const a = r * cols + c, b = a + 1, d = a + cols, e = d + 1;
			index.push(a, d, b, b, d, e);
		}
	const g = new THREE.BufferGeometry();
	g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
	g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
	g.setAttribute("elevation", new THREE.BufferAttribute(elev, 1));
	g.setIndex(index);
	g.computeVertexNormals();
	return g;
}

/** World-space points of a route's walked legs, lifted a little above the surface. */
function routePoints(THREE, route, fr, lift = 0.02, includeDrive = false) {
	const n = route.path.length / 3;
	const drive = new Set();
	route.legs.forEach((leg, k) => {
		const end = route.legs[k + 1]?.startIndex ?? n - 1;
		if (leg.mode === "drive") for (let i = leg.startIndex; i < end; i++) drive.add(i);
	});
	const pts = [];
	for (let i = 0; i < n; i++) {
		if (!includeDrive && drive.has(i)) continue;
		const x = route.path[i * 3], z = route.path[i * 3 + 1];
		const [wx, wy, wz] = fr.world(x, z, Math.max(route.path[i * 3 + 2], fr.at(x, z)));
		pts.push(new THREE.Vector3(wx, wy + lift, wz));
	}
	return pts;
}

/** A tube along the points whose visible length is set with reveal(0..1). */
function drawableTube(THREE, points, radius, material, radial = 6) {
	const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
	const segs = Math.min(1600, points.length * 2);
	const g = new THREE.TubeGeometry(curve, segs, radius, radial, false);
	const mesh = new THREE.Mesh(g, material);
	const total = g.index.count;
	const perSeg = radial * 6;
	mesh.userData.reveal = (t) => {
		const k = Math.max(0, Math.min(1, t));
		g.setDrawRange(0, Math.floor((total / perSeg) * k) * perSeg);
	};
	mesh.userData.curve = curve;
	mesh.userData.reveal(0);
	return mesh;
}

window.MauaTerrain = { SIZE, heights, frame, terrainGeometry, routePoints, drawableTube };
})();
