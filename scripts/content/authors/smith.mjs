// Adam Smith: vita, pensiero e spiegazione delle due opere (Teoria dei sentimenti morali, La ricchezza
// delle nazioni), tutti testi scritti da noi (livello B2). Grafia americana (labor), come nel resto del corso.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Adam=Adam (nome); Smith=Smith (cognome); Smith's=di Smith
Kirkcaldy=Kirkcaldy (cittadina scozzese); Glasgow=Glasgow; Oxford=Oxford; Edinburgh=Edimburgo; Francis=Francis (nome); Hutcheson=Hutcheson (filosofo irlandese-scozzese); David=David (nome); Hume=Hume (cognome); Switzerland=Svizzera; Geneva=Ginevra; Voltaire=Voltaire (scrittore francese); India=India; hero's=di un eroe; pin=spillo; pins=spilli
`;

export default {
  author: {
    slug: 'smith',
    name: 'Adam Smith',
    born: 1723,
    died: 1790,
    country: 'Scozia',
    summary: 'Filosofo morale ed economista scozzese: spiegò come nascono i sentimenti morali e come il lavoro e il mercato producono la ricchezza delle nazioni.',
    voice: 'en-GB-Neural2-D',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Adam Smith',
      titleIt: 'La vita di Adam Smith',
      body: `
Adam Smith was born in 1723 in Kirkcaldy, a small port on the east coast of Scotland, and was baptized on June 16. | Adam Smith nacque nel 1723 a Kirkcaldy, un piccolo porto sulla costa orientale della Scozia, e fu battezzato il 16 giugno.
His father, a customs official, had died a few months before he was born, so he was raised by his mother, to whom he remained deeply attached all his life. | Il padre, un funzionario della dogana, era morto pochi mesi prima della sua nascita, quindi fu cresciuto dalla madre, a cui restò profondamente legato per tutta la vita.
At fourteen he entered the University of Glasgow, where the philosopher Francis Hutcheson taught him to see moral questions in a new and practical way. | A quattordici anni entrò all'Università di Glasgow, dove il filosofo Francis Hutcheson gli insegnò a vedere le questioni morali in modo nuovo e pratico.
He then spent six years at Oxford, which disappointed him, because most professors there had given up teaching altogether. | Passò poi sei anni a Oxford, che lo delusero, perché la maggior parte dei professori aveva smesso del tutto di insegnare.

Back in Scotland, he became a professor at Glasgow, first of logic and then of moral philosophy, and a close friend of the philosopher David Hume. | Tornato in Scozia, diventò professore a Glasgow, prima di logica e poi di filosofia morale, e amico intimo del filosofo David Hume.
His lectures were so popular that students came from as far as Russia to hear them. | Le sue lezioni erano così apprezzate che arrivavano studenti perfino dalla Russia per ascoltarle.
In 1759 he published The Theory of Moral Sentiments, which made him famous across Europe. | Nel 1759 pubblicò la Teoria dei sentimenti morali, che lo rese famoso in tutta Europa.

In 1764 he left his university post to become the private tutor of a young Scottish duke, and he traveled with him in France and Switzerland for almost three years. | Nel 1764 lasciò l'università per diventare precettore privato di un giovane duca scozzese, e viaggiò con lui in Francia e in Svizzera per quasi tre anni.
In Paris he met the leading French economists of the time, and in Geneva he visited Voltaire. | A Parigi conobbe i principali economisti francesi dell'epoca, e a Ginevra fece visita a Voltaire.
He then returned to his mother's house in Kirkcaldy and spent about ten years writing his masterpiece, The Wealth of Nations, which appeared in March 1776. | Tornò poi a casa della madre a Kirkcaldy e passò circa dieci anni a scrivere il suo capolavoro, La ricchezza delle nazioni, che uscì nel marzo 1776.

Two years later, rather ironically for a critic of trade barriers, he was appointed a commissioner of customs in Edinburgh, a job he did conscientiously until his death. | Due anni dopo, in modo piuttosto ironico per un critico delle barriere commerciali, fu nominato commissario delle dogane a Edimburgo, un lavoro che svolse con scrupolo fino alla morte.
He never married, and his friends described him as kind, generous, and famously absent-minded. | Non si sposò mai, e gli amici lo descrivevano come gentile, generoso e famoso per la sua distrazione.
He died in Edinburgh on July 17, 1790, after asking his friends to burn almost all of his unpublished papers. | Morì a Edimburgo il 17 luglio 1790, dopo aver chiesto agli amici di bruciare quasi tutte le sue carte inedite.
`,
      glossary: `
