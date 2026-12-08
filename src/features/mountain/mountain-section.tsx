import { type ReactNode, useEffect, useState } from "react";
import { MountainCanvas } from "./mountain-canvas.tsx";
import type { MountainPreset } from "./presets.ts";
import { createProgressStore, type ProgressStore } from "./progress-store.ts";
import { RoutePanel } from "./route-panel.tsx";
import type { SceneStatus } from "./scene-types.ts";

/** Props of the mountain section. */
export type MountainSectionProps = {
  /** The look: `a` Kanga, `b` Survey sheet, `c` Summit night. */
  readonly preset: MountainPreset;
  /** Shown at the top of the panel, usually the section's `<h2>`. */
  readonly heading?: ReactNode;
  /** Let a software WebGL renderer run the scene (the lab and tests). */
  readonly allowSoftwareRenderer?: boolean;
  readonly id?: string;
};

/** Keeps the progress store in step with the scroll while the section is in scroll mode. */
function useScrollProgress(
  section: HTMLElement | null,
  frame: HTMLElement | null,
  store: ProgressStore,
  active: boolean,
) {
  useEffect(() => {
    if (!active || section === null || frame === null) {
      return;
    }
    let driver: { readonly refresh: () => void; readonly kill: () => void } | undefined;
    let current = true;
    import("./scroll-driver.ts")
      .then(({ driveProgress }) => {
        if (current) {
          driver = driveProgress(section, frame, store);
          driver.refresh();
        }
      })
      .catch(() => store.set(1));
    return () => {
      current = false;
      driver?.kill();
    };
  }, [section, frame, store, active]);
}

/**
 * The home page's mountain: one screen with the mountain and a route panel. With the 3D scene
 * the section grows and its frame sticks while the visitor scrolls, and the routes draw one
 * after another; the still shows every route at once and the page scrolls on.
 */
export function MountainSection({
  preset,
  heading,
  allowSoftwareRenderer,
  id,
}: MountainSectionProps) {
  const [section, setSection] = useState<HTMLElement | null>(null);
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [store] = useState(createProgressStore);
  const [live, setLive] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [status, setStatus] = useState<SceneStatus>({ active: null, stop: null });
  useScrollProgress(section, frame, store, live);

  return (
    <section
      className="mtn-section text-mtn-fg"
      data-mode={live ? "scroll" : "still"}
      data-mountain={preset}
      id={id}
      ref={setSection}
    >
      <div className="mtn-frame bg-mtn-bg" ref={setFrame}>
        <MountainCanvas
          allowSoftwareRenderer={allowSoftwareRenderer ?? false}
          areaClassName="mtn-area"
          className="mtn-stage"
          onHover={setHovered}
          onSelect={setSelected}
          onStage={(stage) => setLive(stage === "3d")}
          onStatus={setStatus}
          preset={preset}
          progress={store}
          selected={selected}
        />
        <RoutePanel
          className="mtn-panel"
          focus={selected ?? hovered ?? status.active}
          heading={heading}
          live={live}
          onSelect={setSelected}
          selected={selected}
          status={status}
        />
      </div>
    </section>
  );
}
