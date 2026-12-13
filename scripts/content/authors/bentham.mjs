// Jeremy Bentham: vita, pensiero e spiegazione delle opere principali, tutti testi scritti da noi (livello B2),
// con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Jeremy=Jeremy (nome); Bentham=Bentham (cognome); Bentham's=di Bentham
Blackstone=Blackstone (giurista inglese); circumgyrations=circumgirazioni (giri, scherzoso); eighty-four=ottantaquattro; Foucault=Foucault (filosofo francese); James=James (nome); John=John (nome); Michel=Michel (nome); Mill=Mill (cognome); Oxford=Oxford (università); Panopticon=Panopticon (che vede tutto); post-prandial=dopo pranzo; Samuel=Samuel (nome); Stuart=Stuart (secondo nome); Westminster=Westminster (quartiere di Londra); William=William (nome)
`;

export default {
  author: {
    slug: 'bentham',
    name: 'Jeremy Bentham',
    born: 1748,
    died: 1832,
    country: 'Inghilterra',
    summary: "Fondatore dell'utilitarismo: giudicava leggi e azioni da quanta felicità producono, e propose riforme radicali del diritto e delle prigioni.",
    voice: 'en-GB-Wavenet-D',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Jeremy Bentham',
      titleIt: 'La vita di Jeremy Bentham',
      body: `
Jeremy Bentham was born in London on February 15, 1748, the son of a wealthy lawyer who expected him to become Lord Chancellor. | Jeremy Bentham nacque a Londra il 15 febbraio 1748, figlio di un avvocato benestante che si aspettava che diventasse Lord Cancelliere.
He was a child prodigy: he was reading serious history books as a small child, started Latin at the age of three, and was sent to Oxford when he was only twelve. | Era un bambino prodigio: leggeva libri seri di storia quando era piccolissimo, cominciò il latino a tre anni e fu mandato a Oxford quando ne aveva solo dodici.
There he heard the lectures of William Blackstone, the most famous English lawyer of the time, and he was shocked by how confused and complacent they were. | Lì ascoltò le lezioni di William Blackstone, il più famoso giurista inglese dell'epoca, e rimase colpito da quanto fossero confuse e compiaciute.

Although he qualified as a lawyer, Bentham never really practiced. | Anche se diventò avvocato, Bentham non esercitò mai davvero.
Instead, he decided to spend his life reforming the law itself, which he considered irrational, slow, and designed to benefit lawyers rather than citizens. | Decise invece di passare la vita a riformare il diritto stesso, che considerava irrazionale, lento e pensato per favorire gli avvocati più che i cittadini.
In 1776 he published A Fragment on Government, an attack on Blackstone, and in 1789 his most important book, An Introduction to the Principles of Morals and Legislation. | Nel 1776 pubblicò Un frammento sul governo, un attacco a Blackstone, e nel 1789 il suo libro più importante, Introduzione ai principi della morale e della legislazione.

His father's money allowed him to live as an independent scholar in a house in Westminster, where he wrote almost every day for over fifty years. | Il denaro del padre gli permise di vivere come studioso indipendente in una casa a Westminster, dove scrisse quasi ogni giorno per più di cinquant'anni.
He left tens of thousands of pages of manuscripts, many of which are still being edited today. | Lasciò decine di migliaia di pagine manoscritte, molte delle quali vengono pubblicate ancora oggi.
He gathered around him a group of followers known as the Philosophical Radicals, including the economist James Mill and his son, John Stuart Mill. | Raccolse intorno a sé un gruppo di seguaci noti come radicali filosofici, tra cui l'economista James Mill e suo figlio, John Stuart Mill.
His ideas were famous abroad, and in 1792 revolutionary France made him an honorary citizen. | Le sue idee erano famose all'estero, e nel 1792 la Francia rivoluzionaria lo nominò cittadino onorario.

