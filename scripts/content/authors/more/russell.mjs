// Bertrand Russell, approfondimento (2026-12-13): il paradosso e la teoria delle descrizioni, la pace,
// e la spiegazione di cinque opere. Russell è protetto in Italia fino al 2040: solo testi scritti da noi,
// con al massimo qualche parola citata. Testi B2.
import { withGlossaries } from '../glossary.mjs';

const WORDS = `
Russell=Russell (cognome); Russell's=di Russell; Bertrand=Bertrand (nome)
alan=Alan (nome); albert=Albert (nome); alfred=Alfred (nome); barnes=Barnes (cognome); brown=marrone; buddha=Buddha; caesar=Cesare; christ=Cristo; einstein=Einstein (cognome); frege=Frege (cognome); gottlob=Gottlob (nome); gödel=Gödel (cognome); isaac=Isaac (nome); jean-paul=Jean-Paul (nome); john=John (nome); julius=Giulio; kurt=Kurt (nome); ludwig=Ludwig (nome); mill=Mill (cognome); mill's=di Mill; newton=Newton (cognome); principia=Principia (latino: principi); mathematica=Mathematica (latino: della matematica); pugwash=Pugwash (paese del Canada); russell-einstein=Russell-Einstein; sartre=Sartre (cognome); stuart=Stuart (secondo nome); trinity=Trinity (Trinity College); turing=Turing (cognome); whitehead=Whitehead (cognome); wittgenstein=Wittgenstein (cognome); york=York (New York); vietnam=Vietnam; nobel=Nobel; renaissance=Rinascimento; notes=osserva; volume=volume; cell=cella; sheet=foglio; cart=carretto; cost=spese; carry=portare; stars=stelle; lower=inferiore; sin=colpa (sense of sin: senso di colpa); levels=livelli; periods=periodi; fed=nutrito; neck=collo; cat=gatto; cats=gatti
`;

