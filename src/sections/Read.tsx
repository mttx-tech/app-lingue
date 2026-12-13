// Scheda «Leggi» della barra in basso: letture, autori e parole salvate.
import { Page, Row } from '../ui/components.tsx';

export function Read({ saved }: { saved: number }) {
  return (
    <Page title="Leggi">
      <Row href="#/reading" title="Letture e dialoghi" detail="→" />
      <Row href="#/authors" title="Autori: letteratura e filosofia" detail="→" />
      <Row href="#/saved" title="Da Imparare" detail={saved === 1 ? '1 voce' : `${saved} voci`} />
    </Page>
  );
}