Bentham never married, and his friends described him as cheerful, eccentric, and very fond of animals, music, and long walks, which he called his "post-prandial circumgyrations." | Bentham non si sposò mai, e gli amici lo descrivevano come allegro, eccentrico e molto affezionato agli animali, alla musica e alle lunghe passeggiate, che chiamava le sue «circumgirazioni dopo pranzo».
He died in London on June 6, 1832, at the age of eighty-four, just one day before the Great Reform Act became law, a reform that began the democratic reforms he had long demanded. | Morì a Londra il 6 giugno 1832, a ottantaquattro anni, il giorno prima che diventasse legge la grande riforma, una riforma che avviò le riforme democratiche che lui chiedeva da tempo.
`,
      glossary: `
the life of Jeremy Bentham=la vita di Jeremy Bentham; was born in London=nacque a Londra; on February 15, 1748=il 15 febbraio 1748; a wealthy lawyer=un avvocato benestante; to become Lord Chancellor=che diventasse Lord Cancelliere (capo della giustizia); a child prodigy=un bambino prodigio; serious history books=libri seri di storia; as a small child=quando era piccolissimo; at the age of three=a tre anni; was sent to Oxford=fu mandato a Oxford; only twelve=solo dodici anni; William Blackstone=William Blackstone (giurista inglese); of the time=dell'epoca; confused and complacent=confuse e compiaciute
qualified as a lawyer=diventò avvocato; never really practiced=non esercitò mai davvero; the law itself=il diritto stesso; designed to benefit lawyers=pensato per favorire gli avvocati; rather than=più che; A Fragment on Government=Un frammento sul governo (1776); An Introduction to the Principles of Morals and Legislation=Introduzione ai principi della morale e della legislazione (1789)
his father's money=il denaro del padre; independent scholar=studioso indipendente; for over fifty years=per più di cinquant'anni; tens of thousands of pages=decine di migliaia di pagine; are still being edited today=vengono pubblicate ancora oggi; gathered around him=raccolse intorno a sé; a group of followers=un gruppo di seguaci; the Philosophical Radicals=i radicali filosofici; James Mill=James Mill (economista scozzese); John Stuart Mill=John Stuart Mill (filosofo inglese); were famous abroad=erano famose all'estero; revolutionary France=la Francia rivoluzionaria; an honorary citizen=un cittadino onorario
never married=non si sposò mai; very fond of=molto affezionato a; long walks=lunghe passeggiate; post-prandial circumgyrations=circumgirazioni dopo pranzo (scherzo: passeggiate digestive); on June 6, 1832=il 6 giugno 1832; at the age of eighty-four=a ottantaquattro anni; just one day before=il giorno prima che; the Great Reform Act=la grande legge di riforma (1832); became law=entrò in vigore; democratic reforms=riforme democratiche; he had long demanded=che chiedeva da tempo
`,
    },
    {
      slug: 'utility',
      level: 'B2',
      work: true,
      title: 'The Principle of Utility',
      titleIt: "Il principio d'utilità",
      body: `
An Introduction to the Principles of Morals and Legislation, printed in 1780 and published in 1789, is the founding text of utilitarianism. | Introduzione ai principi della morale e della legislazione, stampato nel 1780 e pubblicato nel 1789, è il testo fondatore dell'utilitarismo.
It opens with a famous statement: nature has placed mankind under the governance of two sovereign masters, pain and pleasure. | Si apre con un'affermazione famosa: la natura ha posto il genere umano sotto il governo di due padroni sovrani, il dolore e il piacere.
They alone, Bentham says, tell us what we ought to do and determine what we shall do. | Solo loro, dice Bentham, ci indicano che cosa dovremmo fare e determinano che cosa faremo.
In other words, pleasure and pain explain both how people actually behave and how they should behave. | In altre parole, il piacere e il dolore spiegano sia come le persone si comportano davvero sia come dovrebbero comportarsi.

