// I contenuti sono inclusi nel pacchetto, quindi disponibili offline.
// La validazione avviene in fase di build (scripts/validate.ts).
import courseJson from '../../content/en/course.json';
import placementJson from '../../content/en/placement.json';
import type { Course, Lesson, ListeningFile, Placement, VocabFile, Word } from '../schema/content.ts';

const lessonFiles = import.meta.glob<Lesson>('../../content/en/grammar/**/*.json', { eager: true, import: 'default' });
const listeningFiles = import.meta.glob<ListeningFile>('../../content/en/listening/*.json', { eager: true, import: 'default' });
const vocabFiles = import.meta.glob<VocabFile>('../../content/en/vocab/*.json', { eager: true, import: 'default' });

export const course = courseJson as unknown as Course;

/** Lezioni nell'ordine del corso (elenco "grammar" di course.json). */
export const lessons: Lesson[] = Object.values(lessonFiles).sort(
  (a, b) => course.grammar.indexOf(a.id) - course.grammar.indexOf(b.id),
);

export const placementQuestions = (placementJson as unknown as Placement).questions;

const vocab = Object.values(vocabFiles);
export const wordsByTopic = (topic: string): Word[] => vocab.filter((v) => v.topic === topic).flatMap((v) => v.words);
export const findWord = (id: string): Word | undefined => vocab.flatMap((v) => v.words).find((w) => w.id === id);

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
