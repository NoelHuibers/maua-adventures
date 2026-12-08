import type { ReviewId } from "../types.ts";

/**
 * Every gate, camp and landmark of Maua's Kilimanjaro itineraries, under the key it has in
 * `public/terrain/routes.json`. The altitude is the one Maua prints most often; where the old
 * site gives several, the choice is listed in `docs/content-questions.md`.
 */
export const camps = {
  londorossi_gate: { name: "Londorossi Gate", altM: 2100 },
  lemosho_glades: { name: "Lemosho Glades", altM: 2385 },
  big_tree_camp: { name: "Big Tree Camp (Mti Mkubwa)", altM: 2780, review: "Q10" },
  shira_trailhead: { name: "Shira Gate", altM: 3600, review: "Q11" },
  shira_1_camp: { name: "Shira 1 Camp", altM: 3500 },
  shira_2_camp: { name: "Shira 2 Camp", altM: 3900, review: "Q12" },
  lava_tower: { name: "Lava Tower", altM: 4640, review: "Q13" },
  barranco_camp: { name: "Barranco Camp", altM: 3972, review: "Q14" },
  barranco_wall: { name: "Barranco Wall", altM: null },
  karanga_camp: { name: "Karanga Camp", altM: 3963 },
  barafu_camp: { name: "Barafu Camp", altM: 4640 },
  stella_point: { name: "Stella Point", altM: 5739 },
  uhuru_peak: { name: "Uhuru Peak", altM: 5895 },
  millennium_camp: { name: "Millennium Camp", altM: 3790, review: "Q15" },
  mweka_gate: { name: "Mweka Gate", altM: 1630 },
  machame_gate: { name: "Machame Gate", altM: 1817 },
  machame_camp: { name: "Machame Camp", altM: 3021 },
  marangu_gate: { name: "Marangu Gate", altM: 1860 },
  mandara_hut: { name: "Mandara Hut", altM: 2700 },
  horombo_hut: { name: "Horombo Hut", altM: 3700 },
  saddle: { name: "The Saddle", altM: null },
  kibo_hut: { name: "Kibo Hut", altM: 4700 },
  hans_meyer_cave: { name: "Hans Meyer Cave", altM: 5220 },
  gilmans_point: { name: "Gilman's Point", altM: 5681 },
  nalemoru_gate: { name: "Nalemoru Gate", altM: 1990 },
  simba_camp_rongai: { name: "Simba Camp", altM: 2625 },
  second_cave_camp: { name: "Second Cave Camp", altM: 3480 },
  kikelewa_camp: { name: "Kikelewa Camp", altM: 3630 },
  mawenzi_tarn_hut: { name: "Mawenzi Tarn Hut", altM: 4310 },
  umbwe_gate: { name: "Umbwe Gate", altM: 1800 },
  umbwe_cave_camp: { name: "Umbwe Cave Camp (Bivouac)", altM: 2940 },
  western_breach: { name: "Western Breach", altM: null },
  arrow_glacier_camp: { name: "Arrow Glacier Camp", altM: 4800 },
  crater_camp: { name: "Crater Camp", altM: 5700 },
  moir_hut: { name: "Moir Camp", altM: 4175, review: "Q16" },
  little_lent_hill: { name: "Little Lent Hill", altM: 4375 },
  buffalo_camp: { name: "Buffalo Camp", altM: 4033 },
  pofu_camp: { name: "Pofu Camp", altM: 4030 },
  third_cave_camp: { name: "Third Cave Camp", altM: 3900, review: "Q17" },
  school_hut: { name: "School Hut", altM: 4750, review: "Q18" },
} as const satisfies Record<
  string,
  { readonly name: string; readonly altM: number | null; readonly review?: ReviewId }
>;

/** A key of `camps`, also a waypoint key in `public/terrain/routes.json`. */
export type CampId = keyof typeof camps;