From this starting point comes the principle of utility. | Da questo punto di partenza nasce il principio d'utilità.
An action is right if it tends to increase the happiness of the people affected by it, and wrong if it tends to diminish it. | Un'azione è giusta se tende ad aumentare la felicità delle persone che ne sono toccate, e sbagliata se tende a diminuirla.
By happiness, Bentham simply means pleasure and the absence of pain. | Per felicità Bentham intende semplicemente il piacere e l'assenza di dolore.
In an earlier book he had summed up the same idea in a formula that became famous: the greatest happiness of the greatest number is the measure of right and wrong. | In un libro precedente aveva riassunto la stessa idea in una formula diventata famosa: la massima felicità per il maggior numero di persone è la misura del giusto e dello sbagliato.

The principle applies to individuals, but Bentham was mainly interested in governments. | Il principio vale per gli individui, ma a Bentham interessavano soprattutto i governi.
A law is good only if it increases the total happiness of the community, which is nothing more than the sum of the happiness of its members. | Una legge è buona solo se aumenta la felicità totale della comunità, che non è altro che la somma della felicità dei suoi membri.
This was a revolutionary test, because many laws of his time were justified by tradition, religion, or the interests of the powerful. | Era un criterio rivoluzionario, perché molte leggi del suo tempo erano giustificate dalla tradizione, dalla religione o dagli interessi dei potenti.
Bentham rejected all these justifications: if a law causes more suffering than it prevents, it should be changed, however old or respected it may be. | Bentham respingeva tutte queste giustificazioni: se una legge causa più sofferenza di quanta ne eviti, va cambiata, per quanto antica o rispettata sia.

He also rejected moral theories based on feelings, such as the idea that we should follow our conscience or a mysterious moral sense. | Respingeva anche le teorie morali basate sui sentimenti, come l'idea che si debba seguire la coscienza o un misterioso senso morale.
For him, these were only ways of presenting personal preferences as if they were universal truths. | Per lui erano solo modi di presentare preferenze personali come se fossero verità universali.
`,
      glossary: `
the principle of utility=il principio d'utilità; An Introduction to the Principles of Morals and Legislation=Introduzione ai principi della morale e della legislazione (1789); printed in 1780=stampato nel 1780; the founding text=il testo fondatore; opens with a famous statement=si apre con un'affermazione famosa; has placed mankind=ha posto il genere umano; under the governance of=sotto il governo di; two sovereign masters=due padroni sovrani; pain and pleasure=il dolore e il piacere; they alone=solo loro; what we ought to do=che cosa dovremmo fare; what we shall do=che cosa faremo; in other words=in altre parole; how people actually behave=come le persone si comportano davvero; how they should behave=come dovrebbero comportarsi
from this starting point=da questo punto di partenza; tends to increase=tende ad aumentare; the people affected by it=le persone che ne sono toccate; tends to diminish it=tende a diminuirla; simply means=intende semplicemente; the absence of pain=l'assenza di dolore; in an earlier book=in un libro precedente; had summed up=aveva riassunto; the greatest happiness of the greatest number=la massima felicità per il maggior numero; the measure of right and wrong=la misura del giusto e dello sbagliato
applies to individuals=vale per gli individui; the total happiness=la felicità totale; nothing more than=non altro che; the sum of=la somma di; a revolutionary test=un criterio rivoluzionario; were justified by tradition=erano giustificate dalla tradizione; the interests of the powerful=gli interessi dei potenti; rejected all these justifications=respingeva tutte queste giustificazioni; more suffering than it prevents=più sofferenza di quanta ne eviti; however old or respected it may be=per quanto antica o rispettata sia
moral theories=teorie morali; based on feelings=basate sui sentimenti; follow our conscience=seguire la coscienza; a mysterious moral sense=un misterioso senso morale; ways of presenting=modi di presentare; personal preferences=preferenze personali; as if they were=come se fossero; universal truths=verità universali
`,
    },
    {
      slug: 'calculus',
      level: 'B2',
      work: true,
      title: 'Measuring Happiness: The Felicific Calculus',
      titleIt: 'Misurare la felicità: il calcolo felicifico',
      body: `