the life of Adam Smith=la vita di Adam Smith; was born in 1723=nacque nel 1723; on the east coast of Scotland=sulla costa orientale della Scozia; was baptized=fu battezzato; customs official=funzionario della dogana; a few months before he was born=pochi mesi prima della sua nascita; was raised by his mother=fu cresciuto dalla madre; deeply attached=profondamente legato; all his life=per tutta la vita; entered the University of Glasgow=entrò all'Università di Glasgow; moral questions=questioni morali; in a new and practical way=in modo nuovo e pratico; had given up teaching altogether=aveva smesso del tutto di insegnare
back in Scotland=tornato in Scozia; moral philosophy=filosofia morale; a close friend=amico intimo; David Hume=David Hume (filosofo scozzese); from as far as Russia=perfino dalla Russia; The Theory of Moral Sentiments=Teoria dei sentimenti morali (1759); across Europe=in tutta Europa
left his university post=lasciò l'università; private tutor=precettore privato; a young Scottish duke=un giovane duca scozzese; almost three years=quasi tre anni; the leading French economists=i principali economisti francesi; of the time=dell'epoca; his mother's house=casa della madre; The Wealth of Nations=La ricchezza delle nazioni (1776); in March 1776=nel marzo 1776
two years later=due anni dopo; rather ironically=in modo piuttosto ironico; trade barriers=barriere commerciali; was appointed=fu nominato; commissioner of customs=commissario delle dogane; until his death=fino alla morte; famously absent-minded=famoso per la sua distrazione; on July 17, 1790=il 17 luglio 1790; after asking=dopo aver chiesto; unpublished papers=carte inedite
`,
    },
    {
      slug: 'sympathy',
      level: 'B2',
      work: true,
      title: 'The Theory of Moral Sentiments: Sympathy and the Impartial Spectator',
      titleIt: 'Teoria dei sentimenti morali: la simpatia e lo spettatore imparziale',
      body: `
Smith's first book, The Theory of Moral Sentiments, published in 1759, asks a simple question: where do our moral judgments come from? | Il primo libro di Smith, la Teoria dei sentimenti morali, pubblicato nel 1759, si pone una domanda semplice: da dove vengono i nostri giudizi morali?
His answer begins with an observation about human nature. | La sua risposta parte da un'osservazione sulla natura umana.
However selfish we may be, he writes, we are naturally interested in the fortunes of other people, and their happiness matters to us even when we gain nothing from it. | Per quanto possiamo essere egoisti, scrive, ci interessiamo per natura alle sorti degli altri, e la loro felicità conta per noi anche quando non ne ricaviamo niente.

Smith calls this capacity sympathy, but he means something wider than pity. | Smith chiama questa capacità simpatia, ma intende qualcosa di più ampio della pietà.
Sympathy is our ability to share any feeling of another person by imagining ourselves in their situation. | La simpatia è la capacità di condividere qualsiasi sentimento di un'altra persona immaginandoci nella sua situazione.
When we see someone about to be hit on the leg, we pull back our own leg, and when we read about a hero's courage, we feel a little of his pride. | Quando vediamo qualcuno che sta per essere colpito a una gamba, ritiriamo la nostra, e quando leggiamo del coraggio di un eroe ne proviamo un po' dell'orgoglio.
We approve of other people's feelings when we can share them, and we disapprove when their anger or grief seems out of proportion to its cause. | Approviamo i sentimenti degli altri quando riusciamo a condividerli, e li disapproviamo quando la loro rabbia o il loro dolore ci sembrano sproporzionati rispetto alla causa.

Since we all want the approval of others, we slowly learn to look at our own behavior through their eyes. | Poiché tutti desideriamo l'approvazione degli altri, impariamo a poco a poco a guardare il nostro comportamento con i loro occhi.
From this experience, Smith says, each of us develops an inner judge, which he calls the impartial spectator. | Da questa esperienza, dice Smith, ognuno di noi sviluppa un giudice interiore, che lui chiama lo spettatore imparziale.
It is an imaginary person who knows all the facts but has no personal interest in the situation, and it tells us how a fair observer would judge what we do. | È una persona immaginaria che conosce tutti i fatti ma non ha alcun interesse personale nella situazione, e ci dice come giudicherebbe ciò che facciamo un osservatore equo.
When we are tempted to sacrifice others for our own small advantage, this voice of conscience reminds us that we are only one person among many. | Quando siamo tentati di sacrificare gli altri per un nostro piccolo vantaggio, questa voce della coscienza ci ricorda che siamo solo una persona tra tante.

