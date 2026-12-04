import type { OfficialPassage } from "./public-extraction";
import { territoryKey } from "./public-inventory";

const regions = [
  ["andalucia", /\bandalucia\b/],
  ["aragon", /\baragon\b/],
  ["asturias", /\basturias\b/],
  ["illes balears", /\b(?:illes balears|islas baleares|baleares)\b/],
  ["canarias", /\bcanarias\b/],
  ["cantabria", /\bcantabria\b/],
  ["castilla-la mancha", /\bcastilla[ -]+la mancha\b/],
  ["castilla y leon", /\bcastilla y leon\b/],
  ["cataluna", /\b(?:cataluna|catalunya)\b/],
  ["comunitat valenciana", /\b(?:comunitat valenciana|comunidad valenciana|valencia)\b/],
  ["extremadura", /\bextremadura\b/],
  ["galicia", /\bgalicia\b/],
  ["madrid", /\bmadrid\b/],
  ["murcia", /\bmurcia\b/],
  ["navarra", /\bnavarra\b/],
  ["pais vasco", /\b(?:pais vasco|euskadi)\b/],
  ["la rioja", /\bla rioja\b/],
  ["ceuta", /\bceuta\b/],
  ["melilla", /\bmelilla\b/],
] as const;

const mentionedRegions = (value: string) => {
  const text = territoryKey(value).replace(/\s+/gu, " ");
  return regions.filter(([, alias]) => alias.test(text)).map(([region]) => region);
};

export const calendarTerritory = (value: string) => mentionedRegions(value)[0];
const monthNames =
  "enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre";
const monthHeading = new RegExp(`^(?:${monthNames})\\s+\\d{4}$`, "i");
const holiday = new RegExp(`^\\d{1,2}\\s+de\\s+(?:${monthNames})\\b`, "i");

export function calendarPassages(pages: OfficialPassage[], year: string) {
  return pages.flatMap((page) => {
    const lines = page.text.split("\n").map((line) => line.replace(/\s+/gu, " ").trim());
    if (!lines.some((line) => holiday.test(line))) return [];
    const areas = mentionedRegions(page.text);
    const territory = areas.length === 1 ? areas[0] : "espana";
    const text = lines.filter(
      (line) =>
        line && !/^[\d\s/.,-]+$|^(?:[LMXJVSD]\s*)+$/u.test(line) && !monthHeading.test(line),
    );
    return [
      {
        ...page,
        label: `${territory} · ${page.label}`,
        text: [`Calendario laboral ${year} · ${territory}`, ...text].join("\n"),
      },
    ];
  });
}