If the right action is the one that produces the most happiness, we need a way to measure pleasure and pain. | Se l'azione giusta è quella che produce più felicità, ci serve un modo per misurare il piacere e il dolore.
In the Introduction, Bentham proposed a method that later writers called the felicific calculus, from the Latin word for happiness. | Nell'Introduzione Bentham propose un metodo che gli studiosi chiamarono poi calcolo felicifico, dalla parola latina per felicità.

According to Bentham, every pleasure or pain can be evaluated according to seven dimensions. | Secondo Bentham ogni piacere o dolore si può valutare secondo sette dimensioni.
We should consider its intensity, how strong it is, and its duration, how long it lasts. | Dobbiamo considerare la sua intensità, cioè quanto è forte, e la sua durata, cioè quanto dura.
We should also ask how certain it is, and how near or far away it is in time. | Dobbiamo anche chiederci quanto è sicuro e quanto è vicino o lontano nel tempo.
Its fecundity is the chance that it will be followed by more pleasures of the same kind, and its purity is the chance that it will not be followed by pains. | La sua fecondità è la probabilità che sia seguito da altri piaceri dello stesso tipo, e la sua purezza è la probabilità che non sia seguito da dolori.
Finally, its extent is the number of people it affects. | Infine la sua estensione è il numero di persone che tocca.
A legislator should add up all the pleasures and pains that a law will cause, for everyone involved, and choose the option with the best balance. | Un legislatore dovrebbe sommare tutti i piaceri e i dolori che una legge causerà, per tutte le persone coinvolte, e scegliere l'opzione con il bilancio migliore.

Bentham knew that exact numbers were impossible, but he thought that this way of thinking would make decisions more rational and honest. | Bentham sapeva che i numeri esatti erano impossibili, ma pensava che questo modo di ragionare avrebbe reso le decisioni più razionali e oneste.
He also believed that all pleasures are of the same kind, so that only their quantity matters. | Credeva anche che tutti i piaceri siano dello stesso tipo, quindi conta solo la loro quantità.
In a famous provocation, he wrote that, if the quantity of pleasure is the same, a simple children's game called pushpin is as good as poetry. | In una famosa provocazione scrisse che, a parità di piacere, un semplice gioco per bambini chiamato pushpin vale quanto la poesia.
John Stuart Mill later disagreed, arguing that some pleasures, such as those of the mind, are higher than others. | John Stuart Mill più tardi non fu d'accordo, sostenendo che alcuni piaceri, come quelli della mente, sono superiori ad altri.

The calculus had a radical consequence. | Il calcolo aveva una conseguenza radicale.
If what matters is pleasure and pain, then every being that can suffer must be counted, including animals. | Se ciò che conta è il piacere e il dolore, allora va contato ogni essere che può soffrire, compresi gli animali.
In a note that is now very famous, Bentham wrote that the question is not whether animals can reason or talk, but whether they can suffer. | In una nota oggi molto famosa Bentham scrisse che la domanda non è se gli animali possano ragionare o parlare, ma se possano soffrire.
`,
      glossary: `
