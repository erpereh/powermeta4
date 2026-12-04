import type { ManualEvidence } from "./retrieve";

const normalize = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
const subject = "[\\p{L}][\\p{L}0-9 -]{0,49}?";
const lookupQuestion = new RegExp(
  `^segun la tabla (?:del? |de (?:los |las )?)([^,¿?]{4,80}),?\\s*¿?que (?:numero|codigo|identificador|id) corresponde a (${subject})(?: y (?:cual|que (?:numero|codigo|identificador|id)) a (${subject}))?\\??$`,
  "u",
);
const topicWords = (value: string) =>
  (normalize(value).match(/[a-z0-9]+/g) ?? [])
    .filter((token) => !["de", "del", "la", "las", "el", "los"].includes(token))
    .map((token) => token.replace(/(?:res|s)$/, (ending) => (ending === "res" ? "r" : "")));

export function parseTableLookup(question: string) {
  const [, title, first, second] = lookupQuestion.exec(normalize(question)) ?? [];
  if (!title || !first) return null;
  const topic = topicWords(title);
  return topic.length >= 2 ? { topic, subjects: second ? [first, second] : [first] } : null;
}

export function exactTableAnswer(
  lookup: ReturnType<typeof parseTableLookup>,
  evidence: readonly ManualEvidence[],
) {
  if (!lookup) return "";
  let answer: { lines: string; index: number } | undefined;
  const knownCodes = new Map<string, string>();
  for (const [index, hit] of evidence.entries()) {
    if (hit.publicSource || hit.kind !== "table") continue;
    const section = new Set(topicWords(hit.section));
    if (!lookup.topic.every((word) => section.has(word))) continue;
    const [columns, ...rows] = hit.text
      .split("\n")
      .map((row) => row.split("|").map((cell) => cell.trim()));
    if (!/^(?:id|codigo|identificador|numero)$/.test(normalize(columns?.[0] ?? ""))) continue;
    const matches = new Map<string, { code: string; label: string }>();
    for (const [code, label] of rows) {
      if (!code || !label || !/^\d{1,8}$/.test(code)) continue;
      const name = normalize(label);
      if (!lookup.subjects.includes(name)) continue;
      if (knownCodes.has(name) && knownCodes.get(name) !== code) return "";
      knownCodes.set(name, code);
      matches.set(name, { code, label });
    }
    const ordered = lookup.subjects.map((name) => matches.get(name));
    if (ordered.every((row) => row !== undefined)) {
      answer ??= {
        lines: ordered.map(({ code, label }) => `${label}: ${code}.`).join("\n"),
        index,
      };
    }
  }
  return answer ? `${answer.lines} [[R${answer.index + 1}]]` : "";
}
