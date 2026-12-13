// John Locke, approfondimento (2026-12-13): spiegazione delle quattro opere principali e un testo
// sull'eredità e le contraddizioni. Testi scritti da noi (B2); il glossario si calcola con glossary.mjs.
import { withGlossaries } from '../glossary.mjs';

const WORDS = `
Locke=Locke (cognome); Locke's=di Locke; John=John (nome)
adam=Adamo; africans=africani; amendment=emendamento; anyone's=di nessuno, di chiunque; apart=a pezzi (take apart: smontare); astell=Astell (cognome); atom=atomo; author's=dell'autore; boyle=Boyle (scienziato); carolina=Carolina (colonia inglese in America); charles=Carlo; clarke=Clarke (cognome); concerning=su, riguardo a; constitution=costituzione; constitutions=costituzioni; cool=raffreddi; dice=dadi; edward=Edward (nome); enters=entra; field=campo; filmer=Filmer (cognome); glorious=glorioso; ii=II (secondo); isaac=Isaac (nome); jean-jacques=Jean-Jacques (nome); jefferson=Jefferson (cognome); limborch=Limborch (cognome); mary=Mary (nome); netherlands=Paesi Bassi; newton=Newton (cognome); notes=appunti; philipp=Philipp (nome); robert=Robert (nome); rousseau=Rousseau (cognome); royal=reale; shaftesbury's=di Shaftesbury; spin=filare; thomas=Thomas (nome); van=van (van Limborch); wollstonecraft=Wollstonecraft (cognome); wear=portare (vestiti); settle=risolvere; size=grandezza; strongly=con forza; possession=possesso; possessions=beni; owns=possiede; join=unire; picks=raccoglie; plows=ara; apples=mele; hot=caldo; teach=insegnare
`;

