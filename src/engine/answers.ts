// Confronto delle risposte scritte: ignora maiuscole, punteggiatura e forme contratte.

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bcan't\b|\bcannot\b/g, 'can not')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    // 's e 'd restano come sono: sono ambigui (is / has, would / had).
    .replace(/[.,!?;:"()…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const isCorrect = (given: string, answers: string[]): boolean => {
  const value = normalize(given);
  return value !== '' && answers.some((a) => normalize(a) === value);
};
