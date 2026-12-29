// The language of the site. To add one (e.g. English): add the texts next to
// "it" in every file of this folder, for example pick({ it, en }).
export const language = "it";

export function pick(texts) {
  return texts[language];
}