In this way, Smith explains morality without relying on religion or abstract reasoning alone. | In questo modo Smith spiega la morale senza basarsi solo sulla religione o sul ragionamento astratto.
Our sense of right and wrong grows out of everyday life in society, from the countless moments in which we judge others and are judged by them. | Il nostro senso del bene e del male nasce dalla vita quotidiana in società, dagli innumerevoli momenti in cui giudichiamo gli altri e veniamo giudicati da loro.
`,
      glossary: `
The Theory of Moral Sentiments=Teoria dei sentimenti morali (1759); the impartial spectator=lo spettatore imparziale; impartial spectator=spettatore imparziale; Smith's first book=il primo libro di Smith; asks a simple question=si pone una domanda semplice; moral judgments=giudizi morali; come from=vengono da; human nature=natura umana; however selfish we may be=per quanto possiamo essere egoisti; the fortunes of other people=le sorti degli altri; matters to us=conta per noi; we gain nothing from it=non ne ricaviamo niente
wider than pity=più ampio della pietà; another person=un'altra persona; by imagining ourselves=immaginandoci; about to be hit=che sta per essere colpito; pull back=ritiriamo; a hero's courage=il coraggio di un eroe; approve of=approviamo; other people's feelings=i sentimenti degli altri; out of proportion to=sproporzionati rispetto a
since we all want=poiché tutti desideriamo; the approval of others=l'approvazione degli altri; look at our own behavior=guardare il nostro comportamento; through their eyes=con i loro occhi; each of us=ognuno di noi; inner judge=giudice interiore; has no personal interest=non ha alcun interesse personale; fair observer=osservatore equo; are tempted to=siamo tentati di; for our own small advantage=per un nostro piccolo vantaggio; this voice of conscience=questa voce della coscienza; one person among many=una persona tra tante
in this way=in questo modo; without relying on=senza basarsi su; abstract reasoning=ragionamento astratto; right and wrong=il bene e il male; grows out of=nasce da; everyday life=vita quotidiana; countless moments=innumerevoli momenti; are judged by them=veniamo giudicati da loro
`,
    },
    {
      slug: 'virtue',
      level: 'B2',
      work: true,
      title: 'The Theory of Moral Sentiments: Virtue, Wealth, and Happiness',
      titleIt: 'Teoria dei sentimenti morali: virtù, ricchezza e felicità',
      body: `
In the later parts of The Theory of Moral Sentiments, Smith describes the virtues that make a good life possible. | Nelle parti successive della Teoria dei sentimenti morali, Smith descrive le virtù che rendono possibile una vita buona.
Prudence is the care of our own health, wealth, and reputation, and Smith respects it, although he does not find it heroic. | La prudenza è la cura della propria salute, dei propri beni e della propria reputazione, e Smith la rispetta, anche se non la trova eroica.
Justice means not harming others, and it is the foundation of society: without it, he writes, society would crumble into atoms. | La giustizia significa non danneggiare gli altri, ed è la base della società: senza di essa, scrive, la società cadrebbe in pezzi.
Beneficence, or active kindness, makes society beautiful, but it cannot be forced, because a gift that is demanded is no longer a gift. | La beneficenza, cioè la gentilezza attiva, rende bella la società, ma non si può imporre, perché un dono preteso non è più un dono.
Above all these stands self-command, the strength to control our passions, which Smith admired in the ancient Stoic philosophers. | Al di sopra di tutte c'è il dominio di sé, la forza di controllare le proprie passioni, che Smith ammirava negli antichi filosofi stoici.

The book also contains a sharp analysis of our relationship with wealth. | Il libro contiene anche un'analisi acuta del nostro rapporto con la ricchezza.
Smith observes that people tend to admire the rich and powerful and to ignore the poor, even when the rich are foolish and the poor are wise. | Smith osserva che la gente tende ad ammirare i ricchi e i potenti e a ignorare i poveri, anche quando i ricchi sono sciocchi e i poveri saggi.
He calls this tendency the great cause of the corruption of our moral sentiments. | Chiama questa tendenza la grande causa della corruzione dei nostri sentimenti morali.

