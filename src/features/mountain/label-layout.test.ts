import { describe, expect, it } from "vitest";
import { type LabelAnchor, type LabelPlacement, placeLabels } from "./label-layout.ts";

const plate = { width: 120, height: 24, summit: false };

function box(placement: LabelPlacement, anchor: LabelAnchor) {
  return {
    left: placement.left,
    top: placement.top,
    right: placement.left + anchor.width,
    bottom: placement.top + anchor.height,
  };
}

describe("placeLabels", () => {
  it("puts a plate to the right of its point, joined by a leader line", () => {
    const [placed] = placeLabels([{ ...plate, x: 100, y: 200 }], 800, 600);
    expect(placed?.left).toBeGreaterThan(100);
    expect(placed?.lineX).toBe(placed?.left);
  });

  it("flips a plate to the left near the right edge", () => {
    const [placed] = placeLabels([{ ...plate, x: 760, y: 200 }], 800, 600);
    expect((placed?.left ?? 0) + plate.width).toBeLessThan(760);
    expect(placed?.lineX).toBe((placed?.left ?? 0) + plate.width);
  });

  it("keeps plates inside the area", () => {
    const anchors = [
      { ...plate, x: 5, y: 2 },
      { ...plate, x: 795, y: 598 },
    ];
    for (const placed of placeLabels(anchors, 800, 600)) {
      expect(placed.left).toBeGreaterThanOrEqual(0);
      expect(placed.top).toBeGreaterThanOrEqual(0);
      expect(placed.left + plate.width).toBeLessThanOrEqual(800);
      expect(placed.top + plate.height).toBeLessThanOrEqual(600);
    }
  });

  it("moves plates of nearby points apart", () => {
    const anchors = [
      { ...plate, x: 300, y: 300 },
      { ...plate, x: 305, y: 310 },
      { ...plate, x: 310, y: 290 },
    ];
    const boxes = placeLabels(anchors, 800, 600).map((placed, i) => box(placed, anchors[i]!));
    for (const [i, a] of boxes.entries()) {
      for (const b of boxes.slice(i + 1)) {
        const apart =
          a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
        expect(apart).toBe(true);
      }
    }
  });

  it("raises the summit's plate above its point", () => {
    const [placed] = placeLabels([{ ...plate, x: 300, y: 300, summit: true }], 800, 600);
    expect((placed?.top ?? 0) + plate.height).toBeLessThan(300);
  });
});
