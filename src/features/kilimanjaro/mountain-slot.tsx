import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import { m } from "#/paraglide/messages.js";

/**
 * The 3D mountain on the Kilimanjaro overview, in the Survey sheet look, which sits closest to
 * the site's current neutral theme. It spans the full width because its frame sticks while the
 * routes draw.
 */
export function MountainSlot() {
  return (
    <div data-slot="mountain-3d">
      <MountainSection
        heading={
          <h2 className="text-mtn-muted-fg text-xs font-bold tracking-[0.12em] uppercase">
            {m.mountain_section_title()}
          </h2>
        }
        preset="b"
      />
    </div>
  );
}
