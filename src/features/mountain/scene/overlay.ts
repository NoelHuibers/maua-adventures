import { placeLabels } from "../label-layout.ts";

/** A stop to label: its name and altitude. */
export type OverlayLabel = {
  readonly key: string;
  readonly name: string;
  readonly altitude: string;
  readonly summit: boolean;
};

/** A point on the canvas in CSS pixels. */
export type ScreenPoint = { readonly x: number; readonly y: number };

/**
 * The labels, stop markers and hover name drawn over the canvas. Kept out of React: positions
 * change every frame, and the text only when the line reaches another stop.
 */
export type Overlay = {
  readonly setLabels: (labels: readonly OverlayLabel[]) => void;
  readonly layout: (labels: readonly ScreenPoint[], markers: readonly ScreenPoint[]) => void;
  readonly hover: (text: string | null, point?: ScreenPoint) => void;
  readonly dispose: () => void;
};

const svgNs = "http://www.w3.org/2000/svg";
const plateClass =
  "absolute top-0 left-0 flex items-baseline gap-1.5 whitespace-nowrap rounded-[3px] border border-mtn-label-fg/70 bg-mtn-label px-2 py-1 text-[12.5px] leading-none font-semibold text-mtn-label-fg shadow-[0_1px_2px_oklch(0_0_0/0.12)] will-change-transform";
const altitudeClass = "font-medium tabular-nums opacity-80";
const hoverClass =
  "absolute top-0 left-0 rounded-[3px] bg-mtn-route px-2 py-1 text-[13px] leading-none font-semibold whitespace-nowrap text-mtn-route-fg opacity-0 transition-opacity duration-150";

function svgElement<K extends keyof SVGElementTagNameMap>(name: K): SVGElementTagNameMap[K] {
  return document.createElementNS(svgNs, name);
}

/** Creates the overlay in `root`, an element that covers the canvas. */
export function createOverlay(root: HTMLElement): Overlay {
  const svg = svgElement("svg");
  svg.setAttribute("class", "absolute inset-0 size-full overflow-visible");
  const lines = svgElement("g");
  lines.setAttribute("class", "stroke-mtn-label-fg");
  lines.setAttribute("stroke-width", "1.25");
  const markers = svgElement("g");
  markers.setAttribute("class", "fill-mtn-label stroke-mtn-route");
  markers.setAttribute("stroke-width", "2.5");
  svg.append(lines, markers);
  const plates = document.createElement("div");
  const tip = document.createElement("div");
  tip.className = hoverClass;
  root.append(svg, plates, tip);

  let shown: readonly OverlayLabel[] = [];
  const pool = (parent: Element, count: number, make: () => Element) => {
    while (parent.children.length < count) {
      parent.append(make());
    }
    for (const [i, child] of [...parent.children].entries()) {
      child.toggleAttribute("hidden", i >= count);
    }
  };

  return {
    setLabels: (labels) => {
      if (labels.map((l) => l.key).join() === shown.map((l) => l.key).join()) {
        return;
      }
      shown = labels;
      plates.replaceChildren(
        ...labels.map((label) => {
          const plate = document.createElement("div");
          plate.className = plateClass;
          const altitude = document.createElement("span");
          altitude.className = altitudeClass;
          altitude.textContent = label.altitude;
          plate.append(label.name, altitude);
          return plate;
        }),
      );
      pool(lines, labels.length, () => svgElement("line"));
    },
    layout: (labelPoints, markerPoints) => {
      pool(markers, markerPoints.length, () => {
        const circle = svgElement("circle");
        circle.setAttribute("r", "4");
        return circle;
      });
      for (const [i, point] of markerPoints.entries()) {
        markers.children[i]?.setAttribute("cx", point.x.toFixed(1));
        markers.children[i]?.setAttribute("cy", point.y.toFixed(1));
      }
      const plateElements = [...plates.children].filter((el) => el instanceof HTMLElement);
      const anchors = labelPoints.map((point, i) => ({
        ...point,
        width: plateElements[i]?.offsetWidth ?? 0,
        height: plateElements[i]?.offsetHeight ?? 0,
        summit: shown[i]?.summit ?? false,
      }));
      const placed = placeLabels(anchors, root.clientWidth, root.clientHeight);
      for (const [i, place] of placed.entries()) {
        const plate = plateElements[i];
        const line = lines.children[i];
        const point = labelPoints[i];
        if (plate !== undefined && line !== undefined && point !== undefined) {
          plate.style.transform = `translate(${place.left.toFixed(1)}px, ${place.top.toFixed(1)}px)`;
          line.setAttribute("x1", point.x.toFixed(1));
          line.setAttribute("y1", point.y.toFixed(1));
          line.setAttribute("x2", place.lineX.toFixed(1));
          line.setAttribute("y2", place.lineY.toFixed(1));
        }
      }
    },
    hover: (text, point) => {
      tip.style.opacity = text === null ? "0" : "1";
      if (text !== null && point !== undefined) {
        tip.textContent = text;
        const x = Math.min(root.clientWidth - tip.offsetWidth - 6, point.x + 14);
        tip.style.transform = `translate(${Math.max(6, x).toFixed(0)}px, ${(point.y - 34).toFixed(0)}px)`;
      }
    },
    dispose: () => {
      svg.remove();
      plates.remove();
      tip.remove();
    },
  };
}
