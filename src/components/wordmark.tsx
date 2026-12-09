import { m } from "#/paraglide/messages.js";

/** The two words of the brand, set on two lines or one depending on the direction. */
const brand = { first: "Maua", second: "Adventures" } as const;

/** The first word with the space after it, so the link's name reads "Maua Adventures". */
const firstWord = `${brand.first} `;

/**
 * The typeset wordmark each direction uses in place of the old logo: a maua flower and stacked
 * capitals (Kanga), a summit mark with the place (Survey sheet), wide spaced capitals (Summit
 * night). One markup; styles/designs/*-skin.css and the classes here pick the look.
 */
export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        className="design-c:hidden design-a:max-[22.5rem]:hidden size-7 shrink-0"
        viewBox="0 0 40 40"
      >
        <g className="design-a:inline hidden" fill="currentColor">
          <circle cx="20" cy="9" r="7" />
          <circle cx="31" cy="20" r="7" />
          <circle cx="20" cy="31" r="7" />
          <circle cx="9" cy="20" r="7" />
          <circle className="fill-(--leaf)" cx="20" cy="20" r="5.5" />
        </g>
        <g className="design-b:inline hidden">
          <circle className="stroke-route" cx="20" cy="20" fill="none" r="17" strokeWidth="3" />
          <path className="fill-route" d="M8 29 17 15l4 5 4-7 8 16Z" />
        </g>
      </svg>
      <span className="design-a:flex-col design-a:gap-0.5 design-b:gap-1.5 design-c:items-baseline design-c:gap-3 flex leading-none">
        <span className="design-a:heading design-a:text-[15px] design-b:text-[15px] sm:design-b:text-[17px] design-b:font-bold design-c:heading design-c:text-[17px] design-c:tracking-[0.18em] design-c:font-medium font-semibold">
          {firstWord}
        </span>
        <span className="design-a:eyebrow design-a:text-[10.5px] design-b:text-[15px] sm:design-b:text-[17px] design-b:font-bold design-c:eyebrow design-c:text-[11px] design-c:hidden sm:design-c:inline design-b:max-sm:hidden font-semibold">
          {brand.second}
        </span>
      </span>
    </span>
  );
}

/**
 * "Moshi, Tanzania" beside the wordmark on wide screens (Survey sheet and Summit night), until
 * the header's inline navigation needs the room.
 */
export function WordmarkPlace() {
  return (
    <span className="text-muted-foreground design-b:lg:max-xl:inline design-c:eyebrow design-c:lg:max-xl:inline hidden shrink-0 text-xs">
      {m.wordmark_place()}
    </span>
  );
}
