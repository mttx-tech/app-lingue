// I contenuti sono inclusi nel pacchetto, quindi disponibili offline.
// La validazione avviene in fase di build (scripts/validate.ts).
import courseJson from '../../content/en/course.json';
import placementJson from '../../content/en/placement.json';
import authorsJson from '../../content/en/authors/authors.json';
import { levels, type Author, type Course, type Lesson, type ListeningFile, type Placement, type Reading, type VocabFile, type Word } from '../schema/content.ts';
import { normalize } from './reader.ts';

const lessonFiles = import.meta.glob<Lesson>('../../content/en/grammar/**/*.json', { eager: true, import: 'default' });
const listeningFiles = import.meta.glob<ListeningFile>('../../content/en/listening/*.json', { eager: true, import: 'default' });
const vocabFiles = import.meta.glob<VocabFile>('../../content/en/vocab/*.json', { eager: true, import: 'default' });

const readingFiles = import.meta.glob<Reading>('../../content/en/reading/*.json', { eager: true, import: 'default' });

export const course = courseJson as unknown as Course;

/** Autori della sezione Autori, nell'ordine dei gruppi e cronologico. */
export const authors = authorsJson.authors as unknown as Author[];
export const findAuthor = (id: string): Author | undefined => authors.find((a) => a.id === id);
/** L'autore di un testo (i testi degli autori non sono nell'elenco delle Letture). */
export const authorOfText = (textId: string): Author | undefined => authors.find((a) => a.texts.includes(textId));

/** Testi del lettore, dal livello più basso. */
export const readings: Reading[] = Object.values(readingFiles).sort(
  (a, b) => levels.indexOf(a.level) - levels.indexOf(b.level) || a.title.localeCompare(b.title),
);

/** Lezioni nell'ordine del corso (elenco "grammar" di course.json). */
export const lessons: Lesson[] = Object.values(lessonFiles).sort(
  (a, b) => course.grammar.indexOf(a.id) - course.grammar.indexOf(b.id),
);

export const placementQuestions = (placementJson as unknown as Placement).questions;

const vocab = Object.values(vocabFiles);
export const wordsByTopic = (topic: string): Word[] => vocab.filter((v) => v.topic === topic).flatMap((v) => v.words);
export const findWord = (id: string): Word | undefined => vocab.flatMap((v) => v.words).find((w) => w.id === id);

/** Parola del Vocabolario scritta come il testo dato (per le traduzioni nel lettore). */
export const wordByText = (text: string): Word | undefined => {
  const wanted = normalize(text);
  return vocab.flatMap((v) => v.words).find((w) => normalize(w.en) === wanted);
};

export const findLesson = (id: string): Lesson | undefined => lessons.find((l) => l.id === id);

/** Una scheda di ripasso è una regola (lezione) oppure una parola. */
export function findCardContent(id: string) {
  const lesson = findLesson(id);
  if (lesson) return { type: 'lesson' as const, lesson };
  const word = findWord(id);
  return word ? { type: 'word' as const, word } : undefined;
}

/** Il file di Ascolto del tipo richiesto. */
export const listening = <T extends ListeningFile['type']>(type: T) =>
  Object.values(listeningFiles).find((f) => f.type === type) as Extract<ListeningFile, { type: T }>;
