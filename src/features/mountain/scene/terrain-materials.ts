import { Color, ShaderMaterial, Vector3 } from "three";
import type { MountainPreset } from "../presets.ts";
import type { Ink, Palette, Token } from "./palette.ts";

/** What changes from frame to frame in a terrain material. */
export type TerrainFrame = {
  readonly dpr: number;
  /** 0 at night, 1 at sunrise (Summit night only). */
  readonly dawn: number;
  /** The page ground behind the scene, for fog (Summit night only). */
  readonly ground: Ink;
};

/** A preset's terrain material and how to repaint it. */
export type TerrainMaterial = {
  readonly material: ShaderMaterial;
  readonly repaint: (palette: Palette) => void;
  readonly update: (frame: TerrainFrame) => void;
};

const vertexShader = /* glsl */ `
  attribute float elevation;
  varying vec3 vN;
  varying float vE;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vN = normalize(normal);
    vE = elevation;
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

/** Kanga (direction A, section 7): a two-ink halftone print of the relief. */
const kangaFragment = /* glsl */ `
  uniform vec3 uPaper, uInk, uSnow, uShade, uLight;
  uniform float uInvert, uCell, uDpr;
  varying vec3 vN;
  varying float vE;
  varying vec2 vUv;
  // A 45-degree dot screen whose dot area follows the tone.
  float screen(float cover) {
    vec2 p = gl_FragCoord.xy / (uCell * uDpr);
    p = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p;
    vec2 f = fract(p) - 0.5;
    float r = sqrt(cover) * 0.64;
    float aa = 0.9 / (uCell * uDpr);
    // Blank paper prints nothing, not the half-covered centre of a zero-size dot.
    return step(0.001, cover) * (1.0 - smoothstep(r - aa, r + aa, length(f)));
  }
  // Four steps after masking, so fading tones never print hairline dots that alias into moire.
  float poster(float x) { return x < 0.2 ? 0.0 : x < 0.45 ? 0.14 : x < 0.74 ? 0.36 : 1.0; }
  void main() {
    vec3 n = normalize(vN);
    vec3 L = normalize(uLight);
    float ndl = dot(n, L);
    float dark = clamp((L.y - ndl) / (L.y + 0.25), 0.0, 1.0);
    float lit = clamp((ndl - L.y) / (1.0 - L.y), 0.0, 1.0);
    vec2 e = min(vUv, 1.0 - vUv);
    float mask = smoothstep(1900.0, 2700.0, vE) * smoothstep(0.0, 0.07, min(e.x, e.y));
    float snow = smoothstep(4900.0, 5100.0, vE);
    float tone = poster(mix(dark * 1.15, lit * 1.6, uInvert) * mask);
    float ink = tone >= 0.99 ? 1.0 : screen(tone);
    vec3 col = mix(uPaper, uInk, ink);
    float stone = poster(dark * 1.2);
    float shadeInk = stone >= 0.99 ? 1.0 : screen(stone * 0.85);
    col = mix(col, mix(uSnow, uShade, shadeInk), snow);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Survey sheet (direction B, section 7): hypsometric tints, north-west light, painted contours. */
const surveyFragment = /* glsl */ `
  uniform vec3 uLight, uContour, uC0, uC1, uC2, uC3, uC4;
  uniform float uMinor, uIndex;
  varying vec3 vN;
  varying float vE;
  vec3 ramp(float e) {
    vec3 c = mix(uC0, uC1, smoothstep(1700.0, 1900.0, e));
    c = mix(c, uC2, smoothstep(2700.0, 2950.0, e));
    c = mix(c, uC3, smoothstep(3900.0, 4100.0, e));
    return mix(c, uC4, smoothstep(5000.0, 5300.0, e));
  }
  float line(float e, float interval, float width) {
    float f = e / interval;
    float d = abs(fract(f - 0.5) - 0.5);
    return 1.0 - smoothstep(0.0, fwidth(f) * width, d);
  }
  void main() {
    vec3 n = normalize(vN);
    float shade = mix(0.56, 1.06, max(dot(n, uLight), 0.0));
    vec3 c = ramp(vE) * shade;
    float above = step(1300.0, vE);
    c = mix(c, uContour, line(vE, 100.0, 1.0) * uMinor * above);
    c = mix(c, uContour, line(vE, 500.0, 1.4) * uIndex * above);
    gl_FragColor = vec4(c, 1.0);
  }
`;

/** Summit night (direction C, section 7): moonlight turning to sunrise, fog to the page ground. */
const nightFragment = /* glsl */ `
  uniform vec3 uMoon, uSun, uFog;
  uniform float uDawn, uFogNear, uFogFar, uDay;
  varying vec3 vN;
  varying float vE;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vec3 n = normalize(vN);
    float snow = max(smoothstep(5250.0, 5600.0, vE) * smoothstep(0.55, 0.85, n.y), smoothstep(5700.0, 5850.0, vE));
    float forest = 1.0 - smoothstep(2500.0, 3300.0, vE);
    vec3 alb = mix(mix(vec3(0.21, 0.22, 0.30), vec3(0.12, 0.15, 0.19), forest), mix(vec3(0.50, 0.40, 0.33), vec3(0.25, 0.29, 0.19), forest), uDawn);
    alb = mix(alb, mix(vec3(0.70, 0.76, 0.92), vec3(1.0, 0.95, 0.90), uDawn), snow);
    float moon = max(dot(n, uMoon), 0.0);
    float sun = max(dot(n, uSun), 0.0);
    vec3 amb = mix(vec3(0.12, 0.13, 0.25), vec3(0.50, 0.44, 0.46), uDawn);
    vec3 col = alb * (amb + moon * vec3(0.66, 0.74, 1.05) * (1.0 - 0.55 * uDawn) + sun * vec3(1.25, 0.80, 0.52) * uDawn);
    // The light theme is the morning after: a pale relief in flat daylight, so text reads over it.
    vec3 dayAlb = mix(mix(vec3(0.84, 0.83, 0.84), vec3(0.76, 0.81, 0.74), forest), vec3(0.99, 0.995, 1.0), snow);
    vec3 dayCol = dayAlb * (vec3(0.70, 0.74, 0.82) + max(dot(n, normalize(vec3(0.6, 0.7, 0.35))), 0.0) * vec3(0.42, 0.38, 0.34));
    col = mix(col, dayCol, uDay);
    float edge = smoothstep(0.0, 0.2, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    col = mix(col, uFog, max(fog, 1.0 - edge));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function colorOf(palette: Palette, token: Token): Color {
  const [r, g, b] = palette.ink(token).rgb;
  return new Color(r, g, b);
}

const uniform = <T>(value: T): { value: T } => ({ value });

function kanga(): TerrainMaterial {
  const paper = uniform(new Color());
  const ink = uniform(new Color());
  const snow = uniform(new Color());
  const shade = uniform(new Color());
  const invert = uniform(0);
  const dpr = uniform(1);
  const uniforms = {
    uPaper: paper,
    uInk: ink,
    uSnow: snow,
    uShade: shade,
    uLight: uniform(new Vector3(-0.55, 0.62, -0.55).normalize()),
    uInvert: invert,
    uCell: uniform(5.2),
    uDpr: dpr,
  };
  return {
    material: new ShaderMaterial({ uniforms, vertexShader, fragmentShader: kangaFragment }),
    repaint: (palette) => {
      paper.value.copy(colorOf(palette, "bg"));
      ink.value.copy(colorOf(palette, "ink"));
      snow.value.copy(colorOf(palette, "snow"));
      shade.value.copy(colorOf(palette, "shade"));
      invert.value = palette.dark ? 1 : 0;
    },
    update: (frame) => {
      dpr.value = frame.dpr;
    },
  };
}

function survey(): TerrainMaterial {
  const tints = (["tint-farm", "tint-forest", "tint-moor", "tint-desert", "tint-ice"] as const).map(
    (token) => [token, uniform(new Color())] as const,
  );
  const contour = uniform(new Color());
  const minor = uniform(0.3);
  const index = uniform(0.6);
  const uniforms = {
    uLight: uniform(new Vector3(-1, Math.SQRT2, -1).normalize()),
    uContour: contour,
    uMinor: minor,
    uIndex: index,
    ...Object.fromEntries(tints.map(([, value], i) => [`uC${i}`, value])),
  };
  return {
    material: new ShaderMaterial({ uniforms, vertexShader, fragmentShader: surveyFragment }),
    repaint: (palette) => {
      for (const [token, value] of tints) {
        value.value.copy(colorOf(palette, token));
      }
      contour.value.copy(colorOf(palette, "relief-contour"));
      minor.value = palette.dark ? 0.2 : 0.3;
      index.value = palette.dark ? 0.45 : 0.6;
    },
    update: () => undefined,
  };
}

function night(): TerrainMaterial {
  const sun = uniform(new Vector3(0.9, 0.05, 0.2).normalize());
  const fog = uniform(new Color());
  const dawn = uniform(0);
  const day = uniform(0);
  const uniforms = {
    uMoon: uniform(new Vector3(-0.55, 0.55, 0.6).normalize()),
    uSun: sun,
    uFog: fog,
    uDawn: dawn,
    uFogNear: uniform(9),
    uFogFar: uniform(26),
    uDay: day,
  };
  return {
    material: new ShaderMaterial({ uniforms, vertexShader, fragmentShader: nightFragment }),
    repaint: (palette) => {
      day.value = palette.dark ? 0 : 1;
    },
    update: (frame) => {
      dawn.value = frame.dawn;
      fog.value.setRGB(...frame.ground.rgb);
      // The sun rises over Mawenzi, from below the horizon to about 25 degrees.
      const rise = ((-9 + 34 * frame.dawn) * Math.PI) / 180;
      sun.value.set(Math.cos(rise), Math.sin(rise), 0.2).normalize();
    },
  };
}

/** The terrain material of a preset. */
export function terrainMaterial(preset: MountainPreset): TerrainMaterial {
  if (preset === "a") {
    return kanga();
  }
  return preset === "b" ? survey() : night();
}