export default withGlossaries(WORDS, [
  {
    slug: 'paradox',
    level: 'B2',
    title: 'The Paradox and the King of France',
    titleIt: 'Il paradosso e il re di Francia',
    body: `
In the spring of 1901, while he was trying to show that all of mathematics rests on logic, Russell discovered a contradiction that shook the foundations of the subject. | Nella primavera del 1901, mentre cercava di dimostrare che tutta la matematica si fonda sulla logica, Russell scoprì una contraddizione che scosse le fondamenta della disciplina.
It concerns sets, or collections of things. | Riguarda gli insiemi, cioè le collezioni di cose.
Some sets are not members of themselves: the set of all cats is not a cat. | Alcuni insiemi non sono elementi di se stessi: l'insieme di tutti i gatti non è un gatto.
Others seem to be members of themselves: the set of all things that are not cats is itself not a cat, so it belongs to itself. | Altri sembrano essere elementi di se stessi: l'insieme di tutte le cose che non sono gatti non è a sua volta un gatto, quindi appartiene a se stesso.
Now imagine the set of all sets that are not members of themselves. | Ora immaginiamo l'insieme di tutti gli insiemi che non sono elementi di se stessi.
Is it a member of itself? | È elemento di se stesso?
If it is, then it is not; and if it is not, then it is. | Se lo è, allora non lo è; e se non lo è, allora lo è.

Russell later explained the problem with a simpler image. | Più tardi Russell spiegò il problema con un'immagine più semplice.
In a village, the barber shaves all the men who do not shave themselves, and only them. | In un villaggio il barbiere rade tutti gli uomini che non si radono da soli, e solo loro.
Who shaves the barber? | Chi rade il barbiere?
If he shaves himself, he breaks the rule, and if he does not, the rule says that he must. | Se si rade da solo viola la regola, e se non lo fa, la regola dice che deve farlo.

In June 1902, Russell described the paradox in a letter to the German logician Gottlob Frege, whose great work on the foundations of arithmetic was about to be printed. | Nel giugno del 1902 Russell descrisse il paradosso in una lettera al logico tedesco Gottlob Frege, la cui grande opera sui fondamenti dell'aritmetica stava per andare in stampa.
Frege immediately understood that his whole system was in danger, and he added an appendix admitting the problem. | Frege capì subito che tutto il suo sistema era in pericolo, e aggiunse un'appendice in cui ammetteva il problema.
Russell always admired the honesty with which Frege accepted the collapse of years of work. | Russell ammirò sempre l'onestà con cui Frege accettò il crollo di anni di lavoro.
His own solution, the theory of types, divides objects into levels, so that a set can contain only things of a lower level and can never talk about itself. | La sua soluzione, la teoria dei tipi, divide gli oggetti in livelli, così che un insieme può contenere solo cose di livello inferiore e non può mai parlare di se stesso.

Russell's second great discovery concerns language. | La seconda grande scoperta di Russell riguarda il linguaggio.
In a famous article of 1905, he asked what we mean by phrases such as "the present King of France," which seem to refer to something that does not exist. | In un famoso articolo del 1905 si chiese che cosa intendiamo con espressioni come «l'attuale re di Francia», che sembrano riferirsi a qualcosa che non esiste.
His answer, the theory of descriptions, shows that the grammar of a sentence can hide its real logical form. | La sua risposta, la teoria delle descrizioni, mostra che la grammatica di una frase può nascondere la sua vera forma logica.
The idea that many philosophical problems come from the misleading surface of language became the starting point of analytic philosophy, and it deeply influenced his brilliant student Ludwig Wittgenstein. | L'idea che molti problemi filosofici nascano dalla superficie ingannevole del linguaggio diventò il punto di partenza della filosofia analitica, e influenzò profondamente il suo brillante allievo Ludwig Wittgenstein.
`,
    glossary: `
the paradox=il paradosso; the King of France=il re di Francia; in the spring of 1901=nella primavera del 1901; rests on logic=si fonda sulla logica; shook the foundations=scosse le fondamenta; the subject=la disciplina; sets=insiemi; collections of things=collezioni di cose; members of themselves=elementi di se stessi; the set of all cats=l'insieme di tutti i gatti; is itself not a cat=non è a sua volta un gatto; belongs to itself=appartiene a se stesso; member=elemento, membro; a member of itself=elemento di se stesso; then it is not=allora non lo è
a simpler image=un'immagine più semplice; the barber=il barbiere; shaves=rade; do not shave themselves=non si radono da soli; only them=solo loro; shaves himself=si rade da solo; breaks the rule=viola la regola; the rule says that he must=la regola dice che deve farlo
in June 1902=nel giugno del 1902; German logician=logico tedesco; Gottlob Frege=Gottlob Frege (logico tedesco); great work=grande opera; the foundations of arithmetic=i fondamenti dell'aritmetica; was about to be printed=stava per andare in stampa; immediately understood=capì subito; whole system=tutto il suo sistema; in danger=in pericolo; added an appendix=aggiunse un'appendice; admitting the problem=in cui ammetteva il problema; the collapse of years of work=il crollo di anni di lavoro; his own solution=la sua soluzione; the theory of types=la teoria dei tipi; divides objects into levels=divide gli oggetti in livelli; of a lower level=di livello inferiore; talk about itself=parlare di se stesso
second great discovery=seconda grande scoperta; a famous article of 1905=un famoso articolo del 1905; what we mean by=che cosa intendiamo con; the present King of France=l'attuale re di Francia; refer to=riferirsi a; does not exist=non esiste; the theory of descriptions=la teoria delle descrizioni; the grammar of a sentence=la grammatica di una frase; real logical form=vera forma logica; philosophical problems=problemi filosofici; misleading surface=superficie ingannevole; the starting point=il punto di partenza; analytic philosophy=filosofia analitica; brilliant student=brillante allievo; Ludwig Wittgenstein=Ludwig Wittgenstein (filosofo austriaco)
`,
  },
  {
    slug: 'principia',
    level: 'B2',
    work: true,
    title: 'Principia Mathematica',
    titleIt: 'I Principia Mathematica',
    body: `
Principia Mathematica, written by Russell together with his former teacher Alfred North Whitehead, is one of the most ambitious books ever attempted. | I Principia Mathematica, scritti da Russell insieme al suo ex professore Alfred North Whitehead, sono uno dei libri più ambiziosi mai tentati.
Its aim was to prove that the whole of mathematics can be derived from a few logical principles, using a special symbolic language instead of words. | Il loro scopo era dimostrare che tutta la matematica si può ricavare da pochi principi logici, usando uno speciale linguaggio simbolico invece delle parole.
The title, in Latin, recalls the Mathematical Principles of Natural Philosophy, the masterpiece in which Isaac Newton had explained the laws of motion. | Il titolo, in latino, richiama i Principi matematici della filosofia naturale, il capolavoro in cui Isaac Newton aveva spiegato le leggi del moto.

The two authors worked on it for about ten years. | I due autori ci lavorarono per circa dieci anni.
Russell later wrote that for long periods he spent every day staring at a blank sheet of paper, unable to solve a single problem, and that his intellect never fully recovered from the strain. | Russell scrisse più tardi che per lunghi periodi passava ogni giornata a fissare un foglio bianco, senza riuscire a risolvere un solo problema, e che il suo intelletto non si riprese mai del tutto da quello sforzo.
The manuscript was so large that they had to hire an old horse-drawn carriage to carry it to the publisher. | Il manoscritto era così voluminoso che dovettero noleggiare una vecchia carrozza a cavalli per portarlo all'editore.
The publisher expected to lose money, so the two authors had to contribute fifty pounds each to the cost of printing. | L'editore prevedeva di perdere denaro, così i due autori dovettero contribuire con cinquanta sterline a testa alle spese di stampa.

The three volumes appeared between 1910 and 1913. | I tre volumi uscirono tra il 1910 e il 1913.
They are almost entirely made of symbols, and the proof that one plus one equals two is completed only in the second volume. | Sono fatti quasi interamente di simboli, e la dimostrazione che uno più uno fa due si completa solo nel secondo volume.
After it, the authors added a dry comment, observing that the result is occasionally useful. | Dopo di essa gli autori aggiunsero un commento asciutto, osservando che il risultato è utile di tanto in tanto.
A fourth volume on geometry was planned, but it was never finished. | Era previsto un quarto volume sulla geometria, ma non fu mai finito.

Very few people have ever read the whole work, but its influence was enormous. | Pochissime persone hanno letto tutta l'opera, ma la sua influenza fu enorme.
It showed how mathematical reasoning could be written in a completely precise language, an idea that later helped Alan Turing and others to create the theory of computers and computer programs. | Mostrò come il ragionamento matematico si potesse scrivere in un linguaggio del tutto preciso, un'idea che più tardi aiutò Alan Turing e altri a creare la teoria dei computer e dei programmi.
In 1931, however, the young Austrian logician Kurt Gödel proved that no consistent system of this kind can ever prove all the truths of arithmetic. | Nel 1931, però, il giovane logico austriaco Kurt Gödel dimostrò che nessun sistema coerente di questo tipo può mai dimostrare tutte le verità dell'aritmetica.
His famous article even mentions Principia Mathematica in its title. | Il suo famoso articolo cita perfino i Principia Mathematica nel titolo.
Russell's great dream of a complete and certain foundation for mathematics was impossible, but the attempt changed logic forever. | Il grande sogno di Russell, un fondamento completo e certo per la matematica, era impossibile, ma il tentativo cambiò per sempre la logica.
`,
    glossary: `
Principia Mathematica=Principia Mathematica (Principi della matematica); together with=insieme a; his former teacher=il suo ex professore; Alfred North Whitehead=Alfred North Whitehead (matematico e filosofo inglese); the most ambitious books=i libri più ambiziosi; ever attempted=mai tentati; the whole of mathematics=tutta la matematica; can be derived from=si può ricavare da; a few logical principles=pochi principi logici; a special symbolic language=uno speciale linguaggio simbolico; instead of words=invece delle parole; in Latin=in latino; recalls=richiama; Mathematical Principles of Natural Philosophy=Principi matematici della filosofia naturale (di Newton, 1687); Isaac Newton=Isaac Newton (scienziato inglese); the laws of motion=le leggi del moto
worked on it=ci lavorarono; for about ten years=per circa dieci anni; for long periods=per lunghi periodi; staring at a blank sheet of paper=a fissare un foglio bianco; unable to solve a single problem=senza riuscire a risolvere un solo problema; never fully recovered=non si riprese mai del tutto; from the strain=da quello sforzo; so large that=così voluminoso che; hire an old horse-drawn carriage=noleggiare una vecchia carrozza a cavalli; horse-drawn=a cavalli; carry it to the publisher=per portarlo all'editore; expected to lose money=prevedeva di perdere denaro; contribute fifty pounds each=contribuire con cinquanta sterline a testa; the cost of printing=le spese di stampa
three volumes=tre volumi; between 1910 and 1913=tra il 1910 e il 1913; almost entirely made of symbols=fatti quasi interamente di simboli; one plus one equals two=uno più uno fa due; is completed only=si completa solo; the second volume=il secondo volume; a dry comment=un commento asciutto; occasionally useful=utile di tanto in tanto; a fourth volume=un quarto volume; was planned=era previsto; was never finished=non fu mai finito
very few people=pochissime persone; the whole work=tutta l'opera; mathematical reasoning=il ragionamento matematico; completely precise=del tutto preciso; Alan Turing=Alan Turing (matematico inglese); computer programs=programmi per computer; the young Austrian logician=il giovane logico austriaco; Kurt Gödel=Kurt Gödel (logico austriaco); no system of this kind=nessun sistema di questo tipo; all the truths of arithmetic=tutte le verità dell'aritmetica; in its title=nel titolo; a complete and certain foundation=un fondamento completo e certo; changed logic forever=cambiò per sempre la logica
`,
  },
  {
    slug: 'problems',
    level: 'B2',
    work: true,
    title: 'The Problems of Philosophy',
    titleIt: 'I problemi della filosofia',
    body: `
The Problems of Philosophy was written in 1911 for a popular series of cheap books, and Russell, half joking, called it his shilling shocker. | I problemi della filosofia fu scritto nel 1911 per una collana divulgativa di libri economici, e Russell, mezzo scherzando, lo chiamava il suo romanzetto da uno scellino.
It is short, clear, and still one of the most read introductions to philosophy in English. | È breve, chiaro, e ancora una delle introduzioni alla filosofia più lette in inglese.

The first chapter begins with a simple question: is there any knowledge so certain that no reasonable person could doubt it? | Il primo capitolo comincia con una domanda semplice: esiste una conoscenza così certa che nessuna persona ragionevole potrebbe dubitarne?
Russell looks at the table on which he is writing. | Russell guarda il tavolo su cui sta scrivendo.
It seems brown and shiny, smooth and hard, but its color changes with the light and with the position of the observer, and its shape looks different from every angle. | Sembra marrone e lucido, liscio e duro, ma il suo colore cambia con la luce e con la posizione di chi guarda, e la sua forma appare diversa da ogni angolazione.
What we directly experience, he concludes, is not the table itself, but what he calls sense-data: colors, shapes, and sensations. | Ciò che sperimentiamo direttamente, conclude, non è il tavolo in sé, ma quelli che chiama dati sensoriali: colori, forme e sensazioni.
We cannot strictly prove that a real table exists behind them, but this is the simplest explanation of our experience, and instinct leads us to believe it. | Non possiamo dimostrare in senso stretto che dietro di essi esista un tavolo reale, ma questa è la spiegazione più semplice della nostra esperienza, e l'istinto ci porta a crederci.

Russell then distinguishes two kinds of knowledge. | Russell distingue poi due tipi di conoscenza.
Knowledge by acquaintance is direct, like our knowledge of a color we are seeing, while knowledge by description is indirect, like our knowledge of Julius Caesar, whom we know only through descriptions. | La conoscenza diretta è immediata, come la conoscenza di un colore che stiamo vedendo, mentre la conoscenza per descrizione è indiretta, come la nostra conoscenza di Giulio Cesare, che conosciamo solo attraverso descrizioni.

The chapter on induction contains a famous and slightly cruel example. | Il capitolo sull'induzione contiene un esempio famoso e un po' crudele.
A chicken is fed every day by the farmer, and it naturally expects to be fed again tomorrow. | Un pollo viene nutrito ogni giorno dal contadino, e naturalmente si aspetta di essere nutrito anche domani.
But one day the farmer comes and wrings its neck instead. | Ma un giorno il contadino arriva e invece gli tira il collo.
Russell's point is that past regularity does not guarantee the future, a problem he inherited from Hume. | Il punto di Russell è che la regolarità del passato non garantisce il futuro, un problema che aveva ereditato da Hume.

The last chapter asks what philosophy is good for, if it rarely gives definite answers. | L'ultimo capitolo si chiede a che cosa serva la filosofia, se dà raramente risposte definitive.
Russell answers that its value lies largely in its uncertainty. | Russell risponde che il suo valore sta in gran parte nella sua incertezza.
A person who has never studied philosophy lives in a prison of common sense, habits, and the prejudices of his time and country. | Una persona che non ha mai studiato filosofia vive nella prigione del senso comune, delle abitudini e dei pregiudizi del suo tempo e del suo paese.
Philosophy may not tell us which answers are true, but it shows us many possibilities we had never imagined, and so it makes our world larger and our minds freer. | La filosofia forse non ci dice quali risposte siano vere, ma ci mostra molte possibilità che non avevamo mai immaginato, e così rende più grande il nostro mondo e più libera la nostra mente.
`,
    glossary: `
The Problems of Philosophy=I problemi della filosofia; a popular series=una collana divulgativa; cheap books=libri economici; half joking=mezzo scherzando; shilling shocker=romanzetto da uno scellino; shilling=scellino (moneta inglese); shocker=romanzetto sensazionale; short, clear=breve, chiaro; most read introductions=introduzioni più lette; in English=in inglese
the first chapter=il primo capitolo; begins with=comincia con; so certain that=così certa che; no reasonable person=nessuna persona ragionevole; could doubt it=potrebbe dubitarne; the table on which he is writing=il tavolo su cui sta scrivendo; brown and shiny=marrone e lucido; smooth and hard=liscio e duro; changes with the light=cambia con la luce; the position of the observer=la posizione di chi guarda; from every angle=da ogni angolazione; directly experience=sperimentiamo direttamente; the table itself=il tavolo in sé; sense-data=dati sensoriali; strictly prove=dimostrare in senso stretto; the simplest explanation=la spiegazione più semplice; instinct leads us=l'istinto ci porta
two kinds of knowledge=due tipi di conoscenza; knowledge by acquaintance=conoscenza diretta (per familiarità); acquaintance=familiarità, conoscenza diretta; we are seeing=stiamo vedendo; knowledge by description=conoscenza per descrizione; Julius Caesar=Giulio Cesare; only through descriptions=solo attraverso descrizioni
the chapter on induction=il capitolo sull'induzione; slightly cruel=un po' crudele; is fed every day=viene nutrito ogni giorno; the farmer=il contadino; expects to be fed again=si aspetta di essere nutrito anche; wrings its neck=gli tira il collo; instead=invece; Russell's point=il punto di Russell; past regularity=la regolarità del passato; does not guarantee=non garantisce; inherited from Hume=aveva ereditato da Hume; Hume=Hume (filosofo scozzese)
the last chapter=l'ultimo capitolo; what philosophy is good for=a che cosa serva la filosofia; definite answers=risposte definitive; its value lies=il suo valore sta; largely=in gran parte; uncertainty=incertezza; a prison of common sense=la prigione del senso comune; the prejudices of his time and country=i pregiudizi del suo tempo e del suo paese; may not tell us=forse non ci dice; had never imagined=non avevamo mai immaginato; our minds freer=la nostra mente più libera
`,
  },
  {
    slug: 'history',
    level: 'B2',
    work: true,
    title: 'A History of Western Philosophy',
    titleIt: 'La Storia della filosofia occidentale',
    body: `
A History of Western Philosophy was born from a difficult moment in Russell's life. | La Storia della filosofia occidentale nacque da un momento difficile della vita di Russell.
In 1940 he was offered a position at the City College of New York, but a judge canceled the appointment after a public campaign that accused him of immorality, because of his liberal ideas on sex and marriage. | Nel 1940 gli fu offerto un posto al City College di New York, ma un giudice annullò la nomina dopo una campagna pubblica che lo accusava di immoralità, a causa delle sue idee liberali sul sesso e sul matrimonio.
Without a job, and with a family to support, he accepted an offer from the art collector Albert Barnes to give lectures on the history of philosophy at his foundation in Pennsylvania. | Senza lavoro e con una famiglia da mantenere, accettò l'offerta del collezionista d'arte Albert Barnes di tenere lezioni di storia della filosofia nella sua fondazione in Pennsylvania.
Barnes later fired him, but Russell sued him and won, and the lectures became the basis of the book. | Barnes più tardi lo licenziò, ma Russell gli fece causa e vinse, e le lezioni diventarono la base del libro.

The book, published in 1945, is divided into three parts: ancient philosophy, the Catholic philosophy of the Middle Ages, and modern philosophy from the Renaissance to Russell's own time. | Il libro, pubblicato nel 1945, è diviso in tre parti: la filosofia antica, la filosofia cattolica del Medioevo e la filosofia moderna dal Rinascimento ai tempi di Russell.
Its originality lies in its approach. | La sua originalità sta nel suo approccio.
Russell presents philosophers not as isolated geniuses, but as products of their society, and he explains how their ideas were shaped by politics, religion, and economics. | Russell presenta i filosofi non come geni isolati, ma come prodotti della loro società, e spiega come le loro idee siano state influenzate dalla politica, dalla religione e dall'economia.
Plato, for example, is connected with the aristocratic politics of Athens, and Locke with the rise of the English middle class. | Platone, per esempio, è collegato alla politica aristocratica di Atene, e Locke all'ascesa della borghesia inglese.

The book is also full of personal opinions, often witty and sometimes unfair. | Il libro è anche pieno di opinioni personali, spesso argute e a volte ingiuste.
Russell admires the clarity of the British empiricists and the courage of the early Greek scientists, but he is very harsh with philosophers he considers obscure or dangerous, such as Hegel and Nietzsche. | Russell ammira la chiarezza degli empiristi britannici e il coraggio dei primi scienziati greci, ma è molto severo con i filosofi che considera oscuri o pericolosi, come Hegel e Nietzsche.
He even imagines a conversation between Nietzsche and the Buddha, in which his own sympathy clearly goes to the Buddha. | Immagina perfino una conversazione tra Nietzsche e il Buddha, in cui la sua simpatia va chiaramente al Buddha.
Many experts complained that his chapters on some thinkers were superficial, and that he judged the past by the standards of modern science. | Molti esperti si lamentarono che i suoi capitoli su alcuni pensatori fossero superficiali, e che giudicasse il passato con i criteri della scienza moderna.

Readers, however, loved it. | I lettori, però, lo adorarono.
The book became an international bestseller, and its earnings gave Russell financial security for the rest of his life. | Il libro diventò un successo internazionale, e i suoi guadagni diedero a Russell una sicurezza economica per il resto della vita.
In 1950, he received the Nobel Prize in Literature for his varied and significant writings in defense of humanitarian ideals and freedom of thought. | Nel 1950 ricevette il premio Nobel per la letteratura per i suoi scritti vari e significativi in difesa degli ideali umanitari e della libertà di pensiero.
`,
    glossary: `
A History of Western Philosophy=Storia della filosofia occidentale; was born from=nacque da; a difficult moment=un momento difficile; in Russell's life=della vita di Russell; was offered a position=gli fu offerto un posto; City College of New York=City College di New York (università pubblica); a judge canceled the appointment=un giudice annullò la nomina; a public campaign=una campagna pubblica; accused him of immorality=lo accusava di immoralità; because of=a causa di; liberal ideas on sex and marriage=idee liberali sul sesso e sul matrimonio; without a job=senza lavoro; a family to support=una famiglia da mantenere; accepted an offer=accettò l'offerta; art collector=collezionista d'arte; Albert Barnes=Albert Barnes (collezionista americano); give lectures=tenere lezioni; his foundation=la sua fondazione; Pennsylvania=Pennsylvania (Stato americano); fired him=lo licenziò; sued him and won=gli fece causa e vinse; the basis of the book=la base del libro
divided into three parts=diviso in tre parti; ancient philosophy=la filosofia antica; the Catholic philosophy=la filosofia cattolica; the Middle Ages=il Medioevo; modern philosophy=la filosofia moderna; the Renaissance=il Rinascimento; Russell's own time=i tempi di Russell; its originality lies in=la sua originalità sta in; its approach=il suo approccio; isolated geniuses=geni isolati; products of their society=prodotti della loro società; were shaped by=sono state influenzate da; Plato=Platone; is connected with=è collegato a; the aristocratic politics of Athens=la politica aristocratica di Atene; Athens=Atene; Locke=Locke (filosofo inglese); the rise of the English middle class=l'ascesa della borghesia inglese; middle class=borghesia, classe media
full of personal opinions=pieno di opinioni personali; witty=arguto; sometimes unfair=a volte ingiuste; the clarity=la chiarezza; British empiricists=empiristi britannici; the early Greek scientists=i primi scienziati greci; very harsh with=molto severo con; obscure or dangerous=oscuri o pericolosi; Hegel=Hegel (filosofo tedesco); Nietzsche=Nietzsche (filosofo tedesco); the Buddha=il Buddha; his own sympathy=la sua simpatia; clearly goes to=va chiaramente a; experts complained=gli esperti si lamentarono; some thinkers=alcuni pensatori; superficial=superficiali; judged the past=giudicasse il passato; by the standards of modern science=con i criteri della scienza moderna
loved it=lo adorarono; an international bestseller=un successo internazionale; its earnings=i suoi guadagni; financial security=sicurezza economica; for the rest of his life=per il resto della vita; the Nobel Prize in Literature=il premio Nobel per la letteratura; varied and significant writings=scritti vari e significativi; in defense of=in difesa di; humanitarian ideals=ideali umanitari; freedom of thought=libertà di pensiero
`,
  },
  {
    slug: 'not-a-christian',
    level: 'B2',
    work: true,
    title: 'Why I Am Not a Christian',
    titleIt: 'Perché non sono cristiano',
    body: `
Why I Am Not a Christian was a lecture that Russell gave in London on March 6, 1927, to a society of free thinkers. | Perché non sono cristiano fu una conferenza che Russell tenne a Londra il 6 marzo 1927 davanti a un'associazione di liberi pensatori.
It was printed as a small pamphlet the same year, and in 1957 it gave its title to a collection of his essays on religion, which caused scandal in many countries. | Fu stampata come opuscolo lo stesso anno, e nel 1957 diede il titolo a una raccolta dei suoi saggi sulla religione, che fece scandalo in molti paesi.

Russell begins by examining the traditional arguments for the existence of God. | Russell comincia esaminando gli argomenti tradizionali sull'esistenza di Dio.
The first is the argument of the first cause: everything has a cause, so there must be a first cause, which is God. | Il primo è l'argomento della causa prima: tutto ha una causa, quindi deve esserci una causa prima, che è Dio.
Russell tells that as a young man he accepted this argument until he read a sentence in the Autobiography of John Stuart Mill, his godfather. | Russell racconta che da giovane accettava questo argomento, finché non lesse una frase nell'Autobiografia di John Stuart Mill, il suo padrino.
Mill's father had taught him that the question "Who made me?" has no answer, because it immediately leads to the next question: "Who made God?" | Il padre di Mill gli aveva insegnato che la domanda «Chi mi ha creato?» non ha risposta, perché porta subito alla domanda successiva: «Chi ha creato Dio?».
If everything must have a cause, Russell observes, then God must have a cause too, and if something can exist without a cause, it might just as well be the world. | Se tutto deve avere una causa, osserva Russell, allora anche Dio deve avere una causa, e se qualcosa può esistere senza causa, potrebbe benissimo essere il mondo.

He then discusses the argument from design and the moral argument, and he finds both weak. | Poi discute l'argomento del disegno e l'argomento morale, e li trova entrambi deboli.
In the second part, he turns to the figure of Christ. | Nella seconda parte si occupa della figura di Cristo.
He admires some of his teachings, such as turning the other cheek, although he notes that few Christians actually follow them. | Ammira alcuni suoi insegnamenti, come porgere l'altra guancia, anche se osserva che pochi cristiani li seguono davvero.
But he criticizes the belief in eternal punishment in hell, which he considers incompatible with real kindness. | Ma critica la fede nella punizione eterna all'inferno, che considera incompatibile con la vera bontà.

His conclusion is that religion is based mainly on fear: fear of the unknown, fear of defeat, and fear of death. | La sua conclusione è che la religione si basa soprattutto sulla paura: paura dell'ignoto, paura della sconfitta e paura della morte.
Science, he argues, can help us to overcome this fear and to look at the world frankly, building a better life with our own intelligence. | La scienza, sostiene, può aiutarci a superare questa paura e a guardare il mondo con franchezza, costruendo una vita migliore con la nostra intelligenza.

Years later, in an article written in 1952, Russell invented a famous comparison. | Anni dopo, in un articolo scritto nel 1952, Russell inventò un paragone famoso.
If he claimed that a small china teapot was orbiting the sun between the Earth and Mars, too small to be seen even by the most powerful telescopes, nobody could prove him wrong. | Se affermasse che una piccola teiera di porcellana gira intorno al sole tra la Terra e Marte, troppo piccola per essere vista anche dai telescopi più potenti, nessuno potrebbe dimostrare che ha torto.
But it would be absurd to say that, for this reason, people should believe in the teapot. | Ma sarebbe assurdo dire che, per questo motivo, la gente dovrebbe credere alla teiera.
The burden of proof, he concluded, lies with those who make a claim, not with those who doubt it. | L'onere della prova, concluse, spetta a chi fa un'affermazione, non a chi ne dubita.
Strictly speaking, Russell called himself an agnostic, because he could not prove that God does not exist, but in practice he lived as an atheist. | In senso stretto Russell si definiva agnostico, perché non poteva dimostrare che Dio non esiste, ma in pratica viveva da ateo.
`,
    glossary: `
Why I Am Not a Christian=Perché non sono cristiano; a lecture=una conferenza; on March 6, 1927=il 6 marzo 1927; a society of free thinkers=un'associazione di liberi pensatori; free thinkers=liberi pensatori; was printed as a small pamphlet=fu stampata come opuscolo; the same year=lo stesso anno; gave its title to=diede il titolo a; a collection of his essays=una raccolta dei suoi saggi; caused scandal=fece scandalo; in many countries=in molti paesi
begins by examining=comincia esaminando; the traditional arguments=gli argomenti tradizionali; the existence of God=l'esistenza di Dio; the argument of the first cause=l'argomento della causa prima; the first cause=la causa prima; as a young man=da giovane; John Stuart Mill=John Stuart Mill (filosofo inglese); his godfather=il suo padrino; Mill's father=il padre di Mill; who made me=chi mi ha creato; has no answer=non ha risposta; immediately leads to=porta subito a; the next question=la domanda successiva; who made God=chi ha creato Dio; without a cause=senza causa; might just as well be=potrebbe benissimo essere
the argument from design=l'argomento del disegno; the moral argument=l'argomento morale; finds both weak=li trova entrambi deboli; turns to=si occupa di; the figure of Christ=la figura di Cristo; some of his teachings=alcuni suoi insegnamenti; turning the other cheek=porgere l'altra guancia; few Christians=pochi cristiani; actually follow them=li seguono davvero; eternal punishment in hell=la punizione eterna all'inferno; incompatible with=incompatibile con; real kindness=la vera bontà
is based mainly on fear=si basa soprattutto sulla paura; fear of the unknown=paura dell'ignoto; fear of defeat=paura della sconfitta; fear of death=paura della morte; to overcome this fear=a superare questa paura; to look at the world frankly=a guardare il mondo con franchezza; with our own intelligence=con la nostra intelligenza
years later=anni dopo; written in 1952=scritto nel 1952; a famous comparison=un paragone famoso; a small china teapot=una piccola teiera di porcellana; china=porcellana; teapot=teiera; was orbiting the sun=gira intorno al sole; the Earth and Mars=la Terra e Marte; Mars=Marte; too small to be seen=troppo piccola per essere vista; the most powerful telescopes=i telescopi più potenti; prove him wrong=dimostrare che ha torto; believe in the teapot=credere alla teiera; the burden of proof=l'onere della prova; lies with=spetta a; make a claim=fa un'affermazione; strictly speaking=in senso stretto; an agnostic=agnostico; in practice=in pratica; lived as an atheist=viveva da ateo
`,
  },
  {
    slug: 'conquest-of-happiness',
    level: 'B2',
    work: true,
    title: 'The Conquest of Happiness',
    titleIt: 'La conquista della felicità',
    body: `
The Conquest of Happiness, published in 1930, is a book of practical advice, written not for philosophers but for ordinary people who are unhappy without knowing exactly why. | La conquista della felicità, pubblicata nel 1930, è un libro di consigli pratici, scritto non per i filosofi ma per le persone comuni che sono infelici senza sapere esattamente perché.
Russell speaks from experience. | Russell parla per esperienza.
He tells the reader that as a teenager he hated life and often thought of suicide, but that he was held back by the desire to learn more mathematics. | Racconta al lettore che da adolescente odiava la vita e pensava spesso al suicidio, ma che lo trattenne il desiderio di imparare più matematica.
With age, he says, he has learned to enjoy life more and more, mainly by thinking less about himself. | Con l'età, dice, ha imparato a godersi la vita sempre di più, soprattutto pensando meno a se stesso.

The first part of the book describes the causes of unhappiness. | La prima parte del libro descrive le cause dell'infelicità.
Among them are competition, which turns life into a race for success; boredom, which drives people to look for ever stronger excitement; and envy, which prevents us from enjoying what we have. | Tra queste ci sono la competizione, che trasforma la vita in una corsa al successo; la noia, che spinge le persone a cercare emozioni sempre più forti; e l'invidia, che ci impedisce di goderci ciò che abbiamo.
He also discusses the sense of sin taught in childhood, the fear of public opinion, and what he calls persecution mania, the belief that everyone is against us. | Parla anche del senso di colpa insegnato nell'infanzia, della paura dell'opinione pubblica e di quella che chiama mania di persecuzione, la convinzione che tutti siano contro di noi.

Some of his advice is surprisingly modern. | Alcuni suoi consigli sono sorprendentemente moderni.
He argues that a certain ability to bear boredom is necessary for a happy life, because all great achievements require long periods of quiet and monotonous work. | Sostiene che una certa capacità di sopportare la noia è necessaria per una vita felice, perché tutte le grandi imprese richiedono lunghi periodi di lavoro tranquillo e monotono.
Children, he suggests, should not be constantly entertained, but should learn to enjoy simple things. | I bambini, suggerisce, non dovrebbero essere intrattenuti di continuo, ma dovrebbero imparare a godere delle cose semplici.
When we are worried, he recommends thinking seriously about the worst thing that could happen, accepting it, and then discovering that it is not so terrible after all. | Quando siamo preoccupati, raccomanda di pensare seriamente alla cosa peggiore che potrebbe succedere, di accettarla, e poi di scoprire che dopo tutto non è così terribile.

The second part describes the sources of happiness. | La seconda parte descrive le fonti della felicità.
The most important is what Russell calls zest, a lively curiosity and interest in the world. | La più importante è quella che Russell chiama entusiasmo, una curiosità vivace e un interesse per il mondo.
Happiness also comes from affection, from family, from work that we find meaningful, and from impersonal interests, such as history, nature, or the stars, which take us out of ourselves. | La felicità viene anche dall'affetto, dalla famiglia, da un lavoro che troviamo significativo e dagli interessi impersonali, come la storia, la natura o le stelle, che ci portano fuori da noi stessi.
The happy person, Russell concludes, is one who feels part of the stream of life, not a separate being closed inside his own worries. | La persona felice, conclude Russell, è quella che si sente parte del flusso della vita, non un essere separato chiuso nelle proprie preoccupazioni.
`,
    glossary: `
The Conquest of Happiness=La conquista della felicità; a book of practical advice=un libro di consigli pratici; not for philosophers=non per i filosofi; ordinary people=le persone comuni; without knowing exactly why=senza sapere esattamente perché; speaks from experience=parla per esperienza; as a teenager=da adolescente; hated life=odiava la vita; thought of suicide=pensava al suicidio; was held back by=lo trattenne; the desire to learn more mathematics=il desiderio di imparare più matematica; with age=con l'età; to enjoy life=a godersi la vita; more and more=sempre di più; thinking less about himself=pensando meno a se stesso
the first part=la prima parte; the causes of unhappiness=le cause dell'infelicità; among them=tra queste; turns life into a race for success=trasforma la vita in una corsa al successo; a race for success=una corsa al successo; drives people to=spinge le persone a; ever stronger excitement=emozioni sempre più forti; envy=invidia; prevents us from enjoying=ci impedisce di goderci; the sense of sin=il senso di colpa; taught in childhood=insegnato nell'infanzia; the fear of public opinion=la paura dell'opinione pubblica; public opinion=opinione pubblica; persecution mania=mania di persecuzione; everyone is against us=tutti siano contro di noi
surprisingly modern=sorprendentemente moderni; a certain ability=una certa capacità; to bear boredom=sopportare la noia; bear=sopportare; a happy life=una vita felice; great achievements=grandi imprese; long periods=lunghi periodi; quiet and monotonous work=lavoro tranquillo e monotono; constantly entertained=intrattenuti di continuo; simple things=cose semplici; when we are worried=quando siamo preoccupati; thinking seriously about=pensare seriamente a; the worst thing that could happen=la cosa peggiore che potrebbe succedere; accepting it=accettarla; not so terrible after all=dopo tutto non così terribile; after all=dopo tutto
the second part=la seconda parte; the sources of happiness=le fonti della felicità; zest=entusiasmo, gusto per la vita; a lively curiosity=una curiosità vivace; interest in the world=interesse per il mondo; affection=affetto; work that we find meaningful=un lavoro che troviamo significativo; impersonal interests=interessi impersonali; take us out of ourselves=ci portano fuori da noi stessi; the happy person=la persona felice; feels part of=si sente parte di; the stream of life=il flusso della vita; a separate being=un essere separato; closed inside his own worries=chiuso nelle proprie preoccupazioni
`,
  },
  {
    slug: 'peace',
    level: 'B2',
    title: 'A Lifetime of Protest',
    titleIt: 'Una vita di proteste',
    body: `
When the First World War began in 1914, Russell was one of the few British intellectuals who opposed it publicly. | Quando nel 1914 cominciò la Prima guerra mondiale, Russell fu uno dei pochi intellettuali britannici a opporvisi pubblicamente.
He worked for an organization that defended young men who refused to fight, and in 1916 he was fined and lost his position at Trinity College, Cambridge. | Lavorò per un'organizzazione che difendeva i giovani che rifiutavano di combattere, e nel 1916 fu multato e perse il suo posto al Trinity College di Cambridge.
In 1918 he was sentenced to six months in prison for an article suggesting that American soldiers might be used in Britain to break strikes. | Nel 1918 fu condannato a sei mesi di prigione per un articolo in cui suggeriva che i soldati americani potessero essere usati in Gran Bretagna per stroncare gli scioperi.
Thanks to the help of friends, he was allowed books and paper, and in his cell he wrote an introduction to the philosophy of mathematics. | Grazie all'aiuto di alcuni amici, gli furono concessi libri e carta, e nella sua cella scrisse un'introduzione alla filosofia della matematica.

Russell was a socialist, but not a communist. | Russell era socialista, ma non comunista.
In 1920 he traveled to Soviet Russia and met Lenin, and he came back deeply disappointed. | Nel 1920 andò nella Russia sovietica e incontrò Lenin, e tornò profondamente deluso.
In a book published the same year, he warned that the new regime was creating a cruel dictatorship, at a time when many Western intellectuals still admired it. | In un libro pubblicato lo stesso anno avvertì che il nuovo regime stava creando una dittatura crudele, in un momento in cui molti intellettuali occidentali lo ammiravano ancora.

After 1945, the atomic bomb became the central concern of his life. | Dopo il 1945 la bomba atomica diventò la preoccupazione centrale della sua vita.
His position was not always consistent: in the years just after the war, when only the United States had the bomb, he even suggested that the Soviet Union should be forced, if necessary by the threat of war, to accept international control of nuclear weapons. | La sua posizione non fu sempre coerente: negli anni subito dopo la guerra, quando solo gli Stati Uniti avevano la bomba, suggerì perfino che l'Unione Sovietica dovesse essere costretta, se necessario con la minaccia della guerra, ad accettare un controllo internazionale delle armi nucleari.
Once both sides had nuclear weapons, however, he dedicated all his energy to preventing a war that could destroy humanity. | Quando entrambe le parti ebbero le armi nucleari, però, dedicò tutte le sue energie a impedire una guerra che poteva distruggere l'umanità.

In 1955, together with Albert Einstein, he published the Russell-Einstein Manifesto, which Einstein signed only a few days before his death. | Nel 1955, insieme ad Albert Einstein, pubblicò il Manifesto Russell-Einstein, che Einstein firmò solo pochi giorni prima di morire.
The manifesto asked scientists and governments to remember their humanity and forget the rest, and it led to the Pugwash Conferences, where scientists from East and West met to discuss disarmament. | Il manifesto chiedeva a scienziati e governi di ricordare la propria umanità e dimenticare il resto, e diede origine alle Conferenze Pugwash, dove scienziati dell'Est e dell'Ovest si incontravano per discutere di disarmo.
In 1958 Russell became the first president of the Campaign for Nuclear Disarmament, and in 1961, at the age of eighty-nine, he was sent to prison for a week for organizing a protest of civil disobedience in London. | Nel 1958 Russell diventò il primo presidente della Campagna per il disarmo nucleare, e nel 1961, a ottantanove anni, fu mandato in prigione per una settimana per aver organizzato una protesta di disobbedienza civile a Londra.

In the last years of his life he opposed the Vietnam War, and together with the French philosopher Jean-Paul Sartre he organized an unofficial tribunal to investigate American war crimes. | Negli ultimi anni della sua vita si oppose alla guerra del Vietnam, e insieme al filosofo francese Jean-Paul Sartre organizzò un tribunale non ufficiale per indagare sui crimini di guerra americani.
Critics accused him of being one-sided, but even his opponents recognized his courage. | I critici lo accusarono di essere di parte, ma anche i suoi avversari riconoscevano il suo coraggio.
For more than fifty years, Russell had risked his reputation, his job, and his freedom for the causes he believed in. | Per più di cinquant'anni Russell aveva rischiato la reputazione, il lavoro e la libertà per le cause in cui credeva.
`,
    glossary: `
a lifetime of protest=una vita di proteste; the First World War=la Prima guerra mondiale; one of the few British intellectuals=uno dei pochi intellettuali britannici; opposed it publicly=opporvisi pubblicamente; an organization=un'organizzazione; young men who refused to fight=i giovani che rifiutavano di combattere; was fined=fu multato; lost his position=perse il suo posto; Trinity College=Trinity College (collegio dell'Università di Cambridge); Cambridge=Cambridge; was sentenced to six months in prison=fu condannato a sei mesi di prigione; an article suggesting=un articolo in cui suggeriva; American soldiers=i soldati americani; might be used=potessero essere usati; break strikes=stroncare gli scioperi; strikes=scioperi; thanks to the help of friends=grazie all'aiuto di alcuni amici; was allowed books and paper=gli furono concessi libri e carta; in his cell=nella sua cella; the philosophy of mathematics=la filosofia della matematica
a socialist=socialista; a communist=comunista; Soviet Russia=la Russia sovietica; met Lenin=incontrò Lenin; Lenin=Lenin (capo della rivoluzione russa); came back deeply disappointed=tornò profondamente deluso; the same year=lo stesso anno; the new regime=il nuovo regime; a cruel dictatorship=una dittatura crudele; at a time when=in un momento in cui; Western intellectuals=intellettuali occidentali; still admired it=lo ammiravano ancora
the atomic bomb=la bomba atomica; the central concern=la preoccupazione centrale; not always consistent=non sempre coerente; just after the war=subito dopo la guerra; the United States=gli Stati Uniti; the Soviet Union=l'Unione Sovietica; should be forced=dovesse essere costretta; if necessary=se necessario; the threat of war=la minaccia della guerra; international control=controllo internazionale; nuclear weapons=armi nucleari; once both sides had=quando entrambe le parti ebbero; dedicated all his energy=dedicò tutte le sue energie; to preventing a war=a impedire una guerra; could destroy humanity=poteva distruggere l'umanità
together with=insieme a; Albert Einstein=Albert Einstein (fisico); the Russell-Einstein Manifesto=il Manifesto Russell-Einstein; signed=firmò; a few days before his death=pochi giorni prima di morire; remember their humanity and forget the rest=ricordare la propria umanità e dimenticare il resto; led to=diede origine a; the Pugwash Conferences=le Conferenze Pugwash; from East and West=dell'Est e dell'Ovest; to discuss disarmament=per discutere di disarmo; the first president=il primo presidente; the Campaign for Nuclear Disarmament=la Campagna per il disarmo nucleare; at the age of eighty-nine=a ottantanove anni; was sent to prison for a week=fu mandato in prigione per una settimana; for organizing=per aver organizzato; a protest of civil disobedience=una protesta di disobbedienza civile
in the last years of his life=negli ultimi anni della sua vita; the Vietnam War=la guerra del Vietnam; Jean-Paul Sartre=Jean-Paul Sartre (filosofo francese); an unofficial tribunal=un tribunale non ufficiale; to investigate=per indagare su; American war crimes=crimini di guerra americani; war crimes=crimini di guerra; one-sided=di parte; his opponents=i suoi avversari; recognized his courage=riconoscevano il suo coraggio; for more than fifty years=per più di cinquant'anni; had risked his reputation=aveva rischiato la reputazione; the causes he believed in=le cause in cui credeva
`,
  },
]);
