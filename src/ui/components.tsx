import type { ReactNode } from 'react';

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
  ['read', 'Leggi', 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7'],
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

/** Sezione a tendina (livelli in Grammatica e Letture, gruppi in Autori). `toggled` ricorda quelle aperte o chiuse a mano. */
export function Dropdown<K>({ id, title, detail, open, toggled, children }: { id: K; title: string; detail: string; open: boolean; toggled: Map<K, boolean>; children: ReactNode }) {
  return (
    <details className="level" open={toggled.get(id) ?? open}>
      <summary className="card" onClick={(e) => toggled.set(id, !(e.currentTarget.parentElement as HTMLDetailsElement).open)}>
        <h2>{title}</h2>
        <span className="muted">{detail}</span>
      </summary>
      {children}
    </details>
  );
}
