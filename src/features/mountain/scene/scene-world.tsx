import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import { PerspectiveCamera } from "three";
import { localPlaceName } from "#/content/kilimanjaro/place-names.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { presetSettings } from "../presets.ts";
import { damp } from "../progress.ts";
import type { RouteStop } from "../route-paths.ts";
import type { SceneProps, SceneStatus } from "../scene-types.ts";
import { buildWorld } from "./build-world.ts";
import type { Area } from "./camera-rig.ts";
import { drawFrame } from "./draw-frame.ts";
import type { SceneData } from "./mountain-scene.tsx";
import { readPalette, watchTheme } from "./palette.ts";
import { usePointer } from "./use-pointer.ts";

type WorldProps = SceneProps & { readonly data: SceneData; readonly narrow: boolean };

/** The free area as fractions of the canvas, measured when either changes size. */
function useArea(area: HTMLElement, canvas: HTMLCanvasElement, invalidate: () => void) {
  const fractions = useRef<Area>({ x0: 0, x1: 1, y0: 0, y1: 1 });
  useEffect(() => {
    const measure = () => {
      const outer = canvas.getBoundingClientRect();
      const inner = area.getBoundingClientRect();
      if (outer.width === 0 || outer.height === 0) {
        return;
      }
      fractions.current = {
        x0: (inner.left - outer.left) / outer.width,
        x1: (inner.right - outer.left) / outer.width,
        y0: (inner.top - outer.top) / outer.height,
        y1: (inner.bottom - outer.top) / outer.height,
      };
      invalidate();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    observer.observe(canvas);
    measure();
    return () => observer.disconnect();
  }, [area, canvas, invalidate]);
  return fractions;
}

/** Whether the canvas is on screen; frames are only requested while it is. */
function useOnScreen(canvas: HTMLCanvasElement, invalidate: () => void) {
  const visible = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      visible.current = entries.some((entry) => entry.isIntersecting);
      if (visible.current) {
        invalidate();
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [canvas, invalidate]);
  return visible;
}

/** The scene inside the canvas: builds the world and redraws it whenever something moves. */
export function SceneWorld(props: WorldProps) {
  const { data, narrow, preset, route, progress, host, area, selected, onStatus, onReady } = props;
  const { camera, gl, invalidate } = useThree();
  const world = useMemo(
    () =>
      buildWorld({
        preset,
        map: data.map,
        arrays: data.arrays,
        routes: data.routes,
        route,
        narrow,
      }),
    [preset, data, route, narrow],
  );
  useEffect(() => () => world.dispose(), [world]);
  const palette = useRef(readPalette(host));
  useEffect(() => {
    const repaint = () => {
      palette.current = readPalette(host);
      world.repaint(palette.current);
      invalidate();
    };
    repaint();
    return watchTheme(repaint);
  }, [host, world, invalidate]);
  useEffect(
    () => () => {
      host.style.removeProperty("--mtn-ground");
    },
    [host],
  );
  const fractions = useArea(area, gl.domElement, invalidate);
  const visible = useOnScreen(gl.domElement, invalidate);
  const motion = useRef({ shown: progress?.get() ?? 0, seconds: 0 });
  useEffect(
    () =>
      progress?.subscribe(() => {
        if (visible.current) {
          invalidate();
        }
      }),
    [progress, visible, invalidate],
  );
  const draws = useRef<readonly number[]>([]);
  const pointer = usePointer({
    props,
    lines: world.lines,
    draws,
    camera,
    canvas: gl.domElement,
    invalidate,
  });
  const status = useRef("");
  const ready = useRef(false);
  const walk = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(walk.current), []);
  const altitude = useMemo(() => {
    const format = new Intl.NumberFormat(getLocale(), { maximumFractionDigits: 0 });
    return (metres: number) => m.mountain_altitude({ altitude: format.format(metres) });
  }, []);
  const stopName = useMemo(() => {
    const locale = getLocale();
    return (stop: RouteStop) => localPlaceName(locale, stop.key, stop.name);
  }, []);

  useFrame((state, delta) => {
    if (!(camera instanceof PerspectiveCamera)) {
      return;
    }
    const { current } = motion;
    current.seconds += delta;
    // Without a scroll section (a route page) the line draws itself once it is seen.
    const target =
      progress === undefined ? Number(visible.current || current.shown > 0) : progress.get();
    current.shown =
      progress === undefined
        ? Math.min(target, current.shown + delta / 2.6)
        : damp(current.shown, target, 9, Math.min(delta, 0.1));
    const output = drawFrame({
      preset,
      timeline: presetSettings[preset].timeline,
      world,
      camera,
      width: state.size.width,
      height: state.size.height,
      area: fractions.current,
      dpr: state.viewport.dpr,
      narrow,
      p: current.shown,
      single: route !== undefined,
      selected,
      hovered: pointer.hovered.current,
      palette: palette.current,
      host,
      overlay: pointer.overlay,
      altitude,
      stopName,
      seconds: current.seconds,
    });
    draws.current = output.draws;
    reportStatus(output.status, status, onStatus);
    if (current.shown !== target && visible.current) {
      invalidate();
    } else if (output.walking && visible.current && walk.current === undefined) {
      walk.current = setTimeout(() => {
        walk.current = undefined;
        invalidate();
      }, 66);
    }
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
  });

  return <primitive object={world.root} />;
}

function reportStatus(
  next: SceneStatus,
  last: RefObject<string>,
  onStatus: (status: SceneStatus) => void,
) {
  const key = `${next.active}|${next.stop?.name}`;
  if (key !== last.current) {
    last.current = key;
    onStatus(next);
  }
}
