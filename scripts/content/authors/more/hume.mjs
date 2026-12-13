// David Hume, approfondimento (2026-12-13): spiegazione del Trattato, della Ricerca, dei Dialoghi e della
// Storia d'Inghilterra, e un testo sugli ultimi giorni e l'eredità. Testi scritti da noi (B2).
import { withGlossaries } from '../glossary.mjs';

const WORDS = `
Hume=Hume (cognome); Hume's=di Hume; David=David (nome)
adam=Adam (nome); advocates=avvocati; albert=Albert (nome); apart=separato (apart from: separato da); backgammon=backgammon (gioco da tavolo); boswell=Boswell (cognome); caesar=Cesare; charles=Carlo (re) / Charles (nome); darwin's=di Darwin; edinburgh=Edimburgo; einstein=Einstein (cognome); flèche=Flèche (La Flèche, cittadina francese); la=La (La Flèche); james=James (nome); julius=Giulio; smith=Smith (cognome); stuart=Stuart (dinastia reale); tories=tory (conservatori inglesi); tudors=Tudor (dinastia reale); whigs=whig (liberali inglesi); watch=orologio; points=punti; standard=di riferimento; marked=segnò; volume=volume; shade=ombra; telling=dire; woke=risvegliò; holds=tiene; grow=nascono, crescono; existed=esistito; enjoys=si diverte; maker=costruttore, creatore; fitted=montato, collegato; dines=pranza; cures=cura; tear=lacrima; shedding=versare
existing=esistenti; footnote=nota a piè di pagina
`;

