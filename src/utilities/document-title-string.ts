interface Texts {
  text: string;
}

export function documentTitleString(texts: Texts[]) {
  return texts.map(({ text }) => `${text} • POS Mart`).join(" • ");
}
