import { type CampId, camps } from "./camps.ts";
import type { ClimbRouteId } from "./variants.ts";

/** A waypoint the pages name: a camp or landmark, or the water point routes.json adds. */
export type PlaceId = CampId | "last_water_point";

type Names = {
  /** A route's own name, without the word for "route"; the Northern Circuit in full. */
  readonly routes: Readonly<Record<ClimbRouteId, string>>;
  readonly places: Readonly<Record<PlaceId, string>>;
};

/**
 * Russian and Ukrainian pages write place names in Cyrillic, as listed in docs/glossary.md;
 * every other language keeps the English names.
 */
export const cyrillicNames: Readonly<Record<"ru" | "uk", Names>> = {
  ru: {
    routes: {
      lemosho: "Лемошо",
      machame: "Мачаме",
      marangu: "Марангу",
      shira: "Шира",
      rongai: "Ронгаи",
      umbwe: "Умбве",
      "northern-circuit": "Северный круговой маршрут",
    },
    places: {
      londorossi_gate: "Ворота Лондоросси",
      lemosho_glades: "Поляна Лемошо",
      big_tree_camp: "Лагерь Биг-Три",
      shira_trailhead: "Ворота Шира",
      shira_1_camp: "Лагерь Шира 1",
      shira_2_camp: "Лагерь Шира 2",
      lava_tower: "Лава-Тауэр",
      barranco_camp: "Лагерь Барранко",
      barranco_wall: "Стена Барранко",
      karanga_camp: "Лагерь Каранга",
      barafu_camp: "Лагерь Барафу",
      stella_point: "Стелла-Пойнт",
      uhuru_peak: "Пик Ухуру",
      millennium_camp: "Лагерь Миллениум",
      mweka_gate: "Ворота Мвека",
      machame_gate: "Ворота Мачаме",
      machame_camp: "Лагерь Мачаме",
      marangu_gate: "Ворота Марангу",
      mandara_hut: "Хижина Мандара",
      horombo_hut: "Хижина Хоромбо",
      saddle: "Седловина",
      kibo_hut: "Хижина Кибо",
      hans_meyer_cave: "Пещера Ханса Мейера",
      gilmans_point: "Гилманс-Пойнт",
      nalemoru_gate: "Ворота Налемору",
      simba_camp_rongai: "Лагерь Симба",
      second_cave_camp: "Лагерь Вторая пещера",
      kikelewa_camp: "Лагерь Кикелева",
      mawenzi_tarn_hut: "Хижина Мавензи-Тарн",
      umbwe_gate: "Ворота Умбве",
      umbwe_cave_camp: "Лагерь Умбве-Кейв",
      western_breach: "Западный пролом",
      arrow_glacier_camp: "Лагерь Эрроу-Глейшер",
      crater_camp: "Лагерь Кратер",
      moir_hut: "Лагерь Моир",
      little_lent_hill: "Холм Литл-Лент",
      buffalo_camp: "Лагерь Баффало",
      pofu_camp: "Лагерь Пофу",
      third_cave_camp: "Лагерь Третья пещера",
      school_hut: "Хижина Скул",
      last_water_point: "Последний источник воды",
    },
  },
  uk: {
    routes: {
      lemosho: "Лемошо",
      machame: "Мачаме",
      marangu: "Марангу",
      shira: "Шира",
      rongai: "Ронгаї",
      umbwe: "Умбве",
      "northern-circuit": "Північний круговий маршрут",
    },
    places: {
      londorossi_gate: "Ворота Лондороссі",
      lemosho_glades: "Галявина Лемошо",
      big_tree_camp: "Табір Біг-Трі",
      shira_trailhead: "Ворота Шира",
      shira_1_camp: "Табір Шира 1",
      shira_2_camp: "Табір Шира 2",
      lava_tower: "Лава-Тауер",
      barranco_camp: "Табір Барранко",
      barranco_wall: "Стіна Барранко",
      karanga_camp: "Табір Каранга",
      barafu_camp: "Табір Барафу",
      stella_point: "Стелла-Пойнт",
      uhuru_peak: "Пік Ухуру",
      millennium_camp: "Табір Міленіум",
      mweka_gate: "Ворота Мвека",
      machame_gate: "Ворота Мачаме",
      machame_camp: "Табір Мачаме",
      marangu_gate: "Ворота Марангу",
      mandara_hut: "Хатина Мандара",
      horombo_hut: "Хатина Хоромбо",
      saddle: "Сідловина",
      kibo_hut: "Хатина Кібо",
      hans_meyer_cave: "Печера Ганса Маєра",
      gilmans_point: "Гілманс-Пойнт",
      nalemoru_gate: "Ворота Налемору",
      simba_camp_rongai: "Табір Сімба",
      second_cave_camp: "Табір Друга печера",
      kikelewa_camp: "Табір Кікелева",
      mawenzi_tarn_hut: "Хатина Мавензі-Тарн",
      umbwe_gate: "Ворота Умбве",
      umbwe_cave_camp: "Табір Умбве-Кейв",
      western_breach: "Західний пролом",
      arrow_glacier_camp: "Табір Ерроу-Глейшер",
      crater_camp: "Табір Кратер",
      moir_hut: "Табір Моїр",
      little_lent_hill: "Пагорб Літл-Лент",
      buffalo_camp: "Табір Баффало",
      pofu_camp: "Табір Пофу",
      third_cave_camp: "Табір Третя печера",
      school_hut: "Хатина Скул",
      last_water_point: "Останнє джерело води",
    },
  },
};

function namesOf(locale: string): Names | undefined {
  return locale === "ru" || locale === "uk" ? cyrillicNames[locale] : undefined;
}

function lookup(names: Readonly<Record<string, string>> | undefined, id: string, english: string) {
  return names !== undefined && Object.hasOwn(names, id) ? (names[id] ?? english) : english;
}

/** A route's own name in a language ("Лемошо"), or `english` where the language keeps it. */
export function localRouteName(locale: string, route: string, english: string): string {
  return lookup(namesOf(locale)?.routes, route, english);
}

/** A waypoint's name in a language ("Лагерь Барафу"), or `english` where the language keeps it. */
export function localPlaceName(locale: string, id: string, english: string): string {
  return lookup(namesOf(locale)?.places, id, english);
}

/** A camp's or landmark's name in a language: "Barafu Camp", "Лагерь Барафу". */
export function campName(locale: string, id: CampId): string {
  return localPlaceName(locale, id, camps[id].name);
}