export default withGlossaries(WORDS, [
  {
    slug: 'treatise',
    level: 'B2',
    work: true,
    title: 'A Treatise of Human Nature',
    titleIt: 'Il Trattato sulla natura umana',
    body: `
Hume wrote A Treatise of Human Nature in his twenties, during three quiet years in France, mostly in the small town of La Flèche, where Descartes had gone to school. | Hume scrisse il Trattato sulla natura umana poco più che ventenne, durante tre anni tranquilli in Francia, soprattutto nella cittadina di La Flèche, dove aveva studiato Cartesio.
The book appeared without his name in 1739 and 1740, and it was almost completely ignored. | Il libro uscì senza il suo nome nel 1739 e nel 1740, e fu quasi del tutto ignorato.
Years later, Hume wrote that it fell dead-born from the press, without even exciting a murmur among the zealots. | Anni dopo Hume scrisse che era nato morto dalla stampa, senza suscitare neppure un mormorio tra i fanatici.

Its subtitle explains its ambition: an attempt to introduce the experimental method of reasoning into moral subjects. | Il sottotitolo ne spiega l'ambizione: un tentativo di introdurre il metodo sperimentale di ragionamento negli argomenti morali.
Newton had explained the movements of the planets with a few simple laws, and Hume wanted to do the same for the human mind, building a science of human nature on observation rather than on speculation. | Newton aveva spiegato i movimenti dei pianeti con poche leggi semplici, e Hume voleva fare lo stesso per la mente umana, costruendo una scienza della natura umana sull'osservazione più che sulla speculazione.
Just as gravity holds the planets together, he suggested, a gentle force of association connects our ideas: we pass naturally from one idea to another when they resemble each other, when they are close in time or place, or when one seems to be the cause of the other. | Come la gravità tiene insieme i pianeti, suggeriva, una dolce forza di associazione collega le nostre idee: passiamo naturalmente da un'idea all'altra quando si somigliano, quando sono vicine nel tempo o nello spazio, o quando l'una sembra la causa dell'altra.

The first book contains one of his most surprising ideas, about the self. | Il primo libro contiene una delle sue idee più sorprendenti, quella sull'io.
When I look inside myself, Hume says, I always find some particular perception, such as heat or cold, light or shade, love or hatred, but I never find a self apart from these perceptions. | Quando guardo dentro di me, dice Hume, trovo sempre una percezione particolare, come il caldo o il freddo, la luce o l'ombra, l'amore o l'odio, ma non trovo mai un io separato da queste percezioni.
What we call a person, he concludes, is nothing but a bundle of different perceptions that follow each other with great speed. | Ciò che chiamiamo persona, conclude, non è altro che un fascio di percezioni diverse che si susseguono a grande velocità.

At the end of this book, Hume describes how his doubts left him confused and almost desperate. | Alla fine di questo libro Hume racconta come i suoi dubbi lo avessero lasciato confuso e quasi disperato.
Fortunately, nature itself cures this philosophical melancholy: he dines, plays a game of backgammon, talks with his friends, and after a few hours his doubts seem cold and ridiculous. | Per fortuna è la natura stessa a curare questa malinconia filosofica: pranza, gioca una partita a backgammon, chiacchiera con gli amici, e dopo qualche ora i suoi dubbi gli sembrano freddi e ridicoli.

The second book studies the passions, such as pride, love, and hatred, and the third explains morality. | Il secondo libro studia le passioni, come l'orgoglio, l'amore e l'odio, e il terzo spiega la morale.
Some virtues, such as kindness, come naturally from sympathy, while others, such as justice and respect for property, are artificial, because they grow out of conventions that people slowly develop to live together. | Alcune virtù, come la gentilezza, nascono naturalmente dalla simpatia, mentre altre, come la giustizia e il rispetto della proprietà, sono artificiali, perché nascono da convenzioni che le persone sviluppano lentamente per vivere insieme.
In the same book he also observes that many writers move, without noticing, from describing what is to telling us what ought to be, a jump that no argument can justify. | Nello stesso libro osserva anche che molti autori passano, senza accorgersene, dal descrivere ciò che è al dirci ciò che deve essere, un salto che nessun ragionamento può giustificare.
`,
    glossary: `
A Treatise of Human Nature=Trattato sulla natura umana; in his twenties=poco più che ventenne, sui vent'anni; mostly=soprattutto; La Flèche=La Flèche (cittadina francese); Descartes=Cartesio (filosofo francese); had gone to school=aveva studiato; without his name=senza il suo nome; almost completely ignored=quasi del tutto ignorato; fell dead-born from the press=nacque morto dalla stampa; dead-born=nato morto; without even exciting a murmur=senza suscitare neppure un mormorio; exciting=suscitare; zealots=fanatici
subtitle explains its ambition=il sottotitolo ne spiega l'ambizione; an attempt to introduce=un tentativo di introdurre; the experimental method of reasoning=il metodo sperimentale di ragionamento; moral subjects=argomenti morali; Newton=Newton (scienziato inglese); the movements of the planets=i movimenti dei pianeti; the same for=lo stesso per; rather than=più che; speculation=speculazione; just as=come, proprio come; holds the planets together=tiene insieme i pianeti; a gentle force of association=una dolce forza di associazione; resemble each other=si somigliano; close in time or place=vicine nel tempo o nello spazio
most surprising ideas=idee più sorprendenti; the self=l'io; look inside myself=guardo dentro di me; particular perception=percezione particolare; light or shade=la luce o l'ombra; love or hatred=l'amore o l'odio; apart from=separato da; nothing but=non altro che; a bundle of different perceptions=un fascio di percezioni diverse; follow each other=si susseguono; with great speed=a grande velocità
at the end of=alla fine di; left him=lo avevano lasciato; almost desperate=quasi disperato; fortunately=per fortuna; nature itself=la natura stessa; philosophical melancholy=malinconia filosofica; plays a game of backgammon=gioca una partita a backgammon; after a few hours=dopo qualche ora; cold and ridiculous=freddi e ridicoli
the passions=le passioni; pride, love, and hatred=l'orgoglio, l'amore e l'odio; come naturally from sympathy=nascono naturalmente dalla simpatia; respect for property=rispetto della proprietà; grow out of conventions=nascono da convenzioni; live together=vivere insieme; without noticing=senza accorgersene; what is=ciò che è; what ought to be=ciò che deve essere; ought=dovere (ought to be: dovrebbe essere); no argument can justify=nessun ragionamento può giustificare
`,
  },
  {
    slug: 'enquiry',
    level: 'B2',
    work: true,
    title: 'An Enquiry Concerning Human Understanding',
    titleIt: "La Ricerca sull'intelletto umano",
    body: `
An Enquiry Concerning Human Understanding, first published in 1748, is the shorter and clearer version of the first book of the Treatise. | La Ricerca sull'intelletto umano, pubblicata per la prima volta nel 1748, è la versione più breve e più chiara del primo libro del Trattato.
Shortly before his death, Hume asked readers to judge his philosophy by this and his other later works, not by the Treatise, and the Enquiry remains the best introduction to his thought. | Poco prima di morire Hume chiese ai lettori di giudicare la sua filosofia da questa e dalle altre opere successive, non dal Trattato, e la Ricerca resta la migliore introduzione al suo pensiero.

Its most famous pages concern our knowledge of the future. | Le sue pagine più famose riguardano la nostra conoscenza del futuro.
The bread that I ate yesterday nourished me, Hume observes, but what guarantees that the same kind of bread will nourish me tomorrow? | Il pane che ho mangiato ieri mi ha nutrito, osserva Hume, ma che cosa garantisce che lo stesso tipo di pane mi nutrirà domani?
No logical argument can prove it, because it is perfectly possible to imagine that nature might suddenly change. | Nessun ragionamento logico può dimostrarlo, perché è perfettamente possibile immaginare che la natura cambi all'improvviso.
And we cannot prove it from experience either, because every argument from experience already assumes that the future will resemble the past. | E non possiamo dimostrarlo nemmeno con l'esperienza, perché ogni ragionamento basato sull'esperienza presuppone già che il futuro somiglierà al passato.
What leads us, then, is not reason but custom, which Hume calls the great guide of human life. | Ciò che ci guida, allora, non è la ragione ma l'abitudine, che Hume chiama la grande guida della vita umana.
Without it, we would not know how to use our memory and our senses to act in the world. | Senza di essa non sapremmo come usare la memoria e i sensi per agire nel mondo.

Hume also offers a solution to the old quarrel between freedom and necessity. | Hume propone anche una soluzione all'antica disputa tra libertà e necessità.
Human actions, he argues, follow regular causes like everything else in nature, otherwise we could never predict how people will behave. | Le azioni umane, sostiene, seguono cause regolari come tutto il resto della natura, altrimenti non potremmo mai prevedere come si comporteranno le persone.
But this does not destroy our freedom, because liberty simply means the power to act according to our own choices, and not being forced or chained. | Ma questo non distrugge la nostra libertà, perché la libertà significa semplicemente il potere di agire secondo le proprie scelte, senza essere costretti né incatenati.
Much of the dispute, he suggests, comes only from words used in confused ways. | Gran parte della disputa, suggerisce, nasce solo da parole usate in modo confuso.

The chapter on miracles gives a rule that is still quoted by scientists: a wise man proportions his belief to the evidence. | Il capitolo sui miracoli dà una regola che gli scienziati citano ancora: un uomo saggio proporziona la sua fiducia alle prove.
The book ends with a provocative image. | Il libro si chiude con un'immagine provocatoria.
If we take any book in our hands, Hume says, we should ask whether it contains any reasoning about numbers, or any reasoning about facts based on experience. | Se prendiamo in mano un libro qualsiasi, dice Hume, dovremmo chiederci se contiene qualche ragionamento sui numeri, o qualche ragionamento sui fatti basato sull'esperienza.
If it contains neither, we should commit it to the flames, because it can contain nothing but sophistry and illusion. | Se non contiene né l'uno né l'altro, dovremmo gettarlo nelle fiamme, perché non può contenere altro che sofismi e illusioni.
`,
    glossary: `
An Enquiry Concerning Human Understanding=Ricerca sull'intelletto umano; first published=pubblicata per la prima volta; shorter and clearer version=versione più breve e più chiara; the first book of the Treatise=il primo libro del Trattato; Treatise=Trattato; to judge his philosophy=di giudicare la sua filosofia; by this book alone=solo da questo libro; the best introduction=la migliore introduzione
most famous pages=pagine più famose; the bread that I ate yesterday=il pane che ho mangiato ieri; nourished me=mi ha nutrito; guarantees=garantisce; the same kind of bread=lo stesso tipo di pane; will nourish me tomorrow=mi nutrirà domani; logical argument=ragionamento logico; perfectly possible=perfettamente possibile; might suddenly change=cambi all'improvviso; either=nemmeno; already assumes=presuppone già; will resemble the past=somiglierà al passato; what leads us=ciò che ci guida; custom=abitudine, consuetudine; the great guide of human life=la grande guida della vita umana; without it=senza di essa; to act in the world=per agire nel mondo
offers a solution=propone una soluzione; the old quarrel=l'antica disputa; freedom and necessity=libertà e necessità; human actions=le azioni umane; regular causes=cause regolari; like everything else in nature=come tutto il resto della natura; otherwise=altrimenti; predict=prevedere; behave=comportarsi; according to our own choices=secondo le proprie scelte; forced or chained=costretti né incatenati; much of the dispute=gran parte della disputa; in confused ways=in modo confuso
the chapter on miracles=il capitolo sui miracoli; is still quoted by scientists=gli scienziati citano ancora; a wise man proportions his belief to the evidence=un uomo saggio proporziona la sua fiducia alle prove; proportions=proporziona; ends with=si chiude con; provocative image=immagine provocatoria; take any book in our hands=prendiamo in mano un libro qualsiasi; reasoning about numbers=ragionamento sui numeri; reasoning about facts=ragionamento sui fatti; contains neither=non contiene né l'uno né l'altro; commit it to the flames=gettarlo nelle fiamme; flames=fiamme; nothing but=niente altro che; sophistry and illusion=sofismi e illusioni; sophistry=sofismi
`,
  },
  {
    slug: 'dialogues',
    level: 'B2',
    work: true,
    title: 'Dialogues Concerning Natural Religion',
    titleIt: 'I Dialoghi sulla religione naturale',
    body: `
Hume worked on the Dialogues Concerning Natural Religion for more than twenty years, but he never dared to publish them. | Hume lavorò ai Dialoghi sulla religione naturale per più di vent'anni, ma non osò mai pubblicarli.
His friend Adam Smith was unwilling to take responsibility for them, so they were finally published by Hume's nephew in 1779, three years after the philosopher's death. | Il suo amico Adam Smith non volle assumersene la responsabilità, e così furono pubblicati dal nipote di Hume nel 1779, tre anni dopo la morte del filosofo.

The book is a conversation between three characters. | Il libro è una conversazione tra tre personaggi.
Cleanthes believes that the order of the universe proves the existence of an intelligent creator. | Cleante crede che l'ordine dell'universo dimostri l'esistenza di un creatore intelligente.
Demea is a traditional believer who thinks that God can be known by pure reason, but that his nature is beyond our understanding. | Demea è un credente tradizionale, convinto che Dio si possa conoscere con la sola ragione, ma che la sua natura sia al di là della nostra comprensione.
Philo is a skeptic who enjoys finding the weak points in every argument. | Filone è uno scettico che si diverte a trovare i punti deboli di ogni ragionamento.

Cleanthes presents the argument from design. | Cleante presenta l'argomento del disegno.
The world, he says, is like a great machine made of countless smaller machines, all fitted together with wonderful precision. | Il mondo, dice, è come una grande macchina fatta di innumerevoli macchine più piccole, tutte collegate tra loro con meravigliosa precisione.
Since similar effects have similar causes, the author of nature must be similar to the human mind, though much greater. | Poiché effetti simili hanno cause simili, l'autore della natura deve somigliare alla mente umana, anche se molto più grande.

Philo attacks this comparison from many sides. | Filone attacca questo paragone da molti lati.
We know that houses are built by architects because we have seen it happen many times, but we have never seen a world being made. | Sappiamo che le case sono costruite da architetti perché l'abbiamo visto accadere molte volte, ma non abbiamo mai visto fare un mondo.
Perhaps the universe is more like an animal or a plant, which grows by itself, than like a watch. | Forse l'universo somiglia più a un animale o a una pianta, che crescono da soli, che a un orologio.
And even if it had a maker, this world might be the first rough attempt of a child god, the work of an old god who has since died, or the product of a team of gods. | E anche se avesse un costruttore, questo mondo potrebbe essere il primo goffo tentativo di un dio bambino, l'opera di un dio vecchio morto nel frattempo, o il prodotto di una squadra di dei.

The hardest problem is the existence of evil. | Il problema più difficile è l'esistenza del male.
Philo repeats the ancient questions of Epicurus: if God wants to prevent evil but cannot, he is not all-powerful; if he can but does not want to, he is not good. | Filone ripete le antiche domande di Epicuro: se Dio vuole impedire il male ma non può, non è onnipotente; se può ma non vuole, non è buono.
Looking at the suffering of animals and human beings, he concludes that nature seems indifferent to good and evil. | Guardando la sofferenza degli animali e degli esseri umani, conclude che la natura sembra indifferente al bene e al male.

The ending is deliberately ambiguous, and readers still argue about which character speaks for Hume. | Il finale è volutamente ambiguo, e i lettori discutono ancora su quale personaggio parli per Hume.
Most scholars think that his voice is closest to Philo's. | La maggior parte degli studiosi pensa che la sua voce sia più vicina a quella di Filone.
Eighty years later, Charles Darwin's theory of evolution offered a natural explanation for the appearance of design in living beings, the explanation that none of the three characters could find. | Ottant'anni dopo, la teoria dell'evoluzione di Charles Darwin offrì una spiegazione naturale dell'apparenza di disegno negli esseri viventi, la spiegazione che nessuno dei tre personaggi riusciva a trovare.
`,
    glossary: `
Dialogues Concerning Natural Religion=Dialoghi sulla religione naturale; worked on=lavorò a; for more than twenty years=per più di vent'anni; never dared to publish them=non osò mai pubblicarli; Adam Smith=Adam Smith (economista scozzese); was unwilling to=non volle; take responsibility for them=assumersene la responsabilità; Hume's nephew=il nipote di Hume; the philosopher's death=la morte del filosofo
three characters=tre personaggi; Cleanthes=Cleante (personaggio); the order of the universe=l'ordine dell'universo; intelligent creator=creatore intelligente; Demea=Demea (personaggio); traditional believer=credente tradizionale; by pure reason=con la sola ragione; beyond our understanding=al di là della nostra comprensione; Philo=Filone (personaggio); skeptic=scettico; enjoys finding=si diverte a trovare; the weak points=i punti deboli
argument from design=argomento del disegno; design=disegno, progetto; a great machine=una grande macchina; countless smaller machines=innumerevoli macchine più piccole; fitted together=collegate tra loro, montate insieme; wonderful precision=meravigliosa precisione; similar effects have similar causes=effetti simili hanno cause simili; the author of nature=l'autore della natura; though much greater=anche se molto più grande
from many sides=da molti lati; architects=architetti; seen it happen=visto accadere; a world being made=fare un mondo; grows by itself=cresce da solo; a watch=un orologio; even if=anche se; a maker=un costruttore, un creatore; the first rough attempt=il primo goffo tentativo; a child god=un dio bambino; an old god who has since died=un dio vecchio morto nel frattempo; has since died=è morto nel frattempo; a team of gods=una squadra di dei
the hardest problem=il problema più difficile; the existence of evil=l'esistenza del male; Epicurus=Epicuro (filosofo greco); prevent evil=impedire il male; all-powerful=onnipotente; does not want to=non vuole; indifferent to good and evil=indifferente al bene e al male
deliberately ambiguous=volutamente ambiguo; still argue about=discutono ancora su; speaks for Hume=parla per Hume; most scholars=la maggior parte degli studiosi; closest to Philo's=più vicina a quella di Filone; Philo's=di Filone; eighty years later=ottant'anni dopo; Charles Darwin's=di Charles Darwin; theory of evolution=teoria dell'evoluzione; natural explanation=spiegazione naturale; the appearance of design=l'apparenza di disegno; living beings=esseri viventi; none of the three characters=nessuno dei tre personaggi
`,
  },
  {
    slug: 'history',
    level: 'B2',
    work: true,
    title: 'The History of England',
    titleIt: "La Storia d'Inghilterra",
    body: `
In 1752 Hume became the librarian of the Advocates' Library in Edinburgh, one of the largest libraries in Scotland, and he used its books to write a history of England. | Nel 1752 Hume diventò bibliotecario della biblioteca degli avvocati di Edimburgo, una delle più grandi della Scozia, e ne usò i libri per scrivere una storia d'Inghilterra.
The work, published in six volumes between 1754 and 1762, covers almost eighteen centuries, from the invasion of Julius Caesar to the revolution of 1688. | L'opera, pubblicata in sei volumi tra il 1754 e il 1762, copre quasi diciotto secoli, dall'invasione di Giulio Cesare alla rivoluzione del 1688.
Curiously, he wrote it backward: he started with the Stuart kings of the seventeenth century, then moved to the Tudors, and only at the end wrote about the earliest times. | Curiosamente la scrisse all'indietro: cominciò dai re Stuart del Seicento, poi passò ai Tudor, e solo alla fine scrisse dei tempi più antichi.

The first volume caused a scandal. | Il primo volume suscitò uno scandalo.
At that time, British history was a political battlefield between the Whigs, who defended Parliament, and the Tories, who were more loyal to the monarchy. | A quell'epoca la storia britannica era un campo di battaglia politico tra i whig, che difendevano il Parlamento, e i tory, più fedeli alla monarchia.
Hume tried to be fair to both sides, and he even described with sympathy the execution of King Charles I in 1649. | Hume cercò di essere giusto con entrambe le parti, e descrisse perfino con partecipazione l'esecuzione del re Carlo I nel 1649.
As a result, he was attacked by everyone, and in his short autobiography he wrote that he had been punished for shedding a generous tear for the king. | Di conseguenza fu attaccato da tutti, e nella sua breve autobiografia scrisse di essere stato punito per aver versato una lacrima generosa per il re.

Slowly, however, the work found its readers and became a great success. | A poco a poco, però, l'opera trovò i suoi lettori ed ebbe un grande successo.
It made Hume rich and independent, and for almost a century it remained the standard history of England. | Rese Hume ricco e indipendente, e per quasi un secolo restò la storia d'Inghilterra di riferimento.
Its style was elegant and clear, and it was among the first histories to describe not only kings and battles, but also commerce, manners, science, and the arts. | Il suo stile era elegante e chiaro, ed era tra le prime storie a descrivere non solo re e battaglie, ma anche il commercio, i costumi, la scienza e le arti.

Hume also used history to show the dangers of religious fanaticism, which in his view had caused many of the civil wars of the past. | Hume usò la storia anche per mostrare i pericoli del fanatismo religioso, che secondo lui aveva causato molte delle guerre civili del passato.
Modern historians find many errors in the book, and they criticize its harsh judgments of the Middle Ages, which Hume saw as a long period of barbarism. | Gli storici moderni trovano molti errori nel libro, e ne criticano i giudizi severi sul Medioevo, che Hume vedeva come un lungo periodo di barbarie.
Yet the History marked the birth of a new kind of history, written by a philosopher who looked for causes, not only for heroes. | Eppure la Storia segnò la nascita di un nuovo tipo di storia, scritta da un filosofo che cercava le cause, non solo gli eroi.
`,
    glossary: `
The History of England=Storia d'Inghilterra; librarian=bibliotecario; Advocates' Library=biblioteca degli avvocati (di Edimburgo); Edinburgh=Edimburgo; one of the largest libraries=una delle biblioteche più grandi; in six volumes=in sei volumi; covers almost eighteen centuries=copre quasi diciotto secoli; the invasion of Julius Caesar=l'invasione di Giulio Cesare; Julius Caesar=Giulio Cesare; the revolution of 1688=la rivoluzione del 1688; curiously=curiosamente; wrote it backward=la scrisse all'indietro; the Stuart kings=i re Stuart; seventeenth century=Seicento; moved to=passò a; the Tudors=i Tudor; at the end=alla fine; the earliest times=i tempi più antichi
caused a scandal=suscitò uno scandalo; at that time=a quell'epoca; British history=la storia britannica; political battlefield=campo di battaglia politico; the Whigs=i whig (partito liberale); the Tories=i tory (partito conservatore); loyal to the monarchy=fedeli alla monarchia; to be fair to both sides=essere giusto con entrambe le parti; with sympathy=con partecipazione; the execution of King Charles I=l'esecuzione del re Carlo I; as a result=di conseguenza; short autobiography=breve autobiografia; punished for shedding=punito per aver versato; a generous tear=una lacrima generosa
found its readers=trovò i suoi lettori; a great success=un grande successo; rich and independent=ricco e indipendente; for almost a century=per quasi un secolo; the standard history=la storia di riferimento; elegant and clear=elegante e chiaro; among the first=tra le prime; kings and battles=re e battaglie; manners=costumi; the arts=le arti
religious fanaticism=fanatismo religioso; in his view=secondo lui; civil wars=guerre civili; modern historians=gli storici moderni; harsh judgments=giudizi severi; the Middle Ages=il Medioevo; a long period of barbarism=un lungo periodo di barbarie; marked the birth of=segnò la nascita di; a new kind of history=un nuovo tipo di storia; looked for causes=cercava le cause
`,
  },
  {
    slug: 'last-days',
    level: 'B2',
    title: 'The Death of a Skeptic',
    titleIt: 'La morte di uno scettico',
    body: `
In the spring of 1776, Hume knew that he was dying of a disease of the intestines, and he faced death with a calm that amazed his friends. | Nella primavera del 1776 Hume sapeva di stare morendo per una malattia dell'intestino, e affrontò la morte con una calma che stupì i suoi amici.
He wrote a short autobiography of only a few pages, called My Own Life, in which he described himself as a man of mild character, open and cheerful, and little inclined to hatred. | Scrisse una breve autobiografia di poche pagine, intitolata La mia vita, in cui si descriveva come un uomo di carattere mite, aperto e allegro, e poco incline all'odio.
He also told his friends that he was reading a book in which the dead make excuses to Charon, the boatman of the underworld, to delay their journey. | Raccontò anche agli amici che stava leggendo un libro in cui i morti cercano scuse con Caronte, il traghettatore degli inferi, per rimandare il viaggio.
Hume joked that he could find no good excuse, except perhaps that he wanted to see the fall of some of the superstitions of his time, to which Charon would reply that this would not happen for many hundreds of years. | Hume scherzava dicendo di non trovare nessuna buona scusa, tranne forse il desiderio di vedere la fine di qualche superstizione del suo tempo, al che Caronte avrebbe risposto che non sarebbe successo prima di molte centinaia di anni.

The young writer James Boswell visited him a few weeks before his death, hoping to see a famous unbeliever afraid of what would come next. | Il giovane scrittore James Boswell andò a trovarlo poche settimane prima della morte, sperando di vedere un famoso miscredente spaventato da ciò che lo aspettava.
Instead, Hume told him calmly that the idea of not existing after death worried him no more than the idea of not having existed before birth. | Invece Hume gli disse con calma che l'idea di non esistere dopo la morte non lo preoccupava più dell'idea di non essere esistito prima della nascita.
Boswell left the house deeply disturbed. | Boswell lasciò la casa profondamente turbato.
Hume died in Edinburgh on August 25, 1776, and Adam Smith wrote that he had always considered him as near to the idea of a perfectly wise and virtuous man as human nature allows. | Hume morì a Edimburgo il 25 agosto 1776, e Adam Smith scrisse di averlo sempre considerato vicino all'idea di un uomo perfettamente saggio e virtuoso quanto lo permette la natura umana.

His influence on later thinkers was enormous. | La sua influenza sui pensatori successivi fu enorme.
His essays on money and trade helped to shape the economic ideas of Adam Smith, and his questions about cause and knowledge woke Kant and inspired, much later, the scientists and philosophers of the twentieth century, including Albert Einstein. | I suoi saggi sul denaro e sul commercio contribuirono a formare le idee economiche di Adam Smith, e le sue domande sulla causa e sulla conoscenza risvegliarono Kant e ispirarono, molto più tardi, gli scienziati e i filosofi del Novecento, tra cui Albert Einstein.

His reputation, however, also has a dark side. | La sua reputazione, però, ha anche un lato oscuro.
In a footnote to one of his essays, Hume wrote that he suspected Africans to be naturally inferior to Europeans, a claim that other writers of his time already criticized. | In una nota a uno dei suoi saggi Hume scrisse di sospettare che gli africani fossero per natura inferiori agli europei, un'affermazione che già altri scrittori del suo tempo criticarono.
In 2020, the University of Edinburgh removed his name from one of its buildings, which had been called the David Hume Tower. | Nel 2020 l'Università di Edimburgo ha tolto il suo nome da uno dei suoi edifici, che si chiamava David Hume Tower.
The decision caused a long debate, but nobody denies that Hume remains one of the greatest philosophers who ever wrote in English. | La decisione ha suscitato un lungo dibattito, ma nessuno nega che Hume resti uno dei più grandi filosofi che abbiano mai scritto in inglese.
`,
    glossary: `
the spring of 1776=la primavera del 1776; was dying of=stava morendo per; a disease of the intestines=una malattia dell'intestino; faced death=affrontò la morte; with a calm=con una calma; short autobiography=breve autobiografia; of only a few pages=di poche pagine; My Own Life=La mia vita (autobiografia di Hume, 1776); a man of mild character=un uomo di carattere mite; open and cheerful=aperto e allegro; little inclined to hatred=poco incline all'odio; make excuses to=cercano scuse con; Charon=Caronte (traghettatore dei morti); the boatman of the underworld=il traghettatore degli inferi; to delay their journey=per rimandare il viaggio; no good excuse=nessuna buona scusa; except perhaps=tranne forse; the fall of some of the superstitions=la fine di qualche superstizione; would not happen=non sarebbe successo; for many hundreds of years=prima di molte centinaia di anni
the young writer=il giovane scrittore; James Boswell=James Boswell (scrittore scozzese); visited him=andò a trovarlo; a few weeks before=poche settimane prima; a famous unbeliever=un famoso miscredente; afraid of what would come next=spaventato da ciò che lo aspettava; not existing after death=non esistere dopo la morte; worried him no more than=non lo preoccupava più di; before birth=prima della nascita; deeply disturbed=profondamente turbato; on August 25, 1776=il 25 agosto 1776; as near to=vicino a; a perfectly wise and virtuous man=un uomo perfettamente saggio e virtuoso; as human nature allows=quanto lo permette la natura umana
later thinkers=i pensatori successivi; money and trade=il denaro e il commercio; helped to shape=contribuirono a formare; economic ideas=idee economiche; cause and knowledge=la causa e la conoscenza; woke Kant=risvegliarono Kant; Kant=Kant (filosofo tedesco); much later=molto più tardi; the twentieth century=il Novecento; including Albert Einstein=tra cui Albert Einstein; Albert Einstein=Albert Einstein (fisico)
a dark side=un lato oscuro; a footnote=una nota; one of his essays=uno dei suoi saggi; suspected Africans to be=sospettava che gli africani fossero; naturally inferior to Europeans=per natura inferiori agli europei; a claim=un'affermazione; the University of Edinburgh=l'Università di Edimburgo; removed his name from=ha tolto il suo nome da; one of its buildings=uno dei suoi edifici; David Hume Tower=David Hume Tower (torre David Hume); a long debate=un lungo dibattito; nobody denies=nessuno nega; who ever wrote=che abbiano mai scritto
`,
  },
]);
