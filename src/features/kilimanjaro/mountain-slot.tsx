import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import { useDesign } from "#/lib/design.ts";
import { m } from "#/paraglide/messages.js";

/**
 * The 3D mountain on the Kilimanjaro overview, in the look of the page's design direction. It spans the full width because its frame sticks while the
 * routes draw.
 */
export function MountainSlot() {
  const { design } = useDesign();
  return (
    <div data-slot="mountain-3d">
      <MountainSection
        heading={
          <h2 className="eyebrow text-mtn-muted-fg text-xs">{m.mountain_section_title()}</h2>
        }
        key={design}
        preset={design}
      />
    </div>
  );
}