chance=probabilità; note=nota
measuring happiness=misurare la felicità; the felicific calculus=il calcolo felicifico; the right action=l'azione giusta; the most happiness=più felicità; a way to measure=un modo per misurare; the Introduction=l'Introduzione (ai principi della morale e della legislazione); from the Latin word for happiness=dalla parola latina per felicità (felicitas)
can be evaluated=si può valutare; seven dimensions=sette dimensioni; how strong it is=quanto è forte; how long it lasts=quanto dura; how certain it is=quanto è sicuro; near or far away=vicino o lontano; in time=nel tempo; will be followed by=sia seguito da; of the same kind=dello stesso tipo; the number of people it affects=il numero di persone che tocca; add up=sommare; everyone involved=tutte le persone coinvolte; the best balance=il bilancio migliore
exact numbers=numeri esatti; this way of thinking=questo modo di ragionare; more rational and honest=più razionali e oneste; only their quantity matters=conta solo la loro quantità; a famous provocation=una famosa provocazione; the quantity of pleasure=la quantità di piacere; a simple children's game=un semplice gioco per bambini; pushpin=pushpin (gioco infantile con gli spilli); is as good as poetry=vale quanto la poesia; John Stuart Mill=John Stuart Mill (filosofo inglese); those of the mind=quelli della mente; higher than others=superiori ad altri
a radical consequence=una conseguenza radicale; what matters=ciò che conta; every being that can suffer=ogni essere che può soffrire; must be counted=va contato; including animals=compresi gli animali; a note that is now very famous=una nota oggi molto famosa; can reason or talk=possano ragionare o parlare; whether they can suffer=se possano soffrire
`,
    },
    {
      slug: 'panopticon',
      level: 'B2',
      work: true,
      title: 'The Panopticon',
      titleIt: 'Il Panopticon',
      body: `
The Panopticon is Bentham's most famous invention, a design for a prison that he described in a series of letters published in 1791. | Il Panopticon è l'invenzione più famosa di Bentham, il progetto di una prigione che descrisse in una serie di lettere pubblicate nel 1791.
The idea came from his brother Samuel, an engineer who had used a similar plan to supervise workers in a factory in Russia. | L'idea veniva dal fratello Samuel, un ingegnere che aveva usato un progetto simile per sorvegliare gli operai in una fabbrica in Russia.
The name comes from Greek and means "seeing everything." | Il nome viene dal greco e significa «che vede tutto».

The building is circular. | L'edificio è circolare.
The prisoners' cells are arranged in a ring around the outside, each one open toward the center and lit from behind by a window, so that the person inside is always visible. | Le celle dei prigionieri sono disposte ad anello lungo il perimetro, ognuna aperta verso il centro e illuminata da dietro da una finestra, in modo che la persona all'interno sia sempre visibile.
In the middle stands a tower for the inspector, with blinds that prevent the prisoners from seeing inside it. | In mezzo si trova una torre per l'ispettore, con delle persiane che impediscono ai prigionieri di vederne l'interno.
As a result, the prisoners can never know whether they are being watched at any particular moment, so they must behave as if they were watched all the time. | Di conseguenza i prigionieri non possono mai sapere se in un certo momento qualcuno li sta osservando, quindi devono comportarsi come se fossero osservati sempre.
Bentham described it as a new way of obtaining power of mind over mind. | Bentham lo descrisse come un modo nuovo di ottenere il potere di una mente su un'altra mente.

He was convinced that his design would make prisons more efficient and more humane. | Era convinto che il suo progetto avrebbe reso le prigioni più efficienti e più umane.
A few guards could control many prisoners without chains or violence, and the prisoners would work, learn a trade, and be reformed by good habits. | Poche guardie potrebbero controllare molti prigionieri senza catene né violenza, e i prigionieri lavorerebbero, imparerebbero un mestiere e sarebbero rieducati dalle buone abitudini.
The inspector himself would also be watched, because the building would be open to visitors, so that the public could check that nobody was mistreated. | Anche l'ispettore sarebbe stato sorvegliato, perché l'edificio sarebbe stato aperto ai visitatori, così che il pubblico potesse controllare che nessuno venisse maltrattato.
He believed the same principle could be applied to schools, hospitals, factories, and workhouses for the poor. | Pensava che lo stesso principio si potesse applicare a scuole, ospedali, fabbriche e case di lavoro per i poveri.

Bentham spent more than twenty years and much of his own money trying to persuade the government to build a panopticon in London, but the project was finally abandoned. | Bentham passò più di vent'anni e spese gran parte del suo denaro cercando di convincere il governo a costruire un panopticon a Londra, ma il progetto alla fine fu abbandonato.
In 1975 the French philosopher Michel Foucault made the Panopticon famous again, as a symbol of modern societies in which people are constantly observed and learn to control themselves. | Nel 1975 il filosofo francese Michel Foucault rese di nuovo famoso il Panopticon, come simbolo delle società moderne in cui le persone sono osservate di continuo e imparano a controllarsi da sole.
Today it is often mentioned in discussions about surveillance cameras and the collection of personal data online. | Oggi viene citato spesso nelle discussioni sulle telecamere di sorveglianza e sulla raccolta dei dati personali online.
`,
      glossary: `
