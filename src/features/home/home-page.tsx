import type { ReactNode } from "react";
import { type Design, useDesign } from "#/lib/design.ts";
import { KangaHome } from "./a/kanga-home.tsx";
import { SurveyHome } from "./b/survey-home.tsx";
import { NightHome } from "./c/night-home.tsx";
import type { HomeText } from "./home-text.ts";

const homes: Readonly<Record<Design, (props: { readonly text: HomeText }) => ReactNode>> = {
  a: KangaHome,
  b: SurveyHome,
  c: NightHome,
};

/** The home page of the direction the address names (Kanga without a design prefix). */
export function HomePage({ text }: { readonly text: HomeText }) {
  const { design } = useDesign();
  const Home = homes[design];
  return <Home text={text} />;
}
