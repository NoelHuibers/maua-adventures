/** A point on the screen to label, with the size of its label plate. */
export type LabelAnchor = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** The summit gets a longer leader line above the others. */
  readonly summit: boolean;
};

/** Where a plate goes: its top-left corner and the end of its leader line. */
export type LabelPlacement = {
  readonly left: number;
  readonly top: number;
  readonly lineX: number;
  readonly lineY: number;
};

type Rect = { left: number; top: number; right: number; bottom: number };

const reach = 22;
const rise = 24;
const margin = 6;
const dot = 7;

function overlaps(a: Rect, b: Rect): boolean {
  return (
    a.left < b.right + 4 && a.right + 4 > b.left && a.top < b.bottom + 3 && a.bottom + 3 > b.top
  );
}

function rectOf(left: number, top: number, anchor: LabelAnchor): Rect {
  return { left, top, right: left + anchor.width, bottom: top + anchor.height };
}

/**
 * Places label plates next to their points on leader lines: to the right unless that leaves
 * the area, alternately above and below, nudged until no plate covers another plate or a
 * point, and kept inside `width` × `height`.
 */
/** Labels go to the right of their point unless they only fit on the left. */
function sideOf(anchor: LabelAnchor, width: number): 1 | -1 {
  const rightFits = anchor.x + reach + anchor.width <= width - margin;
  const leftFits = anchor.x - reach - anchor.width >= margin;
  return rightFits || !leftFits ? 1 : -1;
}

export function placeLabels(
  anchors: readonly LabelAnchor[],
  width: number,
  height: number,
): LabelPlacement[] {
  const taken: Rect[] = anchors.map((a) => ({
    left: a.x - dot,
    top: a.y - dot,
    right: a.x + dot,
    bottom: a.y + dot,
  }));
  return anchors.map((anchor, i) => {
    const side = sideOf(anchor, width);
    const direction = anchor.summit || i % 2 === 0 ? -1 : 1;
    const lineX = anchor.x + side * reach;
    const left = side > 0 ? lineX : lineX - anchor.width;
    const rectAt = (y: number) =>
      rectOf(
        left,
        Math.min(height - margin - anchor.height, Math.max(margin, y - anchor.height / 2)),
        anchor,
      );
    const step = direction * (anchor.height + 4);
    const start = anchor.y + direction * (anchor.summit ? rise * 1.5 : rise);
    const free = (y: number) => {
      const candidate = rectAt(y);
      return !taken.some((other) => overlaps(candidate, other));
    };
    const tries = Array.from({ length: 9 }, (_, n) => start + n * step);
    const rect = rectAt(tries.find(free) ?? tries.at(-1) ?? start);
    taken.push(rect);
    const clampedLeft = Math.min(width - margin - anchor.width, Math.max(margin, rect.left));
    return {
      left: clampedLeft,
      top: rect.top,
      lineX: side > 0 ? clampedLeft : clampedLeft + anchor.width,
      lineY: rect.top + anchor.height / 2,
    };
  });
}