export default withGlossaries(WORDS, [
  {
    slug: 'essay',
    level: 'B2',
    work: true,
    title: 'An Essay Concerning Human Understanding',
    titleIt: "Il Saggio sull'intelletto umano",
    body: `
An Essay Concerning Human Understanding, published at the end of 1689, is one of the founding books of modern philosophy. | Il Saggio sull'intelletto umano, pubblicato alla fine del 1689, è uno dei libri fondatori della filosofia moderna.
In the preface, Locke modestly describes himself as an under-laborer, a simple worker who clears away the rubbish that lies in the way to knowledge, while great scientists such as Isaac Newton and Robert Boyle build the new science. | Nella prefazione Locke si descrive con modestia come un manovale, un semplice operaio che sgombra le macerie che ostacolano la strada verso la conoscenza, mentre grandi scienziati come Isaac Newton e Robert Boyle costruiscono la nuova scienza.
His aim is to discover how far the human mind can go, so that we stop wasting our time on questions it can never answer. | Il suo scopo è scoprire fin dove possa arrivare la mente umana, così da smettere di sprecare tempo con domande a cui non potrà mai rispondere.

The first of the four books attacks the theory of innate ideas. | Il primo dei quattro libri attacca la teoria delle idee innate.
If some principles were written in our minds from birth, Locke argues, every human being would know them, including small children and people without any education. | Se alcuni principi fossero scritti nella nostra mente dalla nascita, sostiene Locke, ogni essere umano li conoscerebbe, compresi i bambini piccoli e le persone senza alcuna istruzione.
But children know nothing of logic, and moral rules change greatly from one people to another. | Ma i bambini non sanno niente di logica, e le regole morali cambiano moltissimo da un popolo all'altro.

The second book explains where our ideas really come from. | Il secondo libro spiega da dove vengono davvero le nostre idee.
Simple ideas, such as white, cold, or sweet, come from the senses, while others, such as thinking, doubting, or wanting, come from reflection on our own minds. | Le idee semplici, come bianco, freddo o dolce, vengono dai sensi, mentre altre, come pensare, dubitare o volere, vengono dalla riflessione sulla nostra mente.
The mind then combines simple ideas into complex ones, such as a horse, an army, or gratitude. | Poi la mente combina le idee semplici in idee complesse, come un cavallo, un esercito o la gratitudine.
Just as we cannot create a single new atom, but only join and divide the matter that already exists, the mind cannot invent a simple idea that it has never received. | Come non possiamo creare un solo atomo nuovo, ma solo unire e dividere la materia che esiste già, così la mente non può inventare un'idea semplice che non ha mai ricevuto.

In the same book, Locke distinguishes two kinds of qualities. | Nello stesso libro Locke distingue due tipi di qualità.
Primary qualities, such as size, shape, number, and motion, really belong to objects, while secondary qualities, such as colors, sounds, and tastes, exist only as sensations in us. | Le qualità primarie, come la grandezza, la forma, il numero e il movimento, appartengono davvero agli oggetti, mentre le qualità secondarie, come i colori, i suoni e i sapori, esistono solo come sensazioni in noi.
He proposes a simple experiment: if you warm one hand and cool the other, and then put both into the same bowl of water, the water will feel cold to one hand and hot to the other. | Propone un semplice esperimento: se scaldi una mano e raffreddi l'altra, e poi le metti tutte e due nella stessa bacinella d'acqua, l'acqua sembrerà fredda a una mano e calda all'altra.

In the second edition, Locke added a chapter on personal identity that is still discussed today. | Nella seconda edizione Locke aggiunse un capitolo sull'identità personale che si discute ancora oggi.
What makes me the same person as the child I once was is not my body, which constantly changes, but my consciousness and my memory. | Ciò che fa di me la stessa persona del bambino che ero un tempo non è il corpo, che cambia di continuo, ma la coscienza e la memoria.
He imagines that the soul of a prince, with all his memories, enters the body of a poor shoemaker: everyone would see a shoemaker, but the person would be the prince. | Immagina che l'anima di un principe, con tutti i suoi ricordi, entri nel corpo di un povero calzolaio: tutti vedrebbero un calzolaio, ma la persona sarebbe il principe.

The last two books study language and the limits of knowledge. | Gli ultimi due libri studiano il linguaggio e i limiti della conoscenza.
Many arguments, Locke observes, are only about words that people use with different meanings. | Molte discussioni, osserva Locke, riguardano solo parole che le persone usano con significati diversi.
Certain knowledge is rare, and in most of our lives we must be guided by probability, but this light is bright enough for all our practical purposes. | La conoscenza certa è rara, e nella maggior parte della vita dobbiamo farci guidare dalla probabilità, ma questa luce è abbastanza forte per tutti i nostri scopi pratici.
`,
    glossary: `
An Essay Concerning Human Understanding=Saggio sull'intelletto umano; at the end of=alla fine del; founding books=libri fondatori; under-laborer=manovale, operaio (che prepara il terreno); clears away=sgombra; lies in the way to=ostacola la strada verso; Isaac Newton=Isaac Newton (scienziato inglese); Robert Boyle=Robert Boyle (scienziato anglo-irlandese); how far=fin dove; wasting our time=sprecare tempo
innate ideas=idee innate; from birth=dalla nascita; including=compresi; without any education=senza alcuna istruzione; know nothing of=non sanno niente di; from one people to another=da un popolo all'altro
come from=vengono da; such as=come; reflection on=riflessione su; combines simple ideas into complex ones=combina le idee semplici in idee complesse; just as=come, proprio come; a single new atom=un solo atomo nuovo; join and divide=unire e dividere; already exists=esiste già; has never received=non ha mai ricevuto
two kinds of qualities=due tipi di qualità; primary qualities=qualità primarie; secondary qualities=qualità secondarie; really belong to=appartengono davvero a; proposes a simple experiment=propone un semplice esperimento; the other=l'altra; both=tutte e due; bowl of water=bacinella d'acqua; will feel cold to=sembrerà fredda a; feel=sembrare (al tatto)
second edition=seconda edizione; personal identity=identità personale; is still discussed today=si discute ancora oggi; the same person=la stessa persona; I once was=ero un tempo; constantly changes=cambia di continuo; shoemaker=calzolaio; everyone would see=tutti vedrebbero
last two books=ultimi due libri; limits of knowledge=limiti della conoscenza; with different meanings=con significati diversi; certain knowledge=la conoscenza certa; in most of our lives=nella maggior parte della vita; be guided by=farsi guidare da; bright enough=abbastanza forte, abbastanza luminosa; practical purposes=scopi pratici
`,
  },
  {
    slug: 'treatises',
    level: 'B2',
    work: true,
    title: 'Two Treatises of Government',
    titleIt: 'I Due trattati sul governo',
    body: `
The Two Treatises of Government appeared without the author's name at the end of 1689, and for a long time historians thought that Locke wrote them to justify the Glorious Revolution. | I Due trattati sul governo uscirono senza il nome dell'autore alla fine del 1689, e per molto tempo gli storici pensarono che Locke li avesse scritti per giustificare la Gloriosa rivoluzione.
Today we know that he wrote most of them about ten years earlier, when his patron, the Earl of Shaftesbury, and his friends were trying to stop the Catholic brother of King Charles II from becoming king. | Oggi sappiamo che ne scrisse la maggior parte una decina d'anni prima, quando il suo protettore, il conte di Shaftesbury, e i suoi amici cercavano di impedire che il fratello cattolico del re Carlo II diventasse re.
In that situation, the book was not a calm theory but a dangerous call to resistance. | In quella situazione il libro non era una tranquilla teoria, ma un pericoloso invito alla resistenza.

The first treatise answers Robert Filmer, a writer who claimed that kings are like fathers of their people and that their power comes down from Adam, the first man. | Il primo trattato risponde a Robert Filmer, uno scrittore che sosteneva che i re sono come padri del loro popolo e che il loro potere discende da Adamo, il primo uomo.
Locke takes this idea apart with irony: even if Adam had received such power from God, nobody today could know who his true heir is. | Locke smonta questa idea con ironia: anche se Adamo avesse ricevuto da Dio un potere simile, oggi nessuno potrebbe sapere chi sia il suo vero erede.

The second treatise builds his own theory. | Il secondo trattato costruisce la sua teoria.
Unlike Hobbes, Locke does not imagine the state of nature as a war of all against all. | A differenza di Hobbes, Locke non immagina lo stato di natura come una guerra di tutti contro tutti.
Even without a government, there is a law of nature, which reason teaches to everyone: no one ought to harm another in his life, health, liberty, or possessions. | Anche senza un governo esiste una legge di natura, che la ragione insegna a tutti: nessuno deve danneggiare un altro nella vita, nella salute, nella libertà o nei beni.
The problem is that everyone is a judge in his own case, and there is no impartial authority to settle conflicts and punish those who break the law. | Il problema è che ognuno è giudice nella propria causa, e non c'è un'autorità imparziale che risolva i conflitti e punisca chi viola la legge.
For this reason, people agree to form a political society, giving up their private power to punish, but not their natural rights. | Per questo le persone si accordano per formare una società politica, rinunciando al loro potere privato di punire, ma non ai loro diritti naturali.

The chapter on property is one of the most influential. | Il capitolo sulla proprietà è uno dei più influenti.
God gave the earth to all people in common, but every person owns his own body and the work of his hands. | Dio diede la terra a tutti gli uomini in comune, ma ogni persona possiede il proprio corpo e il lavoro delle proprie mani.
When someone picks apples or plows a field, he mixes his labor with nature and makes it his own, as long as he leaves enough for others and lets nothing go to waste. | Quando qualcuno raccoglie mele o ara un campo, unisce il suo lavoro alla natura e la rende sua, purché ne lasci abbastanza agli altri e non lasci andare niente a male.
The invention of money, which does not spoil, later allowed people to accumulate unequal wealth. | L'invenzione del denaro, che non va a male, permise poi alle persone di accumulare ricchezze disuguali.

Government, for Locke, is a trust: it receives its power from the people in order to protect their rights. | Il governo, per Locke, è un mandato di fiducia: riceve il potere dal popolo per proteggerne i diritti.
For this reason, no taxes can be raised without the consent of the people or their representatives. | Per questo non si possono imporre tasse senza il consenso del popolo o dei suoi rappresentanti.
People do not rebel because of small mistakes, he writes, but when a long train of abuses shows a clear plan of tyranny, they have the right to resist and to create a new government. | Le persone non si ribellano per piccoli errori, scrive, ma quando una lunga serie di abusi mostra un chiaro progetto di tirannia, hanno il diritto di resistere e di creare un nuovo governo.
Almost a century later, Thomas Jefferson used the same words, "a long train of abuses," in the Declaration of Independence. | Quasi un secolo dopo Thomas Jefferson usò le stesse parole, «una lunga serie di abusi», nella Dichiarazione d'indipendenza.
`,
    glossary: `
Two Treatises of Government=Due trattati sul governo; without the author's name=senza il nome dell'autore; for a long time=per molto tempo; Glorious Revolution=Gloriosa rivoluzione (1688-1689); about ten years earlier=una decina d'anni prima; Shaftesbury=Shaftesbury (conte di Shaftesbury, politico inglese); were trying to stop=cercavano di impedire; Catholic brother=fratello cattolico; King Charles II=il re Carlo II; from becoming king=che diventasse re; call to resistance=invito alla resistenza
first treatise=primo trattato; Robert Filmer=Robert Filmer (scrittore politico inglese); fathers of their people=padri del loro popolo; comes down from=discende da; takes this idea apart=smonta questa idea; with irony=con ironia; true heir=vero erede
second treatise=secondo trattato; builds his own theory=costruisce la sua teoria; unlike Hobbes=a differenza di Hobbes; Hobbes=Hobbes (filosofo inglese); state of nature=stato di natura; a war of all against all=una guerra di tutti contro tutti; even without=anche senza; law of nature=legge di natura; no one ought to=nessuno deve; ought=dovere (ought to: dovrebbe); in his own case=nella propria causa; impartial authority=autorità imparziale; settle conflicts=risolvere i conflitti; break the law=violano la legge; giving up=rinunciando a; natural rights=diritti naturali
in common=in comune; the work of his hands=il lavoro delle proprie mani; picks apples=raccoglie mele; plows a field=ara un campo; mixes his labor with=unisce il suo lavoro a; makes it his own=la rende sua; as long as=purché; go to waste=andare a male, sprecarsi; spoil=andare a male; accumulate unequal wealth=accumulare ricchezze disuguali
is a trust=è un mandato di fiducia; in order to=per; no taxes can be raised=non si possono imporre tasse; their representatives=i suoi rappresentanti; because of small mistakes=per piccoli errori; a long train of abuses=una lunga serie di abusi; train=serie, sfilza; clear plan of tyranny=chiaro progetto di tirannia; almost a century later=quasi un secolo dopo; Thomas Jefferson=Thomas Jefferson (presidente americano); Declaration of Independence=Dichiarazione d'indipendenza
`,
  },
  {
    slug: 'toleration',
    level: 'B2',
    work: true,
    title: 'A Letter Concerning Toleration',
    titleIt: 'La Lettera sulla tolleranza',
    body: `
Locke wrote A Letter Concerning Toleration in Latin during the winter of 1685, while he was living in exile in the Netherlands. | Locke scrisse la Lettera sulla tolleranza in latino durante l'inverno del 1685, mentre viveva in esilio nei Paesi Bassi.
It was addressed to his friend Philipp van Limborch, a Dutch theologian, and it was published in 1689, in Latin and then in an English translation. | Era indirizzata al suo amico Philipp van Limborch, un teologo olandese, e fu pubblicata nel 1689, in latino e poi in una traduzione inglese.
The moment was dramatic: in 1685 the king of France had cancelled the law that protected French Protestants, and thousands of them were escaping abroad. | Il momento era drammatico: nel 1685 il re di Francia aveva annullato la legge che proteggeva i protestanti francesi, e migliaia di loro fuggivano all'estero.

The central argument is that the state and the church have completely different jobs. | L'argomento centrale è che lo Stato e la Chiesa hanno compiti completamente diversi.
The state exists to protect what Locke calls civil interests: life, liberty, health, and the possession of things such as money, land, and houses. | Lo Stato esiste per proteggere quelli che Locke chiama interessi civili: la vita, la libertà, la salute e il possesso di cose come il denaro, la terra e le case.
A church, on the other hand, is a free and voluntary society of people who meet to worship God in the way they think right. | Una Chiesa, invece, è una società libera e volontaria di persone che si riuniscono per adorare Dio nel modo che ritengono giusto.
Nobody is born a member of a church, and everyone should be free to leave it. | Nessuno nasce membro di una Chiesa, e ognuno dovrebbe essere libero di lasciarla.

Locke's most powerful argument concerns the nature of belief. | L'argomento più forte di Locke riguarda la natura della fede.
The power of a ruler consists only in outward force, but true religion consists in the inward persuasion of the mind. | Il potere di un sovrano consiste solo nella forza esterna, ma la vera religione consiste nella persuasione interiore della mente.
You can force a person to go to church, but you cannot force him to believe, and a faith that is not sincere cannot save anyone's soul. | Si può costringere una persona ad andare in chiesa, ma non a credere, e una fede che non è sincera non può salvare l'anima di nessuno.
Even if the ruler's religion were the true one, Locke adds, people would not be saved by following it against their conscience. | Anche se la religione del sovrano fosse quella vera, aggiunge Locke, le persone non si salverebbero seguendola contro la propria coscienza.

To modern readers, Locke's toleration has clear limits. | Ai lettori moderni la tolleranza di Locke appare con limiti evidenti.
He refused it to atheists, because he believed that a person who does not fear God cannot be trusted to keep promises or oaths. | La negava agli atei, perché credeva che di una persona che non teme Dio non ci si possa fidare per mantenere promesse o giuramenti.
He also excluded any church whose members owe obedience to a foreign prince, which in practice meant Catholics loyal to the Pope. | Escludeva anche qualsiasi Chiesa i cui membri devono obbedienza a un principe straniero, il che in pratica significava i cattolici fedeli al papa.
Yet the principle he defended, that religious faith is a private matter outside the power of the state, became one of the foundations of modern democracy. | Eppure il principio che difese, cioè che la fede religiosa è una questione privata al di fuori del potere dello Stato, diventò uno dei fondamenti della democrazia moderna.
Thomas Jefferson took careful notes on the Letter, and its ideas can still be heard in the First Amendment to the American Constitution, which separates church and state. | Thomas Jefferson prese appunti accurati sulla Lettera, e le sue idee si sentono ancora nel Primo emendamento della Costituzione americana, che separa la Chiesa dallo Stato.
`,
    glossary: `
A Letter Concerning Toleration=Lettera sulla tolleranza; in Latin=in latino; living in exile=viveva in esilio; the Netherlands=i Paesi Bassi; was addressed to=era indirizzata a; Philipp van Limborch=Philipp van Limborch (teologo olandese); Dutch theologian=teologo olandese; an English translation=una traduzione inglese; the king of France=il re di Francia; had cancelled=aveva annullato; French Protestants=i protestanti francesi; escaping abroad=fuggivano all'estero
central argument=argomento centrale; completely different jobs=compiti completamente diversi; civil interests=interessi civili; the possession of things=il possesso di cose; on the other hand=invece, d'altra parte; free and voluntary society=società libera e volontaria; worship God=adorare Dio; in the way they think right=nel modo che ritengono giusto; is born a member of=nasce membro di
most powerful argument=argomento più forte; the nature of belief=la natura della fede; consists only in=consiste solo in; outward force=forza esterna; inward persuasion=persuasione interiore; anyone's soul=l'anima di nessuno; even if=anche se; the true one=quella vera; against their conscience=contro la propria coscienza
modern readers=lettori moderni; clear limits=limiti evidenti; refused it to atheists=la negava agli atei; does not fear God=non teme Dio; cannot be trusted to=non ci si può fidare per; keep promises=mantenere promesse; oaths=giuramenti; owe obedience to=devono obbedienza a; foreign prince=principe straniero; in practice=in pratica; loyal to the Pope=fedeli al papa; private matter=questione privata; outside the power of the state=al di fuori del potere dello Stato; took careful notes on=prese appunti accurati su; can still be heard in=si sentono ancora in; First Amendment=Primo emendamento; American Constitution=Costituzione americana; separates church and state=separa la Chiesa dallo Stato
`,
  },
  {
    slug: 'education',
    level: 'B2',
    work: true,
    title: 'Some Thoughts Concerning Education',
    titleIt: "I Pensieri sull'educazione",
    body: `
Some Thoughts Concerning Education, published in 1693, began as a series of letters to a friend, Edward Clarke, who had asked Locke for advice on raising his son. | I Pensieri sull'educazione, pubblicati nel 1693, nacquero come una serie di lettere a un amico, Edward Clarke, che aveva chiesto a Locke consigli su come crescere il figlio.
Locke had no children of his own, but as a doctor and a tutor he had observed many of them, and his book became one of the most read guides for parents in the eighteenth century. | Locke non aveva figli suoi, ma come medico e come precettore ne aveva osservati molti, e il suo libro diventò una delle guide per genitori più lette del Settecento.

The book opens with an old Latin motto: a sound mind in a sound body. | Il libro si apre con un antico motto latino: mente sana in un corpo sano.
Locke recommends plenty of fresh air, exercise, simple food, and long hours of sleep on a hard bed. | Locke raccomanda molta aria aperta, esercizio, cibo semplice e lunghe ore di sonno in un letto duro.
Children should not wear clothes that are too warm, and he even suggests that they wash their feet in cold water and wear thin shoes that let the water in, so that they become strong. | I bambini non dovrebbero portare vestiti troppo caldi, e suggerisce perfino che si lavino i piedi in acqua fredda e portino scarpe sottili che lascino entrare l'acqua, perché diventino robusti.

For Locke, learning is the least important part of education. | Per Locke l'istruzione è la parte meno importante dell'educazione.
What matters most is character: virtue first, then wisdom, then good manners, and only at the end knowledge. | Ciò che conta di più è il carattere: prima la virtù, poi la saggezza, poi le buone maniere, e solo alla fine il sapere.
He strongly opposed the violent punishments that were common in schools at the time. | Si opponeva con forza alle punizioni violente che a quel tempo erano comuni nelle scuole.
A child who is beaten, he warned, learns to fear and to hide, not to be good. | Un bambino che viene picchiato, avvertiva, impara ad avere paura e a nascondersi, non a essere buono.
Parents should instead use praise and shame, because children care deeply about the respect of the people they love. | I genitori dovrebbero invece usare la lode e la vergogna, perché ai bambini importa moltissimo il rispetto delle persone che amano.

He also believed that children learn best through play. | Pensava anche che i bambini imparino meglio giocando.
To teach reading, he suggested dice with letters on them, so that learning becomes a game rather than a duty. | Per insegnare a leggere suggeriva dei dadi con sopra le lettere, così che imparare diventi un gioco più che un dovere.
Their curiosity should be encouraged, and their questions should always receive serious answers. | La loro curiosità andrebbe incoraggiata, e le loro domande dovrebbero sempre ricevere risposte serie.
He even recommended that a young gentleman learn a manual trade, such as gardening or carpentry, both for health and for pleasure. | Raccomandava perfino che un giovane gentiluomo imparasse un mestiere manuale, come il giardinaggio o la falegnameria, sia per la salute sia per piacere.

The book was written for wealthy families, and Locke's ideas for poor children were much harsher. | Il libro era scritto per le famiglie ricche, e le idee di Locke per i bambini poveri erano molto più dure.
In a report of 1697 on the problem of poverty, he proposed working schools where the children of the poor would learn to spin and knit from the age of three. | In un rapporto del 1697 sul problema della povertà propose delle scuole di lavoro dove i figli dei poveri avrebbero imparato a filare e a lavorare a maglia fin dall'età di tre anni.
Even so, his gentle approach to childhood deeply influenced Jean-Jacques Rousseau and the first authors of books written for children's pleasure. | Anche così, il suo approccio gentile all'infanzia influenzò profondamente Jean-Jacques Rousseau e i primi autori di libri scritti per il piacere dei bambini.
`,
    glossary: `
Some Thoughts Concerning Education=Pensieri sull'educazione; a series of letters=una serie di lettere; Edward Clarke=Edward Clarke (amico di Locke); asked Locke for advice on=chiesto a Locke consigli su; raising his son=come crescere il figlio; children of his own=figli suoi; as a doctor and a tutor=come medico e come precettore; most read guides for parents=guide per genitori più lette; eighteenth century=Settecento
opens with=si apre con; Latin motto=motto latino; a sound mind in a sound body=mente sana in un corpo sano; sound=sano; plenty of fresh air=molta aria aperta; long hours of sleep=lunghe ore di sonno; hard bed=letto duro; too warm=troppo caldi; thin shoes=scarpe sottili; let the water in=lascino entrare l'acqua
learning=istruzione, imparare; least important part=parte meno importante; what matters most=ciò che conta di più; good manners=buone maniere; at the end=alla fine; strongly opposed=si opponeva con forza; violent punishments=punizioni violente; at the time=a quel tempo; is beaten=viene picchiato; to fear and to hide=ad avere paura e a nascondersi; praise and shame=la lode e la vergogna; care deeply about=importa moltissimo
learn best through play=imparano meglio giocando; to teach reading=per insegnare a leggere; dice with letters on them=dadi con sopra le lettere; rather than=più che; serious answers=risposte serie; a young gentleman=un giovane gentiluomo; manual trade=mestiere manuale; gardening=giardinaggio; carpentry=falegnameria; both for health and for pleasure=sia per la salute sia per piacere
wealthy families=famiglie ricche; much harsher=molto più dure; a report of 1697=un rapporto del 1697; working schools=scuole di lavoro; the children of the poor=i figli dei poveri; spin and knit=filare e lavorare a maglia; from the age of three=fin dall'età di tre anni; even so=anche così; gentle approach to childhood=approccio gentile all'infanzia; Jean-Jacques Rousseau=Jean-Jacques Rousseau (filosofo ginevrino); for children's pleasure=per il piacere dei bambini
`,
  },
  {
    slug: 'legacy',
    level: 'B2',
    title: "Locke's Legacy and Contradictions",
    titleIt: "L'eredità e le contraddizioni di Locke",
    body: `
In the eighteenth century, Locke became one of the heroes of the Enlightenment. | Nel Settecento Locke diventò uno degli eroi dell'Illuminismo.
Voltaire, who lived in England for more than two years, praised him in his Letters on the English as the philosopher who had described the human mind as an anatomist describes the body. | Voltaire, che visse in Inghilterra per più di due anni, lo lodò nelle sue Lettere inglesi come il filosofo che aveva descritto la mente umana come un anatomista descrive il corpo.
Montesquieu developed his ideas on the division of powers, and in America Thomas Jefferson called Bacon, Newton, and Locke the three greatest men the world had ever produced. | Montesquieu sviluppò le sue idee sulla divisione dei poteri, e in America Thomas Jefferson definì Bacone, Newton e Locke i tre uomini più grandi che il mondo avesse mai prodotto.

But the man who wrote that all human beings are born free and equal was also connected to slavery. | Ma l'uomo che scrisse che tutti gli esseri umani nascono liberi e uguali era legato anche alla schiavitù.
Locke invested money in the Royal African Company, which transported enslaved Africans to America. | Locke investì denaro nella Royal African Company, che trasportava africani ridotti in schiavitù in America.
As Shaftesbury's secretary, he also helped to write the Fundamental Constitutions of Carolina, an English colony, which gave every free man absolute power over his African slaves. | Come segretario di Shaftesbury aiutò anche a scrivere le Costituzioni fondamentali della Carolina, una colonia inglese, che davano a ogni uomo libero un potere assoluto sui suoi schiavi africani.
Yet the first chapter of the Two Treatises calls slavery a vile and miserable condition that no Englishman could ever defend. | Eppure il primo capitolo dei Due trattati definisce la schiavitù una condizione vile e miserabile che nessun inglese potrebbe mai difendere.
Historians still debate how Locke could accept such a contradiction, and whether his principles were meant to include everyone. | Gli storici discutono ancora su come Locke potesse accettare una contraddizione simile, e se i suoi principi dovessero davvero includere tutti.

His theory of property has also been criticized. | Anche la sua teoria della proprietà è stata criticata.
In a famous sentence, Locke wrote that in the beginning all the world was America, meaning a land without money or private property. | In una frase famosa Locke scrisse che all'inizio tutto il mondo era l'America, cioè una terra senza denaro né proprietà privata.
Colonists later used similar arguments to claim that the land of Native Americans was empty, because it was not farmed in the European way. | I coloni usarono poi argomenti simili per sostenere che la terra dei nativi americani era vuota, perché non era coltivata alla maniera europea.

However, ideas often travel further than their authors intended. | Tuttavia le idee vanno spesso più lontano di quanto i loro autori volessero.
In 1706, only two years after Locke's death, the English writer Mary Astell asked a sharp question: if all men are born free, how is it that all women are born slaves? | Nel 1706, appena due anni dopo la morte di Locke, la scrittrice inglese Mary Astell pose una domanda pungente: se tutti gli uomini nascono liberi, come mai tutte le donne nascono schiave?
Later, abolitionists, feminists such as Mary Wollstonecraft, and leaders of colonial independence movements used Locke's language of natural rights against the very injustices that he had accepted. | Più tardi abolizionisti, femministe come Mary Wollstonecraft e capi dei movimenti di indipendenza coloniale usarono il linguaggio dei diritti naturali di Locke contro le stesse ingiustizie che lui aveva accettato.
In this sense, his most important legacy is not a perfect system, but a set of principles that others could extend to people he had left out. | In questo senso, la sua eredità più importante non è un sistema perfetto, ma un insieme di principi che altri hanno potuto estendere alle persone che lui aveva escluso.
`,
    glossary: `
eighteenth century=Settecento; heroes of the Enlightenment=eroi dell'Illuminismo; Enlightenment=Illuminismo; Voltaire=Voltaire (scrittore francese); for more than two years=per più di due anni; praised him=lo lodò; Letters on the English=Lettere inglesi (di Voltaire, 1733); anatomist=anatomista; Montesquieu=Montesquieu (filosofo francese); division of powers=divisione dei poteri; Thomas Jefferson=Thomas Jefferson (presidente americano); Bacon=Bacone (Francis Bacon); Newton=Newton (Isaac Newton); the three greatest men=i tre uomini più grandi; had ever produced=avesse mai prodotto
born free and equal=nascono liberi e uguali; connected to=legato a; invested money in=investì denaro in; Royal African Company=Royal African Company (compagnia inglese della tratta degli schiavi); enslaved Africans=africani ridotti in schiavitù; Shaftesbury's secretary=segretario di Shaftesbury; helped to write=aiutò a scrivere; Fundamental Constitutions of Carolina=Costituzioni fondamentali della Carolina (1669); English colony=colonia inglese; free man=uomo libero; absolute power over=potere assoluto su; Two Treatises=Due trattati (sul governo); vile and miserable condition=condizione vile e miserabile; Englishman=inglese; still debate=discutono ancora; such a contradiction=una contraddizione simile; were meant to include everyone=dovessero davvero includere tutti
theory of property=teoria della proprietà; has also been criticized=è stata criticata anche; in the beginning=all'inizio; all the world was America=tutto il mondo era l'America; meaning=cioè; private property=proprietà privata; colonists=coloni; to claim that=per sostenere che; Native Americans=nativi americani; was not farmed=non era coltivata; in the European way=alla maniera europea
travel further than=vanno più lontano di; their authors intended=i loro autori volessero; Mary Astell=Mary Astell (scrittrice inglese); asked a sharp question=pose una domanda pungente; how is it that=come mai; abolitionists=abolizionisti; feminists=femministe; Mary Wollstonecraft=Mary Wollstonecraft (scrittrice inglese); colonial independence movements=movimenti di indipendenza coloniale; language of natural rights=linguaggio dei diritti naturali; the very injustices=le stesse ingiustizie; in this sense=in questo senso; a set of principles=un insieme di principi; extend to=estendere a; had left out=aveva escluso
`,
  },
]);