He tells the story of a poor man's son whose ambition leads him to work all his life to become rich, only to discover in old age that wealth has not brought him peace of mind. | Racconta la storia del figlio di un uomo povero la cui ambizione lo spinge a lavorare tutta la vita per diventare ricco, solo per scoprire da vecchio che la ricchezza non gli ha portato la serenità.
Real happiness, Smith suggests, comes from tranquility and from being loved and respected for good reasons. | La vera felicità, suggerisce Smith, viene dalla tranquillità e dall'essere amati e rispettati per buoni motivi.
Yet this illusion is also useful, because the desire to be rich pushes people to work, build, and invent. | Eppure questa illusione è anche utile, perché il desiderio di diventare ricchi spinge le persone a lavorare, costruire e inventare.
In this book he also uses the image of an invisible hand: the rich, who eat little more than the poor, end up sharing the products of the land with the workers they employ. | In questo libro usa anche l'immagine di una mano invisibile: i ricchi, che non mangiano molto più dei poveri, finiscono per dividere i prodotti della terra con i lavoratori che impiegano.
Smith continued to revise the book until the year of his death, and he always considered it more important than The Wealth of Nations. | Smith continuò a rivedere il libro fino all'anno della sua morte, e lo considerò sempre più importante della Ricchezza delle nazioni.
`,
      glossary: `
The Theory of Moral Sentiments=Teoria dei sentimenti morali (1759); virtue, wealth, and happiness=virtù, ricchezza e felicità; in the later parts=nelle parti successive; a good life=una vita buona; the care of our own health=la cura della propria salute; he does not find it heroic=non la trova eroica; not harming others=non danneggiare gli altri; crumble into atoms=cadrebbe in pezzi (letteralmente: si sbriciolerebbe in atomi); active kindness=gentilezza attiva; cannot be forced=non si può imporre; is no longer a gift=non è più un dono; above all these=al di sopra di tutte; self-command=dominio di sé; to control our passions=controllare le proprie passioni; ancient Stoic philosophers=antichi filosofi stoici
contains a sharp analysis=contiene un'analisi acuta; our relationship with wealth=il nostro rapporto con la ricchezza; tend to admire=tende ad ammirare; the rich and powerful=i ricchi e i potenti; the great cause of the corruption=la grande causa della corruzione; moral sentiments=sentimenti morali
a poor man's son=il figlio di un uomo povero; whose ambition=la cui ambizione; only to discover=solo per scoprire; in old age=da vecchio; peace of mind=serenità; real happiness=la vera felicità; for good reasons=per buoni motivi; the desire to be rich=il desiderio di diventare ricchi; pushes people to work=spinge le persone a lavorare; for the first time=per la prima volta; an invisible hand=una mano invisibile; little more than the poor=non molto più dei poveri; end up sharing=finiscono per dividere; the products of the land=i prodotti della terra; until the year of his death=fino all'anno della sua morte; The Wealth of Nations=La ricchezza delle nazioni (1776)
`,
    },
    {
      slug: 'division-of-labor',
      level: 'B2',
      work: true,
      title: 'The Wealth of Nations: The Division of Labor',
      titleIt: 'La ricchezza delle nazioni: la divisione del lavoro',
      body: `
The full title of Smith's second book is An Inquiry into the Nature and Causes of the Wealth of Nations, and it was published in 1776, the same year as the American Declaration of Independence. | Il titolo completo del secondo libro di Smith è Indagine sulla natura e le cause della ricchezza delle nazioni, e fu pubblicato nel 1776, lo stesso anno della Dichiarazione d'indipendenza americana.
It is a long work in five books, full of history, statistics, and examples from everyday life. | È un'opera lunga, in cinque libri, piena di storia, statistiche ed esempi presi dalla vita quotidiana.
Its first question is what makes a nation rich. | La prima domanda è che cosa renda ricca una nazione.
Many people at the time believed that a country's wealth was the gold and silver it possessed, but Smith argued that real wealth is the amount of useful things that its people produce and consume every year. | All'epoca molti pensavano che la ricchezza di un paese fosse l'oro e l'argento che possedeva, ma Smith sostenne che la vera ricchezza è la quantità di cose utili che la sua gente produce e consuma ogni anno.

The main source of this wealth is labor, and the main reason why some nations are richer than others is the division of labor. | La fonte principale di questa ricchezza è il lavoro, e il motivo principale per cui alcune nazioni sono più ricche di altre è la divisione del lavoro.
Smith illustrates this with a famous example: a pin factory. | Smith lo illustra con un esempio famoso: una fabbrica di spilli.
A worker who tried to make pins alone, doing every step himself, could perhaps make one pin a day, and certainly not twenty. | Un operaio che provasse a fare spilli da solo, eseguendo ogni passaggio di persona, forse ne farebbe uno al giorno, e di certo non venti.
But in a small factory he had seen, ten workers divided the job into about eighteen separate operations: one drew out the wire, another straightened it, a third cut it, and so on. | Ma in una piccola fabbrica che aveva visto, dieci operai dividevano il lavoro in circa diciotto operazioni distinte: uno tirava il filo, un altro lo raddrizzava, un terzo lo tagliava, e così via.
Together, they could produce more than forty-eight thousand pins a day. | Insieme riuscivano a produrre più di quarantottomila spilli al giorno.

