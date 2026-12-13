// Sezione Autori: un file per autore, divisi in Letteratura e Filosofia, ciascun gruppo in ordine cronologico.
// Ogni file esporta { author, texts }: author = { slug, name, born, died, country, summary, voice }
// (l'id `en.author.<slug>` e il gruppo li aggiunge il generatore); texts = testi nel formato del lettore:
// vita, pensiero, opere (scritti da noi, livello B2), poi gli estratti originali (livello C1, con `source`).
// Estratti solo da opere di pubblico dominio sia in Italia (autore morto da più di 70 anni) sia negli
// Stati Uniti (opera pubblicata entro il 1930). Russell (morto nel 1970) è protetto in Italia fino al 2040:
// per lui solo i testi scritti da noi, con qualche breve citazione. Gli autori aggiunti dal 2026-12-14
// (Orwell e gli altri) hanno solo testi nostri: vita, pensiero e, per ogni opera importante, riassunto e
// spiegazione (`work: true`); il loro glossario si calcola con glossary.mjs.
import shakespeare from './shakespeare.mjs';
import austen from './austen.mjs';
import dickens from './dickens.mjs';
import twain from './twain.mjs';
import wilde from './wilde.mjs';
import conanDoyle from './conan-doyle.mjs';
import woolf from './woolf.mjs';
import fitzgerald from './fitzgerald.mjs';
import locke from './locke.mjs';
import hume from './hume.mjs';
import wollstonecraft from './wollstonecraft.mjs';
import mill from './mill.mjs';
import thoreau from './thoreau.mjs';
import russell from './russell.mjs';
import orwell from './orwell.mjs';
import shelley from './shelley.mjs';
import poe from './poe.mjs';
import bronte from './bronte.mjs';
import dickinson from './dickinson.mjs';
import wells from './wells.mjs';
import jackLondon from './london.mjs';
import joyce from './joyce.mjs';
import smith from './smith.mjs';
import emerson from './emerson.mjs';
import bacon from './bacon.mjs';
import hobbes from './hobbes.mjs';
import bentham from './bentham.mjs';
import james from './james.mjs';
import dewey from './dewey.mjs';

export default {
  literature: [shakespeare, austen, shelley, poe, dickens, bronte, dickinson, twain, wilde, conanDoyle, wells, jackLondon, woolf, joyce, fitzgerald, orwell],
  philosophy: [bacon, hobbes, locke, hume, smith, bentham, wollstonecraft, emerson, mill, thoreau, james, dewey, russell],
};
