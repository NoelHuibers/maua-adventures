/** The built URL of each mask of the Kanga border (styles/designs/a-skin.css). */
const masks = import.meta.glob<string>("../styles/designs/pindo/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

/** The Kanga border's masks, which its pages preload. */
export const pindoMasks: readonly string[] = Object.values(masks);
