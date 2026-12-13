// Sezione Autori: elenco diviso in Letteratura e Filosofia, e una scheda per autore con ritratto e testi.
import { authors, findAuthor, readings } from '../engine/content.ts';
import { authorGroups, type Author } from '../schema/content.ts';
import { Dropdown, Page, Row } from '../ui/components.tsx';

const groupTitles: Record<Author['group'], string> = { literature: 'Letteratura', philosophy: 'Filosofia' };

const years = (a: Author) => `${a.born}–${a.died}`;

/** Ritratto, oppure le iniziali se l'immagine non c'è ancora. */
function Portrait({ author, large }: { author: Author; large?: boolean }) {
  const className = `portrait${large ? ' large' : ''}`;
  if (!author.portrait) {
    const initials = author.name.split(' ').map((w) => w[0]).filter((c) => /\p{Lu}/u.test(c!));
    return <span className={`${className} initials`} aria-hidden="true">{initials[0]}{initials.at(-1)}</span>;
  }
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}authors/${author.portrait.file}`}
      alt={large ? `Ritratto di ${author.name}` : ''}
    />
  );
}

/** Tendine aperte a mano: restano così tornando dalla scheda di un autore. */
const toggled = new Map<Author['group'], boolean>();

function List() {
  return (
    <Page title="Autori" back="#/read">
      <p className="muted">Vita, pensiero e opere in inglese, con traduzione, e brani originali.</p>
      {authorGroups.map((group) => {
        const items = authors.filter((x) => x.group === group);
        return (
          <Dropdown key={group} id={group} title={groupTitles[group]} detail={`${items.length} autori`} open={false} toggled={toggled}>
            {items.map((a) => (
              <a className="card row author" href={`#/authors/${a.id}`} key={a.id}>
                <Portrait author={a} />
                <span>
                  <strong>{a.name}</strong>
                  <span className="muted">{a.country} · {years(a)}</span>
                </span>
              </a>
            ))}
          </Dropdown>
        );
      })}
    </Page>
  );
}

function Detail({ author }: { author: Author }) {
  const texts = author.texts.map((id) => readings.find((r) => r.id === id)!);
  const ours = texts.filter((t) => !t.source && !t.work);
  const works = texts.filter((t) => t.work);
  const originals = texts.filter((t) => t.source);
  return (
    <Page title={author.name} back="#/authors">
      <Portrait author={author} large />
      <p className="muted">{author.country} · {years(author)}</p>
      <p>{author.summary}</p>
      <h2>{works.length > 0 ? 'Vita e pensiero' : 'Vita, pensiero e opere'}</h2>
      {ours.map((t) => <Row key={t.id} href={`#/reading/${t.id}`} title={t.title} detail={`${t.titleIt} · ${t.level}`} />)}
      {works.length > 0 && (
        <>
          <h2>Le opere: riassunto e spiegazione</h2>
          {works.map((t) => <Row key={t.id} href={`#/reading/${t.id}`} title={t.title} detail={`${t.titleIt} · ${t.level}`} />)}
        </>
      )}
      {originals.length > 0 && (
        <>
          <h2>Brani originali</h2>
          {originals.map((t) => (
            <Row key={t.id} href={`#/reading/${t.id}`} title={t.title} detail={`${t.source!.work} (${t.source!.year}) · ${t.level}`} />
          ))}
        </>
      )}
      {author.portrait && <p className="muted credit">Ritratto: {author.portrait.credit}. Pubblico dominio, da Wikimedia Commons.</p>}
    </Page>
  );
}

export function Authors({ authorId }: { authorId?: string }) {
  const author = authorId ? findAuthor(authorId) : undefined;
  return author ? <Detail author={author} /> : <List />;
}
