import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect } from 'react';
import { getSummary, getTheme } from './db/progress.ts';
import { Authors } from './sections/Authors.tsx';
import { Game } from './sections/Game.tsx';
import { Grammar } from './sections/Grammar.tsx';
import { Home } from './sections/Home.tsx';
import { Placement } from './sections/Placement.tsx';
import { Listening } from './sections/Listening.tsx';
import { Progress } from './sections/Progress.tsx';
import { lessons } from './engine/content.ts';
import { nextLesson } from './engine/placement.ts';
import { Read } from './sections/Read.tsx';
import { Reading } from './sections/Reading.tsx';
import { SavedList } from './sections/Saved.tsx';
import { Vocab } from './sections/Vocab.tsx';
import { Nav } from './ui/components.tsx';
import { useRoute } from './ui/router.ts';

export function App() {
  const [section = '', param, sub] = useRoute();
  const summary = useLiveQuery(getSummary);
  const theme = useLiveQuery(getTheme);

  useEffect(() => {
    if (!theme) return;
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section, param, sub]);

  if (!summary || !theme) return null;

  let screen;
  switch (section) {
    case 'grammar': screen = <Grammar lessonId={param} view={sub} completed={summary.completed} start={summary.placement?.start} />; break;
    case 'listening': screen = <Listening activity={param} param={sub} />; break;
    case 'vocab': screen = <Vocab param={param} />; break;
    case 'game': screen = <Game mode={param} due={summary.due} />; break;
    case 'read': screen = <Read saved={summary.saved} />; break;
    case 'reading': screen = <Reading textId={param} studying={nextLesson(lessons, summary.completed, summary.placement?.start)?.level} />; break;
    case 'authors': screen = <Authors authorId={param} />; break;
    case 'saved': screen = <SavedList />; break;
    case 'placement': screen = <Placement />; break;
    case 'progress': screen = <Progress summary={summary} theme={theme} />; break;
    default: screen = <Home summary={summary} />;
  }

  return (
    <>
      {screen}
      <Nav current={['reading', 'saved', 'authors'].includes(section) ? 'read' : ['progress', 'placement'].includes(section) ? '' : section} />
    </>
  );
}