Smith gives three reasons for this enormous difference. | Smith dà tre ragioni per questa differenza enorme.
Workers who repeat one simple task become extremely skillful, they do not waste time moving from one job to another, and they often invent machines that make their work easier. | Gli operai che ripetono un solo compito semplice diventano abilissimi, non perdono tempo a passare da un lavoro all'altro e spesso inventano macchine che rendono più facile il loro lavoro.
The same principle works across the whole economy, where farmers, bakers, and weavers each specialize and then exchange what they produce. | Lo stesso principio vale per tutta l'economia, dove contadini, fornai e tessitori si specializzano ciascuno e poi si scambiano ciò che producono.
However, Smith adds, the division of labor is limited by the extent of the market: a village carpenter cannot specialize in making only chairs, because there are not enough customers. | Tuttavia, aggiunge Smith, la divisione del lavoro è limitata dall'estensione del mercato: il falegname di un villaggio non può specializzarsi solo nelle sedie, perché non ci sono abbastanza clienti.
This is why good roads, canals, and free trade make nations richer: they make markets larger. | Per questo le buone strade, i canali e il libero commercio rendono più ricche le nazioni: allargano i mercati.
`,
      glossary: `
works=funziona
The Wealth of Nations=La ricchezza delle nazioni (1776); the division of labor=la divisione del lavoro; division of labor=divisione del lavoro; the full title=il titolo completo; An Inquiry into the Nature and Causes of the Wealth of Nations=Indagine sulla natura e le cause della ricchezza delle nazioni; the same year as=lo stesso anno di; Declaration of Independence=Dichiarazione d'indipendenza; in five books=in cinque libri; examples from everyday life=esempi presi dalla vita quotidiana; what makes a nation rich=che cosa renda ricca una nazione; at the time=all'epoca; a country's wealth=la ricchezza di un paese; gold and silver=l'oro e l'argento; real wealth=la vera ricchezza; the amount of useful things=la quantità di cose utili
the main source=la fonte principale; the main reason why=il motivo principale per cui; richer than others=più ricche di altre; pin factory=fabbrica di spilli; doing every step himself=eseguendo ogni passaggio di persona; one pin a day=uno spillo al giorno; certainly not twenty=di certo non venti; divided the job=dividevano il lavoro; about eighteen separate operations=circa diciotto operazioni distinte; drew out the wire=tirava il filo; a third=un terzo; and so on=e così via; more than forty-eight thousand pins a day=più di quarantottomila spilli al giorno
enormous difference=differenza enorme; one simple task=un solo compito semplice; extremely skillful=abilissimi; do not waste time=non perdono tempo; from one job to another=da un lavoro all'altro; make their work easier=rendono più facile il loro lavoro; across the whole economy=per tutta l'economia; is limited by=è limitata da; the extent of the market=l'estensione del mercato; village carpenter=falegname di un villaggio; making only chairs=fare solo sedie; not enough customers=non abbastanza clienti; free trade=libero commercio; make markets larger=allargano i mercati
`,
    },
    {
      slug: 'invisible-hand',
      level: 'B2',
      work: true,
      title: 'The Wealth of Nations: Self-Interest and the Invisible Hand',
      titleIt: "La ricchezza delle nazioni: l'interesse personale e la mano invisibile",
      body: `
Why do people exchange goods at all? | Perché le persone si scambiano dei beni?
Smith believed that human beings have a natural tendency to truck, barter, and exchange, which no other animal shows: nobody has ever seen a dog make a fair exchange of one bone for another with another dog. | Smith pensava che gli esseri umani abbiano una naturale tendenza a commerciare, barattare e scambiare, che nessun altro animale mostra: nessuno ha mai visto un cane fare uno scambio equo di un osso con un altro cane.
In a large society, we need the help of thousands of strangers, and we cannot expect all of them to help us out of kindness. | In una grande società abbiamo bisogno dell'aiuto di migliaia di sconosciuti, e non possiamo aspettarci che ci aiutino tutti per gentilezza.

This leads to the most quoted passage of the book. | Questo porta al passo più citato del libro.
It is not from the kindness of the butcher, the brewer, or the baker that we expect our dinner, Smith writes, but from their attention to their own interest. | Non è dalla gentilezza del macellaio, del birraio o del fornaio che ci aspettiamo la nostra cena, scrive Smith, ma dall'attenzione che hanno per il proprio interesse.
We do not appeal to their generosity; we offer them something they want in return. | Non facciamo appello alla loro generosità; offriamo loro in cambio qualcosa che desiderano.
In a market, each person tries to improve his own situation, but in order to succeed he must produce something that others are willing to buy. | In un mercato ognuno cerca di migliorare la propria situazione, ma per riuscirci deve produrre qualcosa che gli altri siano disposti a comprare.

