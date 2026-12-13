import type { ReactNode } from 'react';
import type { Level } from '../schema/content.ts';

/** Testo con le parti inglesi marcate da *asterischi*: le mostra in corsivo, con lang="en". */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i} lang="en">{part}</em> : part))}
    </>
  );
}

export function Page({ title, back, children }: { title: string; back?: string; children: ReactNode }) {
  return (
    <main className="page">
      {back !== undefined && (
        <a className="back" href={back}>
          ← Indietro
        </a>
      )}
      <h1>{title}</h1>
      {children}
    </main>
  );
}

export function Row({ href, title, detail }: { href: string; title: string; detail?: string }) {
  return (
    <a className="card row" href={href}>
      <span>{title}</span>
      {detail && <span className="muted">{detail}</span>}
    </a>
  );
}

const items = [
  ['', 'Home', 'M3 11l9-8 9 8v10h-6v-6H9v6H3z'],
  ['grammar', 'Grammatica', 'M4 4h7v16H4zM13 4h7v16h-7z'],
  ['listening', 'Ascolto', 'M4 14v-2a8 8 0 0116 0v2M4 14h4v6H4zM16 14h4v6h-4z'],
  ['vocab', 'Vocabolario', 'M5 3h14v18l-7-4-7 4z'],
  ['game', 'Gioco', 'M3 8h18v9H3zM8 10v5M5.5 12.5h5M16 12h.01M18 14h.01'],
] as const;

export function Nav({ current }: { current: string }) {
  return (
    <nav className="nav" aria-label="Sezioni">
      {items.map(([path, label, icon]) => (
        <a key={label} href={`#/${path}`} aria-current={current === path ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon} />
          </svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

/** Tendina di un livello (Grammatica e Letture). `toggled` ricorda quelle aperte o chiuse a mano. */
export function LevelSection({ level, detail, open, toggled, children }: { level: Level; detail: string; open: boolean; toggled: Map<Level, boolean>; children: ReactNode }) {
  return (
    <details className="level" open={toggled.get(level) ?? open}>
      <summary className="card" onClick={(e) => toggled.set(level, !(e.currentTarget.parentElement as HTMLDetailsElement).open)}>
        <h2>{level}</h2>
        <span className="muted">{detail}</span>
      </summary>
      {children}
    </details>
  );
}
