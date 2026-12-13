// Genera i testi del lettore in content/en/reading/. Modificare qui e rilanciare, non i JSON a mano.
//   node scripts/content/reading-en.mjs
//
// Frasi: «inglese | italiano». Una riga vuota apre un nuovo paragrafo; «A:» o «B:» indica chi parla.
// Glossario: «inglese=italiano» separati da «;» (parole nel senso che hanno nel testo, ed espressioni).
// Le parole comuni (articoli, pronomi, ausiliari...) sono in reading/common.mjs e si aggiungono da sole
// ai testi che le contengono; il glossario del testo ha la precedenza. I testi per argomento sono in
// reading/<argomento>.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import COMMON, { MORE } from './reading/common.mjs';
import food from './reading/food.mjs';
import home from './reading/home.mjs';
import people from './reading/people.mjs';
import travel from './reading/travel.mjs';
import city from './reading/city.mjs';
import authorGroups from './authors/index.mjs';

const DIR = 'content/en/reading';

const WORD = /[\p{L}\p{N}]+(?:['’.,:-][\p{L}\p{N}]+)*/gu;
const parseGlossary = (glossary) => glossary.split(/[;\n]/).map((s) => s.trim()).filter(Boolean).map((s) => {
  const [en, it] = s.split('=').map((x) => x.trim());
  if (!en || !it) throw new Error(`voce di glossario senza traduzione: «${s}»`);
  return { en, it };
});
// Stessa forma di confronto di src/engine/reader.ts (normalize).
const key = (en) => (en.match(WORD) ?? []).join(' ').toLowerCase().replaceAll('’', "'");
// Le parole di MORE già presenti in COMMON restano con la traduzione di COMMON.
const common = parseGlossary(COMMON);
{
  const inCommon = new Set(common.map((g) => key(g.en)));
  for (const g of parseGlossary(MORE)) if (!inCommon.has(key(g.en))) { common.push(g); inCommon.add(key(g.en)); }
}
{
  const seen = new Set();
  for (const g of common) {
    if (seen.has(key(g.en))) throw new Error(`common.mjs: «${g.en}» ripetuto`);
    seen.add(key(g.en));
  }
}

function text({ slug, level, topic, title, titleIt, speakers, male, voice, source, verse, work, body, glossary }) {
  const sentences = [];
  let paragraph = false;
  for (const raw of body.trim().split('\n')) {
    const line = raw.trim();
    if (!line) { paragraph = true; continue; }
    const [, speaker, rest] = line.match(/^(?:([AB]):\s*)?(.*)$/);
    const [en, it] = rest.split('|').map((s) => s.trim());
    sentences.push({ en, it, ...(speaker && { speaker }), ...(paragraph && { p: true }) });
    paragraph = false;
  }
  // Se una voce è ripetuta vale la prima (di solito la più precisa).
  const have = new Set();
  const entries = parseGlossary(glossary).filter((g) => !have.has(key(g.en)) && have.add(key(g.en)));
  const words = new Set(sentences.flatMap((s) => s.en.match(WORD) ?? []).map(key));
  // Le voci che compaiono solo nel titolo (non toccabile) si scartano.
  const all = ` ${sentences.map((s) => key(s.en)).join(" | ")} `;
  for (let i = entries.length - 1; i >= 0; i--) {
    const k = key(entries[i].en);
    if (!all.includes(` ${k} `) && ` ${key(title)} `.includes(` ${k} `)) entries.splice(i, 1);
  }
  for (const g of common) if (words.has(key(g.en)) && !have.has(key(g.en))) entries.push(g);
  const data = { id: `en.reading.${slug}`, level, topic, title, titleIt, ...(speakers && { speakers, male }), ...(voice && { voice }), ...(source && { source }), ...(verse && { verse }), ...(work && { work }), sentences, glossary: entries };
  writeFileSync(`${DIR}/${slug}.json`, JSON.stringify(data, null, 2) + '\n');
  return data.id;
}

mkdirSync(DIR, { recursive: true });

text({
  slug: 'missed-train',
  level: 'A2',
  topic: 'travel',
  title: 'The Missed Train',
  titleIt: 'Il treno perso',
  body: `
Laura had a job interview in Boston on Monday morning. | Laura aveva un colloquio di lavoro a Boston lunedì mattina.
She wanted to take the seven o'clock train, so she set her alarm for six. | Voleva prendere il treno delle sette, quindi mise la sveglia alle sei.
Unfortunately, her phone died during the night, and the alarm never rang. | Purtroppo il telefono si scaricò durante la notte e la sveglia non suonò mai.

When she woke up, it was already half past six. | Quando si svegliò, erano già le sei e mezza.
She got dressed in a hurry, grabbed her bag, and ran out of the house. | Si vestì in fretta, afferrò la borsa e corse fuori di casa.
The station was not far, but she arrived just in time to see the train leave. | La stazione non era lontana, ma arrivò giusto in tempo per vedere il treno partire.

At the ticket office, a friendly man told her not to worry. | In biglietteria un signore gentile le disse di non preoccuparsi.
"There's a bus at seven fifteen," he said. | «C'è un autobus alle sette e un quarto», disse.
"It takes a little longer, but you'll get there by nine." | «Ci mette un po' di più, ma arriverà entro le nove.»

Laura bought a ticket and found a seat by the window. | Laura comprò un biglietto e trovò un posto vicino al finestrino.
On the way, she charged her phone and went over her notes. | Durante il viaggio ricaricò il telefono e ripassò i suoi appunti.
She got to the office ten minutes early, and a week later she got the job. | Arrivò in ufficio con dieci minuti di anticipo e una settimana dopo ottenne il lavoro.
`,
  glossary: `
had a job interview=aveva un colloquio di lavoro; job interview=colloquio di lavoro; set her alarm=mise la sveglia; phone died=il telefono si scaricò
woke up=si svegliò; half past six=le sei e mezza; got dressed=si vestì; in a hurry=in fretta; ran out of=corse fuori da; just in time=giusto in tempo
ticket office=biglietteria; not to worry=di non preoccuparsi; seven fifteen=le sette e un quarto; a little longer=un po' di più; get there=arrivare (lì)
by nine=entro le nove; by the window=vicino al finestrino; on the way=durante il viaggio; went over=ripassò; got to=arrivò a; ten minutes early=con dieci minuti di anticipo; got the job=ottenne il lavoro

Laura=Laura (nome); had=aveva; a=un, una; job=lavoro; interview=colloquio; in=in, a; Boston=Boston (città); on=di, su; Monday=lunedì; morning=mattina
she=lei; wanted=voleva; to=a, di, per (davanti ai verbi); take=prendere; the=il, la, i, le; seven=sette; o'clock=in punto (ora); train=treno; so=quindi; set=mise, impostò; her=suo, sua; alarm=sveglia; for=per; six=sei
unfortunately=purtroppo; phone=telefono; died=si scaricò (letteralmente: morì); during=durante; night=notte; and=e; never=mai; rang=suonò
when=quando; woke=si svegliò; up=su (con woke: svegliarsi); it=esso (soggetto neutro); was=era; already=già; half=mezzo, mezza; past=dopo, passate
got=ottenne, arrivò, diventò; dressed=vestito; hurry=fretta; grabbed=afferrò; bag=borsa; ran=corse; out=fuori; of=di; house=casa
station=stazione; not=non; far=lontano; but=ma; arrived=arrivò; just=giusto, appena; time=tempo; see=vedere; leave=partire
at=a; ticket=biglietto; office=ufficio; friendly=gentile, cordiale; man=uomo, signore; told=disse (a qualcuno); worry=preoccuparsi
there's=c'è; bus=autobus; fifteen=quindici; he=lui; said=disse; takes=ci mette (tempo); little=poco; longer=più a lungo; you'll=tu (lei) + futuro; get=arrivare, ottenere; there=lì; by=entro, vicino a; nine=nove
bought=comprò; found=trovò; seat=posto a sedere; window=finestra, finestrino; way=tragitto, strada; charged=ricaricò; went=andò; over=sopra (con went: ripassare); notes=appunti; ten=dieci; minutes=minuti; early=in anticipo; week=settimana; later=dopo
`,
});

text({
  slug: 'weekend-plans',
  level: 'B1',
  topic: 'leisure',
  title: 'Plans for the Weekend',
  titleIt: 'Programmi per il fine settimana',
  speakers: { A: 'Emma', B: 'Jake' },
  male: 'B',
  body: `
A: Hey Jake, have you made any plans for the weekend? | Ehi Jake, hai fatto programmi per il fine settimana?
B: Not really. | Non proprio.
B: I was going to stay home and catch up on some sleep. | Pensavo di stare a casa e recuperare un po' di sonno.
A: That sounds a bit boring. | Sembra un po' noioso.
A: A few of us are going hiking on Saturday. | Alcuni di noi sabato vanno a fare un'escursione.
A: Why don't you come along? | Perché non vieni con noi?

B: I haven't been hiking in ages. | Non faccio un'escursione da secoli.
B: How long is the trail? | Quanto è lungo il sentiero?
A: About six miles, and it's mostly flat. | Circa sei miglia, ed è quasi tutto in piano.
A: You can turn back whenever you like. | Puoi tornare indietro quando vuoi.
B: What if it rains? | E se piove?
A: We'll put it off until Sunday. | Lo rimandiamo a domenica.

B: All right, count me in. | Va bene, conta su di me.
B: Should I bring anything? | Devo portare qualcosa?
A: Just some water and a pair of comfortable shoes. | Solo un po' d'acqua e un paio di scarpe comode.
A: I'll take care of the sandwiches. | Ai panini ci penso io.
B: Great, I'm looking forward to it already. | Ottimo, non vedo già l'ora.
A: Don't oversleep. | Non dormire troppo.
A: We're meeting at eight sharp! | Ci vediamo alle otto in punto!
`,
  glossary: `
made any plans=fatto dei programmi; not really=non proprio; was going to=avevo intenzione di; stay home=stare a casa; catch up on=recuperare
a bit=un po'; a few of us=alcuni di noi; going hiking=andare a fare un'escursione; why don't you=perché non (proposta); come along=venire con noi
in ages=da secoli; how long=quanto è lungo, quanto tempo; turn back=tornare indietro; what if=e se; put it off=rimandarlo
all right=va bene; count me in=conta su di me, ci sto; a pair of=un paio di; take care of=occuparsi di; looking forward to=non vedere l'ora di; eight sharp=le otto in punto

hey=ehi; Jake=Jake (nome); have=avere (ausiliare); you=tu; made=fatto; any=qualche, dei; plans=programmi; for=per; the=il, la, i, le; weekend=fine settimana
not=non; really=davvero; I=io; was=ero; going=andando; to=a, di; stay=stare, restare; home=casa; and=e; catch=prendere; up=su; on=su, di; some=un po' di; sleep=sonno
that=quello, ciò; sounds=sembra; a=un, uno; bit=pochino; boring=noioso; few=pochi; of=di; us=noi; are=sono; hiking=escursionismo; Saturday=sabato
why=perché; don't=non (con i verbi); come=venire; along=insieme
haven't=non ho (ausiliare); been=stato; in=in, da; ages=secoli, un'eternità; how=come, quanto; long=lungo; is=è; trail=sentiero
about=circa; six=sei; miles=miglia; it's=è; mostly=per lo più; flat=piatto, in piano; can=puoi, potere; turn=girare; back=indietro; whenever=ogni volta che, quando; like=piacere, volere
what=che cosa; if=se; it=lo, esso; rains=piove; we'll=noi + futuro; put=mettere; off=via (con put: rimandare); until=fino a; Sunday=domenica
all=tutto; right=giusto; count=contare; me=me, mi; should=dovrei; bring=portare; anything=qualcosa
just=solo; water=acqua; pair=paio; comfortable=comodo; shoes=scarpe; I'll=io + futuro; take=prendere; care=cura; sandwiches=panini
great=ottimo; I'm=io sono; looking=guardando; forward=avanti; already=già; oversleep=dormire troppo, non svegliarsi in tempo; we're=noi siamo; meeting=ci incontriamo; at=a; eight=otto; sharp=in punto
Emma=Emma (nome)
`,
});

for (const spec of [...people, ...home, ...food, ...travel, ...city]) text(spec);

// Autori: i testi di ogni autore (vita, pensiero, opere, estratti) con la sua voce, più l'elenco degli autori.
// Id dei testi: en.reading.lit-<autore>-<nome> (Letteratura) o en.reading.phil-<autore>-<nome> (Filosofia).
const PREFIX = { literature: 'lit', philosophy: 'phil' };
const authors = Object.entries(authorGroups).flatMap(([group, list]) => list.map(({ author: { slug, ...author }, texts }) => ({
  id: `en.author.${slug}`,
  ...author,
  group,
  texts: texts.map((spec) => text({ ...spec, slug: `${PREFIX[group]}-${slug}-${spec.slug}`, topic: 'authors', voice: author.voice })),
})));
mkdirSync('content/en/authors', { recursive: true });
writeFileSync('content/en/authors/authors.json', JSON.stringify({ authors }, null, 2) + '\n');

console.log(`Testi scritti in ${DIR}.`);
