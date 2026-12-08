import { createFileRoute } from "@tanstack/react-router";
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group.tsx";
import { MountainCanvas } from "#/features/mountain/mountain-canvas.tsx";
import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import {
  isMountainPreset,
  type MountainPreset,
  mountainPresets,
} from "#/features/mountain/presets.ts";
import { m } from "#/paraglide/messages.js";

type LabSearch = {
  /** Left out for Kanga, so the bare URL does not redirect to one with a query. */
  readonly preset?: MountainPreset;
  /** "software" lets a software WebGL renderer run the scene, for headless browsers. */
  readonly gl?: "software";
};

const presetNames: Record<MountainPreset, () => string> = {
  a: m.mountain_preset_a,
  b: m.mountain_preset_b,
  c: m.mountain_preset_c,
};

export const Route = createFileRoute("/lab/mountain")({
  validateSearch: (search: Record<string, unknown>): LabSearch => ({
    ...(isMountainPreset(search["preset"]) && search["preset"] !== "a"
      ? { preset: search["preset"] }
      : {}),
    ...(search["gl"] === "software" ? { gl: "software" } : {}),
  }),
  head: () => ({
    meta: [
      { title: `${m.mountain_lab_title()} · ${m.site_name()}` },
      { name: "description", content: m.mountain_lab_description() },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MountainLab,
});

function MountainLab() {
  const { preset = "a", gl } = Route.useSearch();
  const navigate = Route.useNavigate();
  const software = gl === "software";
  return (
    <>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-10 pb-8 sm:pt-14">
        <h1 className="text-3xl font-semibold text-balance sm:text-5xl">
          {m.mountain_lab_title()}
        </h1>
        <p className="text-muted-foreground max-w-[60ch] text-lg text-pretty">
          {m.mountain_lab_intro()}
        </p>
        <ToggleGroup
          aria-label={m.mountain_lab_look()}
          className="flex-wrap"
          size="lg"
          variant="outline"
          onValueChange={([option]) => {
            if (isMountainPreset(option)) {
              navigate({
                search: ({ preset: _shown, ...rest }) =>
                  option === "a" ? rest : { ...rest, preset: option },
              });
            }
          }}
          value={[preset]}
        >
          {mountainPresets.map((option) => (
            <ToggleGroupItem
              className="aria-pressed:bg-foreground aria-pressed:text-background min-h-11 px-4 font-semibold"
              key={option}
              value={option}
            >
              {presetNames[option]()}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <MountainSection
        allowSoftwareRenderer={software}
        heading={
          <h2 className="text-mtn-muted-fg text-xs font-bold tracking-[0.12em] uppercase">
            {m.mountain_section_title()}
          </h2>
        }
        key={preset}
        preset={preset}
      />
      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-16">
        <h2 className="text-2xl font-semibold">{m.mountain_lab_single_title()}</h2>
        <p className="text-muted-foreground max-w-[60ch] text-pretty">
          {m.mountain_lab_single_intro()}
        </p>
        <MountainCanvas
          allowSoftwareRenderer={software}
          className="aspect-[4/3] w-full rounded-lg sm:aspect-[16/9]"
          key={preset}
          preset={preset}
          route="lemosho-8-days"
        />
      </section>
    </>
  );
}
