/**
 * Every photo the site uses: the original in public/media/original/ and its English alt text.
 * `pnpm images` turns each into public/media/<name>-<width>.{avif,webp}; originals that are not
 * listed here are skipped and never deployed.
 */
export const media = {
  // Kilimanjaro
  "trail-rainforest": {
    file: "4e0a6315.jpg",
    alt: "Climbers on a trail through the rainforest on Kilimanjaro",
    hero: true,
  },
  "gate-registration": {
    file: "4e0a6284.jpg",
    alt: "Climbers registering at a Kilimanjaro National Park gate",
  },
  "climber-rock-cloud": { file: "4e0a6972-1.jpeg", alt: "A climber on a rock above the clouds" },
  "climber-journal-tent": {
    file: "4e0a7253.jpg",
    alt: "A climber writing in a journal in front of a tent at camp",
  },
  "packing-gear": { file: "4e0a6844-3.jpeg", alt: "Trekking gear laid out for packing" },
  "karanga-camp-sign": { file: "mauar2.jpg", alt: "Climbers at the Karanga Camp sign" },
  "guide-omary": { file: "omari.jpg", alt: "Omary, one of the Maua Adventures mountain guides" },
  "shira-cave-camp-group": {
    file: "line-12617859430335.jpg",
    alt: "A group of climbers at Shira Cave Camp",
  },
  "barranco-wall-scramble": {
    file: "dsc-191.jpg",
    alt: "Climbers scrambling up the Barranco Wall",
  },
  "barranco-camp-group": { file: "dsc-184.jpg", alt: "A group of climbers at Barranco Camp" },
  "summit-group": {
    file: "maua15.jpg",
    alt: "A group of climbers celebrating at the summit of Kilimanjaro",
    hero: true,
  },
  "shira-camp-sign": { file: "img-7632.jpg", alt: "Climbers at the Shira Camp sign" },
  "climbers-with-guide": {
    file: "maua2d.jpg",
    alt: "Climbers walking with their guide on Kilimanjaro",
  },
  "camp-sign-group": {
    file: "maua16.jpg",
    alt: "A group of climbers at a camp sign on Kilimanjaro",
  },
  "group-at-gate": { file: "mauas71.jpg", alt: "A group of climbers at the Kilimanjaro park gate" },
  // Other treks
  "meru-summit-group": {
    file: "img-7918.jpg",
    alt: "A group of trekkers on the summit of Mount Meru",
  },
  "meru-summit-sign": { file: "img-7930.jpeg", alt: "The summit sign of Mount Meru" },
  "lengai-volcano": { file: "img-7564.jpg", alt: "The cone of the Ol Doinyo Lengai volcano" },
  "lengai-trek-rocks": {
    file: "img-7547.jpg",
    alt: "Trekkers on the rocky slopes of Ol Doinyo Lengai",
  },
  "crater-rim-group": { file: "line-4668823439050.jpg", alt: "A group of hikers on a crater rim" },
  // Safaris and day trips
  "elephants-acacia": { file: "img-7767.jpg", alt: "Elephants under an acacia tree" },
  "cheetah-vehicle": { file: "dsc-695.jpg", alt: "A cheetah next to a safari vehicle" },
  "elephants-grass": { file: "dsc-7.jpg", alt: "Elephants walking through tall grass" },
  wildebeest: { file: "wilderbeest.jpg", alt: "A herd of wildebeest on the plains" },
  "elephant-waterhole": { file: "maua38.jpg", alt: "An elephant at a waterhole" },
  "tarangire-river": {
    file: "maua12.jpg",
    alt: "Animals along the river in Tarangire National Park",
  },
  "safari-vehicle-guests": {
    file: "maua10.jpg",
    alt: "Guests standing in a safari vehicle with an open roof",
  },
  "lake-picnic": { file: "dsc-599.jpg", alt: "A picnic by a lake on safari" },
  // biome-ignore lint/security/noSecrets: a file name, not a secret
  giraffes: { file: "1578043214924.jpg", alt: "Giraffes in the savannah" },
  "hot-springs": { file: "dsc-326.jpg", alt: "Clear blue water at the Chemka hot springs" },
  "materuni-waterfall": {
    file: "materuni-waterfalls.jpg",
    alt: "The Materuni waterfall in green forest",
  },
  "safari-picnic-vehicle": { file: "dsc-711.jpg", alt: "A picnic next to a safari vehicle" },
  // Zanzibar
  "zanzibar-beach": {
    file: "humphrey-muleba-e6drlbx6kg8-unsplash-1024x767.jpg",
    alt: "A white sand beach in Zanzibar",
  },
  kitesurfer: { file: "maua-bkite-1024x683.jpeg", alt: "A kitesurfer on the sea off Zanzibar" },
  "deluxe-apartment": {
    file: "deluxe-beach-apartments-1024x595.jpeg",
    alt: "Beach apartments in Jambiani, Zanzibar",
  },
  // Team
  "team-jackson": { file: "jackson-charles-2.jpeg", alt: "Jackson Charles" },
  "team-lilian": { file: "lilian-3.jpeg", alt: "Lilian" },
  "team-chrispin": { file: "maua-chrispin.jpeg", alt: "Chrispin" },
  "team-justine": { file: "maua-justine.jpeg", alt: "Justine" },
  "team-fadhir": { file: "fadhil.jpeg", alt: "Fadhir" },
  "team-emmanuel": { file: "emmanuel-magoma.jpeg", alt: "Emmanuel Magoma" },
} as const satisfies Record<string, { file: string; alt: string; hero?: true }>;

export type MediaName = keyof typeof media;