Smith then explains how prices work. | Smith spiega poi come funzionano i prezzi.
When a product is scarce, its price rises above its natural level, which attracts new producers, and when there is too much of it, the price falls and some producers move to other activities. | Quando un prodotto scarseggia, il suo prezzo sale sopra il livello naturale, il che attira nuovi produttori, e quando ce n'è troppo, il prezzo scende e alcuni produttori passano ad altre attività.
Through competition, the market slowly adjusts what is produced to what people actually need, without any central plan. | Attraverso la concorrenza, il mercato adatta a poco a poco ciò che si produce a ciò di cui la gente ha davvero bisogno, senza alcun piano centrale.

The famous phrase "invisible hand" appears only once in the whole book. | La famosa espressione «mano invisibile» compare una sola volta in tutto il libro.
Smith uses it to describe a merchant who prefers to invest his money in his own country for his own security, and who is led, as if by an invisible hand, to promote the interest of society, which was no part of his intention. | Smith la usa per descrivere un mercante che preferisce investire il denaro nel proprio paese per la propria sicurezza, e che è guidato, come da una mano invisibile, a promuovere l'interesse della società, cosa che non faceva parte delle sue intenzioni.
The idea is that individual actions can produce good results that nobody planned. | L'idea è che le azioni individuali possono produrre buoni risultati che nessuno ha progettato.
It is important to note, however, that Smith never said that selfishness is a virtue, or that markets always work perfectly on their own. | È importante notare, però, che Smith non disse mai che l'egoismo è una virtù, né che i mercati funzionano sempre perfettamente da soli.
`,
      glossary: `
The Wealth of Nations=La ricchezza delle nazioni (1776); self-interest and the invisible hand=l'interesse personale e la mano invisibile; self-interest=interesse personale; invisible hand=mano invisibile; exchange goods=si scambiano dei beni; at all=(rafforza la domanda); human beings=esseri umani; natural tendency=naturale tendenza; to truck, barter, and exchange=commerciare, barattare e scambiare; no other animal=nessun altro animale; a fair exchange=uno scambio equo; one bone for another=un osso con un altro; with another dog=con un altro cane; thousands of strangers=migliaia di sconosciuti; out of kindness=per gentilezza
the most quoted passage=il passo più citato; it is not from the kindness of=non è dalla gentilezza di; the butcher, the brewer, or the baker=il macellaio, il birraio o il fornaio; we expect our dinner=ci aspettiamo la nostra cena; their attention to their own interest=l'attenzione che hanno per il proprio interesse; appeal to their generosity=facciamo appello alla loro generosità; in return=in cambio; improve his own situation=migliorare la propria situazione; in order to succeed=per riuscirci; are willing to buy=siano disposti a comprare
how prices work=come funzionano i prezzi; is scarce=scarseggia; rises above its natural level=sale sopra il livello naturale; new producers=nuovi produttori; too much of it=troppo; the price falls=il prezzo scende; move to other activities=passano ad altre attività; through competition=attraverso la concorrenza; what people actually need=ciò di cui la gente ha davvero bisogno; without any central plan=senza alcun piano centrale
the famous phrase=la famosa espressione; appears only once=compare una sola volta; in the whole book=in tutto il libro; invest his money=investire il denaro; in his own country=nel proprio paese; for his own security=per la propria sicurezza; is led=è guidato; as if by an invisible hand=come da una mano invisibile; promote the interest of society=promuovere l'interesse della società; which was no part of his intention=cosa che non faceva parte delle sue intenzioni; individual actions=azioni individuali; good results=buoni risultati; nobody planned=nessuno ha progettato; it is important to note=è importante notare; on their own=da soli
`,
    },
    {
      slug: 'state-and-workers',
      level: 'B2',
      work: true,
      title: 'The Wealth of Nations: Merchants, the State, and the Poor',
      titleIt: 'La ricchezza delle nazioni: i mercanti, lo Stato e i poveri',
      body: `