the Panopticon=il Panopticon (progetto di carcere, 1791); Bentham's most famous invention=l'invenzione più famosa di Bentham; a design for a prison=il progetto di una prigione; a series of letters=una serie di lettere; came from his brother Samuel=veniva dal fratello Samuel; to supervise workers=per sorvegliare gli operai; comes from Greek=viene dal greco; seeing everything=che vede tutto
the prisoners' cells=le celle dei prigionieri; are arranged in a ring=sono disposte ad anello; around the outside=lungo il perimetro; open toward the center=aperta verso il centro; lit from behind=illuminata da dietro; is always visible=è sempre visibile; in the middle stands a tower=in mezzo si trova una torre; with blinds=con delle persiane; prevent the prisoners from seeing=impediscono ai prigionieri di vedere; as a result=di conseguenza; are being watched=li stanno osservando; at any particular moment=in un certo momento; as if they were watched all the time=come se fossero osservati sempre; power of mind over mind=il potere di una mente su un'altra mente
more efficient and more humane=più efficienti e più umane; a few guards=poche guardie; without chains or violence=senza catene né violenza; learn a trade=imparare un mestiere; be reformed by good habits=essere rieducati dalle buone abitudini; the inspector himself=anche l'ispettore; open to visitors=aperto ai visitatori; was mistreated=venisse maltrattato; workhouses for the poor=case di lavoro per i poveri
more than twenty years=più di vent'anni; much of his own money=gran parte del suo denaro; trying to persuade=cercando di convincere; was finally abandoned=alla fine fu abbandonato; Michel Foucault=Michel Foucault (filosofo francese); made the Panopticon famous again=rese di nuovo famoso il Panopticon; modern societies=società moderne; constantly observed=osservate di continuo; control themselves=controllarsi da sole; is often mentioned=viene citato spesso; surveillance cameras=telecamere di sorveglianza; personal data online=dati personali online
`,
    },
    {
      slug: 'reformer',
      level: 'B2',
      title: 'Bentham the Reformer',
      titleIt: 'Bentham riformatore',
      body: `
For Bentham, philosophy was not an academic game but a tool for changing society. | Per Bentham la filosofia non era un gioco accademico ma uno strumento per cambiare la società.
He applied the principle of utility to almost every area of public life, and many of his proposals, which seemed extreme at the time, are now normal in democratic countries. | Applicò il principio d'utilità a quasi ogni ambito della vita pubblica, e molte sue proposte, che all'epoca sembravano estreme, oggi sono normali nei paesi democratici.

He wanted the law to be written in clear codes that ordinary citizens could read, and he invented the word "codification" to describe this project. | Voleva che il diritto fosse scritto in codici chiari che i cittadini comuni potessero leggere, e inventò la parola «codificazione» per descrivere questo progetto.
He also coined other words that we still use, such as "international" and "maximize." | Coniò anche altre parole che usiamo ancora, come «internazionale» e «massimizzare».
In politics he supported the vote for a much larger part of the population, a secret ballot, and annual elections, so that rulers would always have to answer to the people. | In politica sostenne il voto per una parte molto più ampia della popolazione, il voto segreto ed elezioni annuali, perché chi governa dovesse sempre rendere conto al popolo.
He defended freedom of the press, equal rights for women, the separation of church and state, and the abolition of slavery. | Difese la libertà di stampa, la parità dei diritti per le donne, la separazione tra Chiesa e Stato e l'abolizione della schiavitù.
In an essay that he did not dare to publish, he even argued that sexual relations between consenting adults of the same sex should not be punished, an extraordinary position in the eighteenth century. | In un saggio che non osò pubblicare sostenne perfino che le relazioni sessuali tra adulti consenzienti dello stesso sesso non dovessero essere punite, una posizione straordinaria nel Settecento.

