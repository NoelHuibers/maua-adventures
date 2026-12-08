import { Picture } from "#/components/picture.tsx";

/**
 * The place on the Kilimanjaro overview where the 3D mountain goes (issue #8,
 * `src/features/mountain/`). Until it lands, the slot shows a summit photo at the same size,
 * so the layout does not move when the mountain replaces it.
 */
export function MountainSlot() {
  return (
    <div className="relative overflow-hidden rounded-lg border" data-slot="mountain-3d">
      <Picture
        className="aspect-[4/3] w-full sm:aspect-[16/9]"
        name="summit-group"
        priority={true}
        sizes="(min-width: 1152px) 1104px, calc(100vw - 2rem)"
      />
    </div>
  );
}
