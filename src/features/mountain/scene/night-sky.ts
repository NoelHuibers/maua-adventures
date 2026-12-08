import {
  BufferAttribute,
  BufferGeometry,
  type CatmullRomCurve3,
  Color,
  Points,
  ShaderMaterial,
} from "three";
import type { Ink } from "./palette.ts";

/** Round points of a fixed size in CSS pixels with a soft edge (stars and headlamps). */
function pointMaterial(size: number): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uColor: { value: new Color() }, uOpacity: { value: 1 }, uSize: { value: size } },
    vertexShader: /* glsl */ `
      uniform float uSize;
      attribute float aScale;
      void main() {
        gl_PointSize = uSize * aScale;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(uColor, uOpacity * smoothstep(0.5, 0.32, d));
      }`,
  });
}

function setPointStyle(
  points: Points<BufferGeometry, ShaderMaterial>,
  ink: Ink,
  opacity: number,
  size: number,
) {
  const { uniforms } = points.material;
  uniforms["uColor"]?.value.setRGB(...ink.rgb);
  if (uniforms["uOpacity"] !== undefined) {
    uniforms["uOpacity"].value = ink.alpha * opacity;
  }
  if (uniforms["uSize"] !== undefined) {
    uniforms["uSize"].value = size;
  }
}

/** A deterministic pseudo-random sequence, so the sky is the same on every visit. */
function random(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16_807) % 2_147_483_647;
    return state / 2_147_483_647;
  };
}

/** The stars of Summit night: a dome of small points that fades out at dawn. */
export function stars(count: number) {
  const next = random(42);
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    const around = next() * Math.PI * 2;
    const up = next() * 0.9 + 0.08;
    positions.set(
      [
        Math.cos(around) * Math.cos(up) * 60,
        Math.sin(up) * 60 - 4,
        Math.sin(around) * Math.cos(up) * 60,
      ],
      i * 3,
    );
    scales[i] = next() < 0.08 ? 2.2 : 1 + next() * 0.6;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aScale", new BufferAttribute(scales, 1));
  const points = new Points(geometry, pointMaterial(1.4));
  points.frustumCulled = false;
  return {
    object: points,
    update: (ink: Ink, opacity: number, dpr: number) => {
      setPointStyle(points, ink, opacity, 1.4 * dpr);
      points.visible = ink.alpha * opacity > 0.01;
    },
    dispose: () => {
      geometry.dispose();
      points.material.dispose();
    },
  };
}

/** Headlamps walking a line: the first at `head` (0..1), the others close behind it. */
export function headlamps(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count).map((_, i) => (i === 0 ? 1.4 : 1));
  const geometry = new BufferGeometry();
  const position = new BufferAttribute(positions, 3);
  geometry.setAttribute("position", position);
  geometry.setAttribute("aScale", new BufferAttribute(scales, 1));
  const points = new Points(geometry, pointMaterial(4));
  points.frustumCulled = false;
  points.renderOrder = 3;
  points.material.depthTest = false;
  return {
    object: points,
    place: (curve: CatmullRomCurve3 | undefined, head: number, spacing: number) => {
      points.visible = curve !== undefined && head > 0;
      if (curve === undefined) {
        return;
      }
      for (let i = 0; i < count; i += 1) {
        const point = curve.getPointAt(Math.max(0, Math.min(1, head - i * spacing)));
        positions.set([point.x, point.y + 0.012, point.z], i * 3);
      }
      position.needsUpdate = true;
    },
    style: (ink: Ink, size: number) => setPointStyle(points, ink, 1, size),
    dispose: () => {
      geometry.dispose();
      points.material.dispose();
    },
  };
}