A large part of The Wealth of Nations is an attack on what Smith called the mercantile system. | Una parte importante della Ricchezza delle nazioni è un attacco a quello che Smith chiamava il sistema mercantile.
European governments of his time tried to increase exports, limit imports, and give monopolies to powerful trading companies, such as the East India Company. | I governi europei del suo tempo cercavano di aumentare le esportazioni, limitare le importazioni e concedere monopoli a potenti compagnie commerciali, come la Compagnia delle Indie Orientali.
Smith argued that these policies helped a few merchants and manufacturers at the expense of everyone else, especially consumers, who had to pay higher prices. | Smith sostenne che queste politiche aiutavano pochi mercanti e industriali a spese di tutti gli altri, soprattutto dei consumatori, che dovevano pagare prezzi più alti.

He was deeply suspicious of businessmen. | Diffidava profondamente degli uomini d'affari.
People of the same trade, he wrote, rarely meet together, even for fun, without the conversation ending in a plot against the public or a plan to raise prices. | Le persone dello stesso mestiere, scrisse, si incontrano raramente, anche solo per divertimento, senza che la conversazione finisca in un complotto contro il pubblico o in un piano per alzare i prezzi.
For this reason, any new law proposed by merchants should be examined with great care, because their interest is often opposed to that of society. | Per questo qualsiasi nuova legge proposta dai mercanti va esaminata con grande attenzione, perché il loro interesse è spesso opposto a quello della società.

This does not mean that Smith wanted no state at all. | Questo non significa che Smith non volesse affatto lo Stato.
In the fifth book, he describes three essential duties of government: defending the country, administering justice, and building public works that private individuals would never pay for, such as roads, bridges, and harbors. | Nel quinto libro descrive tre doveri essenziali del governo: difendere il paese, amministrare la giustizia e costruire le opere pubbliche che i privati non pagherebbero mai, come strade, ponti e porti.
He also proposed four principles for fair taxes, and he suggested that the rich should contribute more than in proportion to their income. | Propose anche quattro principi per tasse giuste, e suggerì che i ricchi contribuissero in misura più che proporzionale al loro reddito.

Smith was also worried about workers. | Smith era preoccupato anche per i lavoratori.
He defended high wages, saying that no society can be happy when most of its members are poor and miserable. | Difese i salari alti, dicendo che nessuna società può essere felice se la maggior parte dei suoi membri è povera e infelice.
He also noticed a dark side of the division of labor: a man who spends his whole life repeating the same few simple operations may become as ignorant as it is possible for a human being to become. | Notò anche un lato oscuro della divisione del lavoro: un uomo che passa tutta la vita a ripetere le stesse poche operazioni semplici rischia di diventare ignorante quanto è possibile per un essere umano.
His solution was a system of cheap public schools, so that even the children of the poor could learn to read, write, and count. | La sua soluzione era un sistema di scuole pubbliche poco costose, perché anche i figli dei poveri potessero imparare a leggere, scrivere e contare.
`,
      glossary: `
