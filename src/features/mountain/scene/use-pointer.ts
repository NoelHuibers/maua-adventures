import { type RefObject, useEffect, useMemo, useRef } from "react";
import { type Camera, Raycaster, Vector2 } from "three";
import { familyName, familyOfVariant } from "../route-index.ts";
import { daysText } from "../route-text.ts";
import type { SceneProps } from "../scene-types.ts";
import { familyOf } from "./build-world.ts";
import { createOverlay } from "./overlay.ts";
import type { RouteLine } from "./route-lines.ts";

type PointerInput = {
  readonly props: SceneProps;
  readonly lines: readonly RouteLine[];
  /** How much of each line is drawn; lines that have not started cannot be picked. */
  readonly draws: RefObject<readonly number[]>;
  readonly camera: Camera;
  readonly canvas: HTMLCanvasElement;
  readonly invalidate: () => void;
};

function routeTitle(line: RouteLine): string {
  const family = familyOfVariant(line.route.slug);
  return family === undefined ? line.route.name : `${familyName(family)} · ${daysText(family)}`;
}

/**
 * Pointing at the routes: hover shows a route's name and brings it forward, a click or tap
 * picks it. Each line has an invisible wide tube for hit tests, wider on touch screens.
 */
export function usePointer({ props, lines, draws, camera, canvas, invalidate }: PointerInput) {
  const hovered = useRef<string | null>(null);
  const overlay = useMemo(() => createOverlay(props.overlay), [props.overlay]);
  useEffect(() => () => overlay.dispose(), [overlay]);
  const selected = useRef(props.selected);
  useEffect(() => {
    selected.current = props.selected;
  }, [props.selected]);
  const { onHover, onPick } = props;

  useEffect(() => {
    const raycaster = new Raycaster();
    const pointer = new Vector2();
    const pick = (event: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        -((event.clientY - box.top) / box.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      const pickable = lines.filter((_, i) => (draws.current[i] ?? 0) > 0.05);
      const [hit] = raycaster.intersectObjects(
        pickable.map((candidate) => candidate.hit),
        false,
      );
      const line = pickable.find((candidate) => candidate.hit === hit?.object);
      return { line, point: { x: event.clientX - box.left, y: event.clientY - box.top } };
    };
    const point = (family: string | null) => {
      if (family !== hovered.current) {
        hovered.current = family;
        onHover(family);
        canvas.style.cursor = family === null ? "" : "pointer";
        invalidate();
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const { line, point: at } = pick(event);
      point(line === undefined ? null : familyOf(line));
      overlay.hover(line === undefined ? null : routeTitle(line), at);
    };
    const leave = () => {
      point(null);
      overlay.hover(null);
    };
    const click = (event: MouseEvent) => {
      const { line, point: at } = pick(event);
      const family = line === undefined ? null : familyOf(line);
      overlay.hover(line === undefined ? null : routeTitle(line), at);
      onPick(family, family !== null && selected.current === family);
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("click", click);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("click", click);
    };
  }, [canvas, camera, lines, draws, overlay, onHover, onPick, invalidate]);

  return { overlay, hovered };
}
