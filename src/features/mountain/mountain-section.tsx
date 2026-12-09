import { type ReactNode, useEffect, useMemo, useState } from "react";
import { type Choreography, useChoreography } from "./choreography.ts";
import { MountainCanvas } from "./mountain-canvas.tsx";
import type { MountainPreset } from "./presets.ts";
import { createProgressStore, type ProgressStore } from "./progress-store.ts";
import type { RouteFamily } from "./route-index.ts";
import { Attribution, RoutePanel } from "./route-panel.tsx";
import type { SceneStatus } from "./scene-types.ts";
import type { ScrollDriver } from "./scroll-driver.ts";

/** Props of the mountain section. */
export type MountainSectionProps = {
  /** The look: `a` Kanga, `b` Survey sheet, `c` Summit night. */
  readonly preset: MountainPreset;
  /** Shown at the top of the panel, usually the section's `<h2>`. */
  readonly heading?: ReactNode;
  /** Let a software WebGL renderer run the scene (the lab and tests). */
  readonly allowSoftwareRenderer?: boolean;
  readonly id?: string;
  /**
   * The first screen over the mountain (a home page's title). With the 3D scene it holds the
   * start of the scroll and the choreography moves it away; in still mode the panel follows it.
   */
  readonly hero?: ReactNode;
  /** Drawn over the frame the whole time, such as a printed border; gets the scene's status. */
  readonly decor?: (status: SceneStatus) => ReactNode;
  /** Replaces the panel's route card. */
  readonly card?: (family: RouteFamily, status: SceneStatus) => ReactNode;
  /** Replaces the panel's text before a route is in front. */
  readonly overview?: ReactNode;
  /** Moves the hero, the panel and anything else in step with the scroll (3D only). */
  readonly choreography?: Choreography;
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
    let driver: ScrollDriver | undefined;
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
export function MountainSection(props: MountainSectionProps) {
  const { preset, heading, allowSoftwareRenderer, id, hero } = props;
  const [section, setSection] = useState<HTMLElement | null>(null);
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [heroLayer, setHeroLayer] = useState<HTMLDivElement | null>(null);
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const [store] = useState(createProgressStore);
  const [live, setLive] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [status, setStatus] = useState<SceneStatus>({ active: null, stop: null });
  useScrollProgress(section, frame, store, live);
  const parts = useMemo(
    () => (section === null || panel === null ? null : { section, panel, hero: heroLayer }),
    [section, panel, heroLayer],
  );
  useChoreography(parts, store, props.choreography, live);

  return (
    <>
      <section
        className="mtn-section text-mtn-fg"
        data-hero={hero === undefined ? undefined : ""}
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
          {hero === undefined ? null : (
            <div className="mtn-hero" ref={setHeroLayer}>
              {hero}
            </div>
          )}
          <div className="mtn-panel" ref={setPanel}>
            <RoutePanel
              card={props.card}
              className="size-full"
              focus={selected ?? hovered ?? status.active}
              heading={heading}
              live={live}
              onSelect={setSelected}
              overview={props.overview}
              selected={selected}
              status={status}
            />
          </div>
          {props.decor?.(status)}
        </div>
      </section>
      <Attribution className="mtn-credit-out text-muted-foreground" />
    </>
  );
}
