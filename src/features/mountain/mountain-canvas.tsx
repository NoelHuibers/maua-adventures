import { CatchBoundary, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { designHref, useDesign } from "#/lib/design.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { MountainPoster } from "./mountain-poster.tsx";
import type { MountainPreset } from "./presets.ts";
import type { ProgressStore } from "./progress-store.ts";
import { familyName, familyOfVariant, routeFamilies } from "./route-index.ts";
import type { SceneStatus } from "./scene-types.ts";
import { useStage } from "./use-stage.ts";

/** Props of the mountain canvas. */
export type MountainCanvasProps = {
  /** The look: `a` Kanga, `b` Survey sheet, `c` Summit night. */
  readonly preset: MountainPreset;
  /** A variant slug (`lemosho-8-days`): only that route, with the camera framed on it. */
  readonly route?: string;
  /**
   * Drawing progress, 0..1, usually the scroll position of a section (MountainSection makes
   * one). Without it the routes draw once when the canvas comes into view.
   */
  readonly progress?: ProgressStore;
  /** The route family shown in front (`lemosho`); controlled when given. */
  readonly selected?: string | null;
  readonly onSelect?: (family: string | null) => void;
  /** The pointer is over a route, or left it. */
  readonly onHover?: (family: string | null) => void;
  /** Which route is drawing and which stop it has reached. */
  readonly onStatus?: (status: SceneStatus) => void;
  /** Called with the stage: the still for good, or the 3D scene once its first frame is drawn. */
  readonly onStage?: (stage: "still" | "3d") => void;
  /** Let a software WebGL renderer run the scene (the lab and tests; headless browsers). */
  readonly allowSoftwareRenderer?: boolean;
  readonly className?: string;
  /**
   * Classes that place the area the mountain is fitted into, inside the canvas (the default is
   * all of it). A section with a panel over the canvas leaves the panel's part out.
   */
  readonly areaClassName?: string;
};

function hrefOf(family: string, route: string | undefined): string | undefined {
  const variant =
    route ?? routeFamilies.find((candidate) => candidate.id === family)?.variants[0]?.slug;
  const owner = variant === undefined ? undefined : familyOfVariant(variant);
  return owner?.variants.find((candidate) => candidate.slug === variant)?.href;
}

function nameOf(family: string): string {
  const found = routeFamilies.find((candidate) => candidate.id === family);
  return found === undefined ? family : familyName(found);
}

/** Selection is controlled when `selected` is given, else kept here. */
function useSelection(props: MountainCanvasProps) {
  const [own, setOwn] = useState<string | null>(null);
  const selected = props.selected === undefined ? own : props.selected;
  const select = (family: string | null) => {
    setOwn(family);
    props.onSelect?.(family);
  };
  return [selected, select] as const;
}

/**
 * The 3D mountain with its still. The still (contours and routes, server-rendered) paints
 * first; the 3D scene loads on its own chunk when the page is idle, the canvas is near the
 * screen and the device qualifies, and fades in over the still once it has drawn. With reduced
 * motion, Save-Data, a weak device, no WebGL or any failure the still stays.
 */
export function MountainCanvas(props: MountainCanvasProps) {
  const { preset, route, progress } = props;
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [area, setArea] = useState<HTMLDivElement | null>(null);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  const { stage, fail } = useStage(host, props.allowSoftwareRenderer ?? false);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, select] = useSelection(props);
  const [announcement, setAnnouncement] = useState("");
  const router = useRouter();
  const { prefix } = useDesign();

  const open = (family: string) => {
    const href = hrefOf(family, route);
    if (href !== undefined) {
      setAnnouncement(m.mountain_opening({ route: nameOf(family) }));
      void router.navigate({ href: designHref(href, prefix) });
    }
  };
  const pick = (family: string | null, again: boolean) => {
    if (family !== null && again) {
      open(family);
      return;
    }
    select(family);
    setAnnouncement(family === null ? "" : m.mountain_selected({ route: nameOf(family) }));
  };
  const failed = () => fail();
  const shown = stage.kind === "3d" && ready;
  const { onStage } = props;
  const still = stage.kind === "still";
  let stageName = still ? "still" : "waiting";
  if (shown) {
    stageName = "3d";
  }
  useEffect(() => {
    if (still) {
      onStage?.("still");
    }
  }, [still, onStage]);

  return (
    <div
      className={cn("bg-mtn-bg relative isolate overflow-hidden", props.className)}
      data-mountain={preset}
      data-stage={stageName}
      ref={setHost}
    >
      <div className={props.areaClassName ?? "absolute inset-0"} ref={setArea}>
        <MountainPoster
          className={cn(
            "absolute inset-0 size-full p-[4%] transition-opacity duration-700",
            shown && "opacity-0",
          )}
          focus={hovered ?? selected}
          route={route}
        />
      </div>
      {stage.kind === "3d" && stage.Scene !== null && host && area && overlay ? (
        <CatchBoundary errorComponent={() => null} getResetKey={() => preset} onCatch={failed}>
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 opacity-0 transition-opacity duration-700",
              shown && "opacity-100",
            )}
          >
            <stage.Scene
              area={area}
              heightmap={stage.heightmap}
              host={host}
              onFail={failed}
              onHover={(family) => {
                setHovered(family);
                props.onHover?.(family);
              }}
              onPick={pick}
              onReady={() => {
                setReady(true);
                props.onStage?.("3d");
              }}
              onStatus={(status) => props.onStatus?.(status)}
              overlay={overlay}
              preset={preset}
              progress={progress}
              route={route}
              selected={selected}
            />
          </div>
        </CatchBoundary>
      ) : null}
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0", !shown && "invisible")}
        ref={setOverlay}
      />
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