works=opere
The Wealth of Nations=La ricchezza delle nazioni (1776); merchants, the state, and the poor=i mercanti, lo Stato e i poveri; a large part of=una parte importante di; an attack on=un attacco a; the mercantile system=il sistema mercantile; of his time=del suo tempo; increase exports=aumentare le esportazioni; limit imports=limitare le importazioni; give monopolies=concedere monopoli; trading companies=compagnie commerciali; such as=come; the East India Company=la Compagnia delle Indie Orientali; a few merchants=pochi mercanti; at the expense of=a spese di; everyone else=tutti gli altri; higher prices=prezzi più alti
deeply suspicious of=diffidava profondamente di; people of the same trade=le persone dello stesso mestiere; rarely meet together=si incontrano raramente; even for fun=anche solo per divertimento; a plot against the public=un complotto contro il pubblico; raise prices=alzare i prezzi; for this reason=per questo; should be examined with great care=va esaminata con grande attenzione; opposed to that of society=opposto a quello della società
this does not mean=questo non significa; no state at all=affatto lo Stato; in the fifth book=nel quinto libro; essential duties=doveri essenziali; defending the country=difendere il paese; administering justice=amministrare la giustizia; public works=opere pubbliche; private individuals=i privati; would never pay for=non pagherebbero mai; four principles=quattro principi; fair taxes=tasse giuste; more than in proportion to their income=in misura più che proporzionale al loro reddito
high wages=salari alti; no society can be happy=nessuna società può essere felice; most of its members=la maggior parte dei suoi membri; poor and miserable=povera e infelice; a dark side=un lato oscuro; the division of labor=la divisione del lavoro; spends his whole life=passa tutta la vita; the same few simple operations=le stesse poche operazioni semplici; as ignorant as it is possible=ignorante quanto è possibile; a human being=un essere umano; cheap public schools=scuole pubbliche poco costose; the children of the poor=i figli dei poveri; read, write, and count=leggere, scrivere e contare
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: 'The Real Adam Smith',
      titleIt: 'Il vero Adam Smith',
      body: `
Adam Smith is often called the father of modern economics, and his portrait has appeared on British banknotes. | Adam Smith è spesso chiamato il padre dell'economia moderna, e il suo ritratto è comparso sulle banconote britanniche.
Yet he is also one of the most misunderstood thinkers in history. | Eppure è anche uno dei pensatori più fraintesi della storia.
Politicians and business leaders have often used him to defend the idea that greed is good and that governments should never interfere with markets. | Politici e dirigenti d'azienda lo hanno spesso usato per difendere l'idea che l'avidità sia una cosa buona e che i governi non debbano mai intervenire nei mercati.
Smith himself would probably have been surprised by this picture. | Smith stesso sarebbe probabilmente rimasto sorpreso da questo ritratto.

In the nineteenth century, some German scholars spoke of the "Adam Smith problem." | Nell'Ottocento alcuni studiosi tedeschi parlarono del «problema di Adam Smith».
How could the same man write one book based on sympathy and another based on self-interest? | Come poteva lo stesso uomo scrivere un libro basato sulla simpatia e un altro basato sull'interesse personale?
Today most experts believe that there is no real contradiction. | Oggi la maggior parte degli esperti pensa che non ci sia una vera contraddizione.
The Theory of Moral Sentiments describes the whole of human nature, while The Wealth of Nations studies one particular area of life, the economy, where self-interest plays a larger role. | La Teoria dei sentimenti morali descrive la natura umana nel suo insieme, mentre La ricchezza delle nazioni studia un ambito particolare della vita, l'economia, dove l'interesse personale ha un ruolo maggiore.
For Smith, markets work well only among people who already respect justice, keep their promises, and care about the opinion of others. | Per Smith i mercati funzionano bene solo tra persone che già rispettano la giustizia, mantengono le promesse e tengono all'opinione degli altri.

What united both books was a belief in what he called natural liberty. | Ciò che univa i due libri era la fiducia in quella che lui chiamava libertà naturale.
He thought that ordinary people, if they are free and protected by fair laws, generally know their own situation better than any minister. | Pensava che la gente comune, se è libera e protetta da leggi giuste, in genere conosce la propria situazione meglio di qualsiasi ministro.
He was against privileges for the powerful, against slavery, and against wars fought for trade. | Era contrario ai privilegi dei potenti, alla schiavitù e alle guerre combattute per il commercio.
Read carefully, Smith is less a prophet of capitalism than a moral philosopher who wanted a society that was both prosperous and decent. | Letto con attenzione, Smith è meno un profeta del capitalismo che un filosofo morale che voleva una società insieme prospera e onesta.
`,
      glossary: `
the real Adam Smith=il vero Adam Smith; the father of modern economics=il padre dell'economia moderna; his portrait has appeared=il suo ritratto è comparso; British banknotes=banconote britanniche; one of the most misunderstood thinkers=uno dei pensatori più fraintesi; business leaders=dirigenti d'azienda; greed is good=l'avidità è una cosa buona; interfere with markets=intervenire nei mercati; Smith himself=Smith stesso; would probably have been surprised=sarebbe probabilmente rimasto sorpreso; this picture=questo ritratto
in the nineteenth century=nell'Ottocento; German scholars=studiosi tedeschi; spoke of=parlarono di; the Adam Smith problem=il problema di Adam Smith; based on sympathy=basato sulla simpatia; based on self-interest=basato sull'interesse personale; no real contradiction=nessuna vera contraddizione; The Theory of Moral Sentiments=Teoria dei sentimenti morali (1759); the whole of human nature=la natura umana nel suo insieme; The Wealth of Nations=La ricchezza delle nazioni (1776); one particular area of life=un ambito particolare della vita; plays a larger role=ha un ruolo maggiore; keep their promises=mantengono le promesse; care about the opinion of others=tengono all'opinione degli altri
what united both books=ciò che univa i due libri; a belief in=la fiducia in; natural liberty=libertà naturale; ordinary people=la gente comune; protected by fair laws=protetta da leggi giuste; their own situation=la propria situazione; better than any minister=meglio di qualsiasi ministro; privileges for the powerful=privilegi dei potenti; wars fought for trade=guerre combattute per il commercio; read carefully=letto con attenzione; less a prophet of capitalism than a moral philosopher=meno un profeta del capitalismo che un filosofo morale; both prosperous and decent=insieme prospera e onesta
`,
    },
  ]),
};