At the same time, Bentham was a fierce critic of the idea of natural rights. | Allo stesso tempo Bentham era un critico feroce dell'idea di diritti naturali.
When the French revolutionaries published their Declaration of the Rights of Man, he called natural rights simple nonsense, and natural and imprescriptible rights "nonsense upon stilts." | Quando i rivoluzionari francesi pubblicarono la Dichiarazione dei diritti dell'uomo, definì i diritti naturali una semplice assurdità, e i diritti naturali e imprescrittibili «un'assurdità sui trampoli».
For him, rights do not exist before the law; they are created by laws, and they are justified only if they increase happiness. | Per lui i diritti non esistono prima della legge; sono creati dalle leggi, e sono giustificati solo se aumentano la felicità.

His influence was enormous, through John Stuart Mill, through the reform of British law in the nineteenth century, and through modern economics, which still measures welfare in terms of utility. | La sua influenza fu enorme, attraverso John Stuart Mill, attraverso la riforma del diritto britannico nell'Ottocento e attraverso l'economia moderna, che misura ancora il benessere in termini di utilità.
Even his death was useful: following his instructions, his body was dissected for medical students, and his skeleton, dressed in his own clothes and topped with a wax head, is still on display at University College London. | Perfino la sua morte fu utile: seguendo le sue istruzioni, il suo corpo fu sezionato per gli studenti di medicina, e il suo scheletro, vestito con i suoi abiti e con una testa di cera, è ancora esposto all'University College di Londra.
`,
      glossary: `
Bentham the reformer=Bentham riformatore; an academic game=un gioco accademico; a tool for changing society=uno strumento per cambiare la società; the principle of utility=il principio d'utilità; almost every area of public life=quasi ogni ambito della vita pubblica; seemed extreme at the time=all'epoca sembravano estreme; democratic countries=paesi democratici
clear codes=codici chiari; ordinary citizens=cittadini comuni; invented the word=inventò la parola; codification=codificazione; coined other words=coniò altre parole; maximize=massimizzare; a much larger part of the population=una parte molto più ampia della popolazione; equal rights for women=la parità dei diritti per le donne; a secret ballot=il voto segreto; annual elections=elezioni annuali; answer to the people=rendere conto al popolo; freedom of the press=libertà di stampa; the separation of church and state=la separazione tra Chiesa e Stato; the abolition of slavery=l'abolizione della schiavitù; did not dare to publish=non osò pubblicare; sexual relations=relazioni sessuali; consenting adults=adulti consenzienti; of the same sex=dello stesso sesso; should not be punished=non dovessero essere punite; an extraordinary position=una posizione straordinaria; in the eighteenth century=nel Settecento
at the same time=allo stesso tempo; a fierce critic=un critico feroce; natural rights=diritti naturali; the French revolutionaries=i rivoluzionari francesi; Declaration of the Rights of Man=Dichiarazione dei diritti dell'uomo (1789); simple nonsense=una semplice assurdità; imprescriptible rights=diritti imprescrittibili; nonsense upon stilts=un'assurdità sui trampoli; do not exist before the law=non esistono prima della legge; are created by laws=sono creati dalle leggi
through the reform of British law=attraverso la riforma del diritto britannico; in the nineteenth century=nell'Ottocento; modern economics=l'economia moderna; measures welfare=misura il benessere; in terms of utility=in termini di utilità; following his instructions=seguendo le sue istruzioni; was dissected=fu sezionato; medical students=studenti di medicina; his skeleton=il suo scheletro; dressed in his own clothes=vestito con i suoi abiti; topped with a wax head=con una testa di cera; is still on display=è ancora esposto; University College London=University College di Londra
`,
    },
  ]),
};
