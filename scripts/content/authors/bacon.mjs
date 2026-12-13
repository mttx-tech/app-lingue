// Francis Bacon: vita, pensiero e spiegazione delle opere principali, tutti testi scritti da noi (livello B2),
// con poche frasi famose citate dentro la spiegazione (niente estratti, come per tutti gli autori nuovi).
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Francis=Francis (nome); Bacon=Bacon (cognome); Bacon's=di Bacon
Anne=Anne (nome); Aristotle=Aristotele; Atlantis=Atlantide; Attorney=procuratore (Attorney General); Bensalem=Bensalem (isola immaginaria); Cambridge=Cambridge (università); Chancellor=Cancelliere; China=Cina; College=collegio; Earl=conte; Elizabeth=Elisabetta; Encyclopédie=Encyclopédie (enciclopedia francese del Settecento); Essex=Essex (contea; qui il conte di Essex); Harvey=Harvey (medico inglese); Hercules=Ercole; Instauration=Instaurazione (rinnovamento); James=Giacomo (re); Japan=Giappone; Machiavelli=Machiavelli; Montaigne=Montaigne (scrittore francese); Nicholas=Nicholas (nome); Novum=Novum (latino: nuovo); Organum=Organum (latino: strumento); Organon=Organon (opere di logica di Aristotele); Pacific=Pacifico; Peru=Perù; Pillars=colonne; Plato=Platone; Royal=reale (Royal Society: accademia delle scienze britannica); Salomon's=di Salomone; Thomas=Thomas (nome); Trinity=Trinità (Trinity College); William=William (nome)
`;

export default {
  author: {
    slug: 'bacon',
    name: 'Francis Bacon',
    born: 1561,
    died: 1626,
    country: 'Inghilterra',
    summary: "Filosofo e uomo di Stato: propose un metodo nuovo, fondato sull'osservazione e sull'esperimento, per far progredire la scienza e migliorare la vita umana.",
    voice: 'en-GB-Neural2-O',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Francis Bacon',
      titleIt: 'La vita di Francis Bacon',
      body: `
Francis Bacon was born in London on January 22, 1561, the youngest son of Sir Nicholas Bacon, one of the most powerful officials of Queen Elizabeth I. | Francis Bacon nacque a Londra il 22 gennaio 1561, ultimo figlio di Sir Nicholas Bacon, uno dei funzionari più potenti della regina Elisabetta I.
His mother, Anne, was one of the most learned women in England and translated religious works from Latin. | La madre, Anne, era una delle donne più colte d'Inghilterra e traduceva opere religiose dal latino.
At the age of twelve he went to Trinity College, Cambridge, where he quickly decided that the philosophy he was taught, based on Aristotle, was full of words but produced nothing useful. | A dodici anni andò al Trinity College di Cambridge, dove decise in fretta che la filosofia che gli insegnavano, basata su Aristotele, era piena di parole ma non produceva niente di utile.

When his father died suddenly in 1579, Francis was left with very little money, and he had to make his own way as a lawyer and politician. | Quando il padre morì all'improvviso nel 1579, Francis rimase con pochissimo denaro, e dovette farsi strada da solo come avvocato e politico.
He entered Parliament young, but under Elizabeth his career advanced slowly. | Entrò giovane in Parlamento, ma sotto Elisabetta la sua carriera avanzò lentamente.
His main patron was the Earl of Essex, the queen's favorite, but when Essex led a failed rebellion in 1601, Bacon helped to prosecute him, and Essex was executed. | Il suo protettore principale era il conte di Essex, il favorito della regina, ma quando Essex guidò una ribellione fallita nel 1601, Bacon contribuì all'accusa contro di lui, ed Essex fu giustiziato.
Many people never forgave him for this. | Molti non glielo perdonarono mai.

Under King James I, who came to the throne in 1603, Bacon rose rapidly. | Sotto il re Giacomo I, salito al trono nel 1603, Bacon fece una carriera rapidissima.
He was knighted, became Attorney General in 1613, and in 1618 reached the highest legal office in the country, Lord Chancellor. | Fu nominato cavaliere, diventò procuratore generale nel 1613, e nel 1618 raggiunse la carica giuridica più alta del paese, quella di Lord Cancelliere.
At the same time, he was working on a huge plan to reform all human knowledge, and in 1620 he published his most important work, the Novum Organum. | Nello stesso periodo lavorava a un enorme progetto per riformare tutto il sapere umano, e nel 1620 pubblicò la sua opera più importante, il Novum Organum.

In 1621, however, Parliament accused him of accepting gifts from people whose cases he was judging. | Nel 1621, però, il Parlamento lo accusò di aver accettato doni da persone di cui stava giudicando le cause.
Bacon confessed, was fined forty thousand pounds, spent a few days in the Tower of London, and was banned from public office for life. | Bacon confessò, fu condannato a una multa di quarantamila sterline, passò qualche giorno nella Torre di Londra e fu escluso a vita dalle cariche pubbliche.
He spent his last five years writing, and he died on April 9, 1626. | Passò gli ultimi cinque anni a scrivere, e morì il 9 aprile 1626.
According to a famous story, he caught a fatal chill after stopping his carriage in the snow to stuff a chicken with snow, to see whether cold could preserve meat. | Secondo una storia famosa, prese un raffreddore mortale dopo aver fermato la carrozza nella neve per riempire di neve un pollo, per vedere se il freddo potesse conservare la carne.
`,
      glossary: `
works=opere
the life of Francis Bacon=la vita di Francis Bacon; was born in London=nacque a Londra; on January 22, 1561=il 22 gennaio 1561; the youngest son=l'ultimo figlio; Sir Nicholas Bacon=Sir Nicholas Bacon (padre di Francis); powerful officials=funzionari potenti; Queen Elizabeth I=la regina Elisabetta I; the most learned women=le donne più colte; religious works=opere religiose; from Latin=dal latino; at the age of twelve=a dodici anni; Trinity College=Trinity College (collegio di Cambridge); quickly decided=decise in fretta; he was taught=gli insegnavano; based on Aristotle=basata su Aristotele; full of words=piena di parole; nothing useful=niente di utile
died suddenly=morì all'improvviso; was left with very little money=rimase con pochissimo denaro; make his own way=farsi strada da solo; entered Parliament young=entrò giovane in Parlamento; under Elizabeth=sotto Elisabetta; advanced slowly=avanzò lentamente; main patron=protettore principale; the Earl of Essex=il conte di Essex; the queen's favorite=il favorito della regina; a failed rebellion=una ribellione fallita; helped to prosecute him=contribuì all'accusa contro di lui; was executed=fu giustiziato; never forgave him for this=non glielo perdonarono mai
under King James I=sotto il re Giacomo I; came to the throne=salì al trono; rose rapidly=fece una carriera rapidissima; was knighted=fu nominato cavaliere; Attorney General=procuratore generale; the highest legal office=la carica giuridica più alta; Lord Chancellor=Lord Cancelliere (capo della giustizia); at the same time=nello stesso periodo; a huge plan=un enorme progetto; to reform all human knowledge=riformare tutto il sapere umano; most important work=opera più importante; Novum Organum=Novum Organum (Nuovo strumento, 1620)
accused him of accepting gifts=lo accusò di aver accettato doni; whose cases he was judging=di cui stava giudicando le cause; was fined forty thousand pounds=fu condannato a una multa di quarantamila sterline; spent a few days=passò qualche giorno; the Tower of London=la Torre di Londra; was banned from public office for life=fu escluso a vita dalle cariche pubbliche; his last five years=gli ultimi cinque anni; on April 9, 1626=il 9 aprile 1626; according to a famous story=secondo una storia famosa; caught a fatal chill=prese un raffreddore mortale; stopping his carriage=aver fermato la carrozza; in the snow=nella neve; stuff a chicken with snow=riempire di neve un pollo; to see whether=per vedere se; preserve meat=conservare la carne
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: "Bacon's Great Project",
      titleIt: 'Il grande progetto di Bacon',
      body: `
Bacon lived at a time when most educated people believed that the ancient Greeks, especially Aristotle, had already discovered almost everything worth knowing. | Bacon visse in un'epoca in cui la maggior parte delle persone istruite pensava che gli antichi greci, soprattutto Aristotele, avessero già scoperto quasi tutto ciò che valeva la pena sapere.
Universities taught students to comment on old books and to win debates with clever arguments, but not to look at the world. | Le università insegnavano agli studenti a commentare libri antichi e a vincere le dispute con argomenti abili, ma non a guardare il mondo.
Bacon thought that this kind of learning had produced two thousand years of discussion and almost no progress. | Bacon pensava che questo tipo di sapere avesse prodotto duemila anni di discussioni e quasi nessun progresso.

His answer was a huge plan that he called the Great Instauration, meaning the great renewal of all knowledge. | La sua risposta fu un enorme progetto che chiamò la Grande Instaurazione, cioè il grande rinnovamento di tutto il sapere.
He planned it in six parts, but he completed only a few of them, and he knew that one life would not be enough. | Lo progettò in sei parti, ma ne completò solo alcune, e sapeva che una vita non sarebbe bastata.
The title page of the work showed a ship sailing beyond the Pillars of Hercules, which the ancients considered the edge of the known world. | Il frontespizio dell'opera mostrava una nave che navigava oltre le colonne d'Ercole, che gli antichi consideravano il confine del mondo conosciuto.
The message was clear: just as explorers had found new continents, scientists could find new worlds of knowledge. | Il messaggio era chiaro: come gli esploratori avevano trovato nuovi continenti, gli scienziati potevano trovare nuovi mondi di conoscenza.

For Bacon, the purpose of knowledge was practical. | Per Bacon lo scopo della conoscenza era pratico.
He believed that human knowledge and human power meet in one, because we can only control nature if we understand its causes. | Pensava che la conoscenza umana e il potere umano coincidano, perché possiamo controllare la natura solo se ne capiamo le cause.
From this idea comes the famous phrase "knowledge is power," which is usually attributed to him. | Da questa idea viene la famosa espressione «sapere è potere», che di solito gli viene attribuita.
But he also wrote that nature, to be commanded, must be obeyed: we cannot force it to follow our wishes, we can only learn its laws with patience. | Ma scrisse anche che la natura, per essere comandata, deve essere obbedita: non possiamo costringerla a seguire i nostri desideri, possiamo solo imparare le sue leggi con pazienza.
The goal was not personal glory, but the relief of the human condition, through new medicines, machines, and inventions. | Lo scopo non era la gloria personale, ma il sollievo della condizione umana, grazie a nuove medicine, macchine e invenzioni.

Bacon was not a great scientist himself, and he underestimated the role of mathematics. | Bacon non fu lui stesso un grande scienziato, e sottovalutò il ruolo della matematica.
His own doctor, William Harvey, who discovered the circulation of the blood, joked that Bacon wrote philosophy like a Lord Chancellor. | Il suo stesso medico, William Harvey, che scoprì la circolazione del sangue, scherzava che Bacon scriveva di filosofia come un Lord Cancelliere.
Yet his vision of science as an organized, cooperative, and useful activity inspired the founders of the Royal Society in London in 1660, and it still shapes the way we think about research today. | Eppure la sua visione della scienza come attività organizzata, collettiva e utile ispirò i fondatori della Royal Society di Londra nel 1660, e influenza ancora oggi il nostro modo di pensare alla ricerca.
`,
      glossary: `
Bacon's great project=il grande progetto di Bacon; at a time when=in un'epoca in cui; educated people=persone istruite; the ancient Greeks=gli antichi greci; almost everything worth knowing=quasi tutto ciò che valeva la pena sapere; comment on old books=commentare libri antichi; win debates=vincere le dispute; clever arguments=argomenti abili; look at the world=guardare il mondo; this kind of learning=questo tipo di sapere; two thousand years=duemila anni; almost no progress=quasi nessun progresso
a huge plan=un enorme progetto; the Great Instauration=la Grande Instaurazione (Instauratio Magna); the great renewal of all knowledge=il grande rinnovamento di tutto il sapere; in six parts=in sei parti; only a few of them=solo alcune; one life would not be enough=una vita non sarebbe bastata; the title page=il frontespizio; sailing beyond=che navigava oltre; the Pillars of Hercules=le colonne d'Ercole (lo stretto di Gibilterra); the ancients=gli antichi; the edge of the known world=il confine del mondo conosciuto; just as=come; new continents=nuovi continenti; new worlds of knowledge=nuovi mondi di conoscenza
the purpose of knowledge=lo scopo della conoscenza; human knowledge and human power meet in one=la conoscenza umana e il potere umano coincidono; control nature=controllare la natura; its causes=le sue cause; comes the famous phrase=viene la famosa espressione; knowledge is power=sapere è potere; is usually attributed to him=di solito gli viene attribuita; nature, to be commanded, must be obeyed=la natura, per essere comandata, deve essere obbedita; follow our wishes=seguire i nostri desideri; with patience=con pazienza; personal glory=gloria personale; the relief of the human condition=il sollievo della condizione umana
a great scientist himself=lui stesso un grande scienziato; underestimated the role of mathematics=sottovalutò il ruolo della matematica; his own doctor=il suo stesso medico; William Harvey=William Harvey (medico inglese); the circulation of the blood=la circolazione del sangue; wrote philosophy like a Lord Chancellor=scriveva di filosofia come un Lord Cancelliere; his vision of science=la sua visione della scienza; the founders of the Royal Society=i fondatori della Royal Society (accademia delle scienze britannica); the way we think about research=il nostro modo di pensare alla ricerca
`,
    },
    {
      slug: 'advancement',
      level: 'B2',
      work: true,
      title: 'The Advancement of Learning',
      titleIt: 'Il progresso del sapere',
      body: `
The Advancement of Learning, published in 1605, was Bacon's first major work of philosophy and one of the first serious philosophical books written in English rather than Latin. | Il progresso del sapere, pubblicato nel 1605, fu la prima grande opera filosofica di Bacon e uno dei primi libri di filosofia seri scritti in inglese invece che in latino.
He dedicated it to King James I, hoping that the new king, who loved learning, would support his plans. | La dedicò al re Giacomo I, sperando che il nuovo re, amante della cultura, sostenesse i suoi progetti.

The book is divided into two parts. | Il libro è diviso in due parti.
In the first, Bacon defends learning against those who considered it useless or dangerous. | Nella prima Bacon difende il sapere da chi lo considerava inutile o pericoloso.
Some theologians said that too much knowledge leads to pride and away from God, but Bacon answered that God gave us two books to read: the Bible, which shows his will, and nature, which shows his power. | Alcuni teologi dicevano che troppa conoscenza porta all'orgoglio e allontana da Dio, ma Bacon rispose che Dio ci ha dato due libri da leggere: la Bibbia, che mostra la sua volontà, e la natura, che mostra la sua potenza.
Some politicians said that scholars make bad soldiers and bad administrators, and he replied with many examples of great rulers who were also learned. | Alcuni politici dicevano che gli studiosi sono cattivi soldati e cattivi amministratori, e lui rispose con molti esempi di grandi governanti che erano anche colti.

Bacon admits, however, that learned men themselves have damaged the reputation of learning. | Bacon ammette però che gli uomini colti stessi hanno danneggiato la reputazione del sapere.
He describes three diseases of learning. | Descrive tre malattie del sapere.
The first is the love of words more than substance, when scholars care more about elegant style than about the truth. | La prima è l'amore per le parole più che per la sostanza, quando gli studiosi tengono più allo stile elegante che alla verità.
The second is contentious learning, which wastes its energy in endless arguments about questions that cannot be answered. | La seconda è il sapere litigioso, che spreca le sue energie in discussioni senza fine su questioni che non hanno risposta.
The third, and the worst, is fantastic learning, which accepts fables and false claims without checking them. | La terza, e la peggiore, è il sapere fantastico, che accetta favole e affermazioni false senza verificarle.

In the second part, Bacon draws a map of all human knowledge, dividing it according to three faculties of the mind. | Nella seconda parte Bacon traccia una mappa di tutto il sapere umano, dividendolo secondo tre facoltà della mente.
Memory produces history, imagination produces poetry, and reason produces philosophy, which includes what we now call science. | La memoria produce la storia, l'immaginazione produce la poesia, e la ragione produce la filosofia, che comprende quella che oggi chiamiamo scienza.
For each area, he lists what is already known and, more importantly, what is still missing and should be studied. | Per ogni ambito elenca ciò che è già noto e, cosa più importante, ciò che manca ancora e andrebbe studiato.
More than a century later, the French philosophers who wrote the great Encyclopédie adopted this map and openly thanked Bacon as their guide. | Più di un secolo dopo, i filosofi francesi che scrissero la grande Encyclopédie adottarono questa mappa e ringraziarono apertamente Bacon come loro guida.
`,
      glossary: `
will=volontà
The Advancement of Learning=Il progresso del sapere (1605); first major work=prima grande opera; written in English rather than Latin=scritti in inglese invece che in latino; dedicated it to King James I=la dedicò al re Giacomo I; loved learning=amante della cultura; support his plans=sostenesse i suoi progetti
is divided into two parts=è diviso in due parti; in the first=nella prima; defends learning against=difende il sapere da; useless or dangerous=inutile o pericoloso; too much knowledge=troppa conoscenza; leads to pride=porta all'orgoglio; away from God=allontana da Dio; two books to read=due libri da leggere; the Bible=la Bibbia; his will=la sua volontà; his power=la sua potenza; make bad soldiers=sono cattivi soldati; bad administrators=cattivi amministratori; great rulers=grandi governanti
learned men themselves=gli uomini colti stessi; have damaged the reputation of learning=hanno danneggiato la reputazione del sapere; three diseases of learning=tre malattie del sapere; the love of words more than substance=l'amore per le parole più che per la sostanza; care more about=tengono più a; elegant style=stile elegante; contentious learning=sapere litigioso; wastes its energy=spreca le sue energie; endless arguments=discussioni senza fine; cannot be answered=non hanno risposta; fantastic learning=sapere fantastico; false claims=affermazioni false; without checking them=senza verificarle
in the second part=nella seconda parte; draws a map=traccia una mappa; all human knowledge=tutto il sapere umano; according to=secondo; three faculties of the mind=tre facoltà della mente; what we now call science=quella che oggi chiamiamo scienza; for each area=per ogni ambito; already known=già noto; more importantly=cosa più importante; still missing=manca ancora; more than a century later=più di un secolo dopo; French philosophers=filosofi francesi; the great Encyclopédie=la grande Encyclopédie (enciclopedia francese del Settecento); openly thanked=ringraziarono apertamente; as their guide=come loro guida
`,
    },
    {
      slug: 'idols',
      level: 'B2',
      work: true,
      title: 'Novum Organum: The Idols of the Mind',
      titleIt: 'Novum Organum: gli idoli della mente',
      body: `
Novum Organum, published in Latin in 1620, means "new instrument," and the title is a direct challenge to Aristotle, whose books on logic were known as the Organon. | Novum Organum, pubblicato in latino nel 1620, significa «nuovo strumento», e il titolo è una sfida diretta ad Aristotele, i cui libri di logica erano noti come Organon.
The book is written as a series of short numbered paragraphs called aphorisms, and its first part explains why human beings so often get things wrong. | Il libro è scritto come una serie di brevi paragrafi numerati chiamati aforismi, e la prima parte spiega perché gli esseri umani sbagliano così spesso.
Before we can build a new science, Bacon says, we must clear the mind of the false images that fill it, which he calls idols. | Prima di poter costruire una nuova scienza, dice Bacon, dobbiamo liberare la mente dalle false immagini che la riempiono, che lui chiama idoli.
He describes four kinds. | Ne descrive quattro tipi.

The idols of the tribe are errors that all human beings share because of our nature. | Gli idoli della tribù sono errori che tutti gli esseri umani condividono a causa della nostra natura.
For example, we see more order in the world than really exists, and we remember the cases that confirm our beliefs while we forget the cases that contradict them. | Per esempio, vediamo nel mondo più ordine di quanto ne esista davvero, e ricordiamo i casi che confermano le nostre convinzioni mentre dimentichiamo quelli che le contraddicono.
Bacon tells of a man who was shown the pictures of sailors who had prayed and survived a shipwreck, and who asked where the pictures were of those who had prayed and drowned. | Bacon racconta di un uomo a cui mostrarono i ritratti dei marinai che avevano pregato ed erano sopravvissuti a un naufragio, e che chiese dove fossero i ritratti di quelli che avevano pregato ed erano annegati.
Today psychologists call this tendency confirmation bias. | Oggi gli psicologi chiamano questa tendenza bias di conferma.

The idols of the cave are the errors of each individual, who lives, as it were, in his own private cave. | Gli idoli della caverna sono gli errori di ogni individuo, che vive, per così dire, nella propria caverna privata.
Our education, our character, and the books we happen to love all distort the way we see things. | L'educazione, il carattere e i libri che ci capita di amare distorcono tutti il nostro modo di vedere le cose.
The idols of the marketplace come from language, because words are created for daily conversation and are often vague or refer to things that do not exist. | Gli idoli del mercato vengono dal linguaggio, perché le parole nascono per la conversazione di tutti i giorni e sono spesso vaghe o si riferiscono a cose che non esistono.
Finally, the idols of the theater come from philosophical systems, which Bacon compares to stage plays that create fictional worlds. | Infine gli idoli del teatro vengono dai sistemi filosofici, che Bacon paragona a spettacoli teatrali che creano mondi immaginari.

This analysis is one of the first serious studies of the ways in which the mind deceives itself. | Questa analisi è uno dei primi studi seri sui modi in cui la mente inganna se stessa.
Its lesson is still valid: before trusting our conclusions, we should ask which idol might be guiding us. | La sua lezione vale ancora: prima di fidarci delle nostre conclusioni, dovremmo chiederci quale idolo ci stia guidando.
`,
      glossary: `
clear=liberare, sgombrare; stage=teatrale; plays=opere; stage plays=opere teatrali
Novum Organum=Novum Organum (Nuovo strumento, 1620); the idols of the mind=gli idoli della mente; published in Latin=pubblicato in latino; new instrument=nuovo strumento; a direct challenge to Aristotle=una sfida diretta ad Aristotele; whose books on logic=i cui libri di logica; were known as=erano noti come; the Organon=l'Organon (le opere di logica di Aristotele); a series of short numbered paragraphs=una serie di brevi paragrafi numerati; human beings=esseri umani; get things wrong=sbagliano; clear the mind of=liberare la mente da; false images=false immagini; four kinds=quattro tipi
the idols of the tribe=gli idoli della tribù; because of our nature=a causa della nostra natura; for example=per esempio; more order=più ordine; than really exists=di quanto ne esista davvero; confirm our beliefs=confermano le nostre convinzioni; tells of a man=racconta di un uomo; was shown the pictures=gli mostrarono i ritratti; survived a shipwreck=erano sopravvissuti a un naufragio; prayed and drowned=avevano pregato ed erano annegati; confirmation bias=bias di conferma (tendenza a cercare conferme)
the idols of the cave=gli idoli della caverna; as it were=per così dire; his own private cave=la propria caverna privata; the books we happen to love=i libri che ci capita di amare; distort the way we see things=distorcono il nostro modo di vedere le cose; the idols of the marketplace=gli idoli del mercato; daily conversation=conversazione di tutti i giorni; refer to things that do not exist=si riferiscono a cose che non esistono; the idols of the theater=gli idoli del teatro; philosophical systems=sistemi filosofici; stage plays=spettacoli teatrali; fictional worlds=mondi immaginari
one of the first serious studies=uno dei primi studi seri; the mind deceives itself=la mente inganna se stessa; is still valid=vale ancora; before trusting our conclusions=prima di fidarci delle nostre conclusioni; might be guiding us=ci stia guidando
`,
    },
    {
      slug: 'method',
      level: 'B2',
      work: true,
      title: 'Novum Organum: A New Method',
      titleIt: 'Novum Organum: un metodo nuovo',
      body: `
After warning against the idols, the Novum Organum presents Bacon's positive proposal: a new method for studying nature, based on careful induction. | Dopo aver messo in guardia contro gli idoli, il Novum Organum presenta la proposta positiva di Bacon: un metodo nuovo per studiare la natura, basato su un'induzione accurata.
Induction means reasoning from particular facts to general laws, but Bacon thought that most philosophers had used it badly. | Induzione significa ragionare dai fatti particolari alle leggi generali, ma Bacon pensava che la maggior parte dei filosofi l'avesse usata male.
They observed a few cases and then jumped immediately to the most general conclusions, which they never tested again. | Osservavano pochi casi e poi saltavano subito alle conclusioni più generali, che non verificavano mai più.

Bacon proposed instead to climb slowly, step by step, from observations to small generalizations, and only at the end to the most general laws. | Bacon propose invece di salire lentamente, un gradino alla volta, dalle osservazioni a piccole generalizzazioni, e solo alla fine alle leggi più generali.
To organize the facts, he suggested three tables. | Per ordinare i fatti suggerì tre tavole.
His famous example is heat. | Il suo esempio famoso è il calore.
In the first table, he lists cases where heat is present, such as the sun, fire, and the body of an animal. | Nella prima tavola elenca i casi in cui il calore è presente, come il sole, il fuoco e il corpo di un animale.
In the second, he lists similar cases where heat is absent, such as the light of the moon. | Nella seconda elenca casi simili in cui il calore è assente, come la luce della luna.
In the third, he lists cases where heat increases or decreases, for instance when we exercise or have a fever. | Nella terza elenca casi in cui il calore aumenta o diminuisce, per esempio quando facciamo esercizio o abbiamo la febbre.
By comparing the tables and excluding false explanations, he concluded that heat is a kind of motion of the small parts of bodies, an idea surprisingly close to modern physics. | Confrontando le tavole ed escludendo le spiegazioni false, concluse che il calore è una specie di movimento delle piccole parti dei corpi, un'idea sorprendentemente vicina alla fisica moderna.

Bacon also stressed the importance of the negative instance: a single case that contradicts a theory is more powerful than many cases that agree with it. | Bacon sottolineò anche l'importanza del caso negativo: un solo caso che contraddice una teoria è più forte di molti casi che la confermano.
He also described the crucial experiment, a test that can decide between two competing explanations. | Descrisse anche l'esperimento cruciale, una prova che permette di decidere tra due spiegazioni in competizione.

To explain the spirit of his method, he used an image of three animals. | Per spiegare lo spirito del suo metodo usò l'immagine di tre animali.
Pure experimenters are like ants, which only collect and use, while pure theorists are like spiders, which make webs out of their own substance. | I puri sperimentatori sono come le formiche, che si limitano a raccogliere e usare, mentre i puri teorici sono come i ragni, che tessono tele con la propria sostanza.
The true scientist should be like the bee, which gathers material from the flowers but then transforms it by its own power. | Il vero scienziato dovrebbe essere come l'ape, che raccoglie il materiale dai fiori ma poi lo trasforma con la propria capacità.
`,
      glossary: `
exercise=facciamo esercizio; fever=febbre
Novum Organum=Novum Organum (Nuovo strumento, 1620); a new method=un metodo nuovo; after warning against the idols=dopo aver messo in guardia contro gli idoli; positive proposal=proposta positiva; for studying nature=per studiare la natura; careful induction=induzione accurata; reasoning from particular facts to general laws=ragionare dai fatti particolari alle leggi generali; used it badly=l'avesse usata male; a few cases=pochi casi; jumped immediately=saltavano subito; general conclusions=conclusioni generali; never tested again=non verificavano mai più
proposed instead=propose invece; climb slowly=salire lentamente; step by step=un gradino alla volta; small generalizations=piccole generalizzazioni; at the end=alla fine; to organize the facts=per ordinare i fatti; three tables=tre tavole; his famous example=il suo esempio famoso; in the first table=nella prima tavola; heat is present=il calore è presente; the body of an animal=il corpo di un animale; heat is absent=il calore è assente; the light of the moon=la luce della luna; increases or decreases=aumenta o diminuisce; for instance=per esempio; by comparing the tables=confrontando le tavole; excluding false explanations=escludendo le spiegazioni false; a kind of motion=una specie di movimento; the small parts of bodies=le piccole parti dei corpi; surprisingly close to=sorprendentemente vicina a; modern physics=fisica moderna
stressed the importance=sottolineò l'importanza; the negative instance=il caso negativo; a single case=un solo caso; agree with it=la confermano; the crucial experiment=l'esperimento cruciale; decide between=decidere tra; competing explanations=spiegazioni in competizione
the spirit of his method=lo spirito del suo metodo; an image of three animals=l'immagine di tre animali; pure experimenters=puri sperimentatori; like ants=come le formiche; collect and use=raccogliere e usare; pure theorists=puri teorici; like spiders=come i ragni; make webs=tessono tele; out of their own substance=con la propria sostanza; the true scientist=il vero scienziato; like the bee=come l'ape; gathers material from the flowers=raccoglie il materiale dai fiori; by its own power=con la propria capacità
`,
    },
    {
      slug: 'essays',
      level: 'B2',
      work: true,
      title: 'The Essays',
      titleIt: 'I Saggi',
      body: `
Bacon's Essays are his most widely read work today, and they made him one of the first great masters of English prose. | I Saggi di Bacon sono oggi la sua opera più letta, e ne fecero uno dei primi grandi maestri della prosa inglese.
He borrowed the word essay from the French writer Montaigne, but his style is very different. | Prese la parola saggio dallo scrittore francese Montaigne, ma il suo stile è molto diverso.
Montaigne wrote long, personal, wandering texts about himself, while Bacon's essays are short, impersonal, and full of practical advice. | Montaigne scriveva testi lunghi, personali e divaganti su se stesso, mentre i saggi di Bacon sono brevi, impersonali e pieni di consigli pratici.

The first edition, published in 1597, contained only ten essays, but Bacon kept revising and expanding them. | La prima edizione, pubblicata nel 1597, conteneva solo dieci saggi, ma Bacon continuò a rivederli e ad ampliarli.
The final edition of 1625 contained fifty-eight, on subjects such as truth, death, friendship, ambition, revenge, marriage, travel, and gardens. | L'edizione finale del 1625 ne conteneva cinquantotto, su temi come la verità, la morte, l'amicizia, l'ambizione, la vendetta, il matrimonio, i viaggi e i giardini.
Many of them read like advice for a young man who wants to succeed at court, and they reflect Bacon's own long experience of power. | Molti sembrano consigli per un giovane che vuole fare carriera a corte, e riflettono la lunga esperienza del potere che Bacon aveva vissuto in prima persona.

His sentences are short and dense, and many of them have become proverbs. | Le sue frasi sono brevi e dense, e molte sono diventate proverbi.
In the essay Of Revenge, he defines revenge as a kind of wild justice, which the law should remove. | Nel saggio Sulla vendetta definisce la vendetta una specie di giustizia selvaggia, che la legge dovrebbe eliminare.
In Of Friendship, he explains that a friend doubles our joys and cuts our griefs in half. | In Sull'amicizia spiega che un amico raddoppia le nostre gioie e dimezza i nostri dolori.
The most famous is Of Studies, which says that some books are to be tasted, others to be swallowed, and some few to be chewed and digested. | Il più famoso è Sugli studi, che dice che alcuni libri vanno assaggiati, altri inghiottiti, e pochi masticati e digeriti.
The same essay adds that reading makes a full man, conversation a ready man, and writing an exact man. | Lo stesso saggio aggiunge che la lettura rende l'uomo completo, la conversazione pronto e la scrittura preciso.

The tone of the Essays is realistic, sometimes even cynical. | Il tono dei Saggi è realistico, a volte perfino cinico.
Bacon describes people as they are, not as they should be, and he is interested in what works. | Bacon descrive le persone come sono, non come dovrebbero essere, e gli interessa ciò che funziona.
For this reason, some readers have compared him to Machiavelli, whom he admired for writing honestly about how politics really operates. | Per questo alcuni lettori lo hanno paragonato a Machiavelli, che lui ammirava per aver scritto onestamente di come funziona davvero la politica.
`,
      glossary: `
works=funziona
the Essays=i Saggi (1597-1625); Bacon's Essays=i Saggi di Bacon; most widely read work=opera più letta; first great masters=primi grandi maestri; English prose=prosa inglese; borrowed the word essay=prese la parola saggio; the French writer Montaigne=lo scrittore francese Montaigne; wandering texts=testi divaganti; about himself=su se stesso; full of practical advice=pieni di consigli pratici
the first edition=la prima edizione; only ten essays=solo dieci saggi; kept revising and expanding them=continuò a rivederli e ad ampliarli; the final edition=l'edizione finale; fifty-eight=cinquantotto; on subjects such as=su temi come; read like advice=sembrano consigli; succeed at court=fare carriera a corte; reflect Bacon's own long experience of power=riflettono la lunga esperienza del potere che Bacon aveva vissuto
short and dense=brevi e dense; have become proverbs=sono diventate proverbi; Of Revenge=Sulla vendetta; a kind of wild justice=una specie di giustizia selvaggia; Of Friendship=Sull'amicizia; doubles our joys=raddoppia le nostre gioie; cuts our griefs in half=dimezza i nostri dolori; Of Studies=Sugli studi; some books are to be tasted=alcuni libri vanno assaggiati; others to be swallowed=altri inghiottiti; some few to be chewed and digested=pochi masticati e digeriti; the same essay=lo stesso saggio; reading makes a full man=la lettura rende l'uomo completo; a ready man=un uomo pronto; an exact man=un uomo preciso
sometimes even cynical=a volte perfino cinico; as they are=come sono; as they should be=come dovrebbero essere; what works=ciò che funziona; for this reason=per questo; compared him to Machiavelli=lo hanno paragonato a Machiavelli; for writing honestly=per aver scritto onestamente; how politics really operates=come funziona davvero la politica
`,
    },
    {
      slug: 'new-atlantis',
      level: 'B2',
      work: true,
      title: 'New Atlantis',
      titleIt: 'La Nuova Atlantide',
      body: `
New Atlantis is a short utopian novel that Bacon left unfinished and that was published in 1627, a year after his death. | La Nuova Atlantide è un breve romanzo utopico che Bacon lasciò incompiuto e che fu pubblicato nel 1627, un anno dopo la sua morte.
Its title recalls the legendary island described by Plato, and its model is the Utopia of Thomas More, but its subject is new: a society organized around science. | Il titolo ricorda l'isola leggendaria descritta da Platone, e il suo modello è l'Utopia di Thomas More, ma il tema è nuovo: una società organizzata intorno alla scienza.

The story begins with a group of European sailors who leave Peru to cross the Pacific Ocean towards China and Japan. | La storia comincia con un gruppo di marinai europei che lasciano il Perù per attraversare l'oceano Pacifico verso la Cina e il Giappone.
After being driven far off course by strong winds, with little food and many sick men, they reach an unknown island called Bensalem. | Dopo essere stati spinti molto fuori rotta da venti forti, con poco cibo e molti malati, raggiungono un'isola sconosciuta chiamata Bensalem.
The inhabitants welcome them with great kindness, care for the sick, and refuse any payment for their help. | Gli abitanti li accolgono con grande gentilezza, curano i malati e rifiutano qualsiasi pagamento per il loro aiuto.
The visitors gradually discover a peaceful Christian society, much wiser and more advanced than Europe, which has kept itself hidden from the rest of the world. | I visitatori scoprono a poco a poco una società cristiana pacifica, molto più saggia e progredita dell'Europa, che si è tenuta nascosta al resto del mondo.

The heart of the island is an institution called Salomon's House, a kind of research center dedicated to the study of nature. | Il cuore dell'isola è un'istituzione chiamata la Casa di Salomone, una specie di centro di ricerca dedicato allo studio della natura.
One of its fathers explains to the narrator that its purpose is the knowledge of causes and the enlarging of the bounds of human empire, to the effecting of all things possible. | Uno dei suoi padri spiega al narratore che il suo scopo è la conoscenza delle cause e l'allargamento dei confini del dominio umano, fino a realizzare tutte le cose possibili.
He then describes its laboratories and inventions: deep caves for producing new metals, towers for observing the weather, gardens where new plants are created, machines that imitate the flight of birds, and boats that travel under water. | Descrive poi i suoi laboratori e le sue invenzioni: caverne profonde per produrre nuovi metalli, torri per osservare il tempo, giardini dove si creano nuove piante, macchine che imitano il volo degli uccelli e barche che viaggiano sott'acqua.
Some members, called merchants of light, travel secretly around the world to collect books and discoveries from other countries. | Alcuni membri, chiamati mercanti di luce, viaggiano in segreto per il mondo per raccogliere libri e scoperte di altri paesi.
Work is divided among many specialists: some collect experiments, others test them, and others draw general laws from the results. | Il lavoro è diviso tra molti specialisti: alcuni raccolgono esperimenti, altri li verificano, altri ancora ricavano leggi generali dai risultati.

The book stops suddenly in the middle of this description, but its vision was extremely influential. | Il libro si interrompe all'improvviso a metà di questa descrizione, ma la sua visione ebbe un'influenza enorme.
The founders of the Royal Society saw Salomon's House as a model, and modern universities and research laboratories still follow its idea of science as a collective enterprise. | I fondatori della Royal Society videro nella Casa di Salomone un modello, e le università moderne e i laboratori di ricerca seguono ancora la sua idea della scienza come impresa collettiva.
`,
      glossary: `
winds=venti
study=studio
New Atlantis=La Nuova Atlantide (1627); a short utopian novel=un breve romanzo utopico; left unfinished=lasciò incompiuto; a year after his death=un anno dopo la sua morte; the legendary island=l'isola leggendaria; described by Plato=descritta da Platone; the Utopia of Thomas More=l'Utopia di Thomas More (1516); organized around science=organizzata intorno alla scienza
a group of European sailors=un gruppo di marinai europei; leave Peru=lasciano il Perù; cross the Pacific Ocean=attraversare l'oceano Pacifico; towards China and Japan=verso la Cina e il Giappone; after being driven far off course=dopo essere stati spinti molto fuori rotta; strong winds=venti forti; many sick men=molti malati; an unknown island=un'isola sconosciuta; welcome them with great kindness=li accolgono con grande gentilezza; care for the sick=curano i malati; refuse any payment=rifiutano qualsiasi pagamento; gradually discover=scoprono a poco a poco; a peaceful Christian society=una società cristiana pacifica; much wiser and more advanced=molto più saggia e progredita; has kept itself hidden=si è tenuta nascosta; the rest of the world=il resto del mondo
the heart of the island=il cuore dell'isola; Salomon's House=la Casa di Salomone; research center=centro di ricerca; dedicated to the study of nature=dedicato allo studio della natura; one of its fathers=uno dei suoi padri; the knowledge of causes=la conoscenza delle cause; the enlarging of the bounds of human empire=l'allargamento dei confini del dominio umano; to the effecting of all things possible=fino a realizzare tutte le cose possibili; deep caves=caverne profonde; new metals=nuovi metalli; observing the weather=osservare il tempo; new plants=nuove piante; imitate the flight of birds=imitano il volo degli uccelli; travel under water=viaggiano sott'acqua; merchants of light=mercanti di luce; around the world=per il mondo; is divided among many specialists=è diviso tra molti specialisti; draw general laws from the results=ricavano leggi generali dai risultati
stops suddenly=si interrompe all'improvviso; in the middle of this description=a metà di questa descrizione; extremely influential=di enorme influenza; the founders of the Royal Society=i fondatori della Royal Society (accademia delle scienze britannica); as a model=come un modello; research laboratories=laboratori di ricerca; a collective enterprise=un'impresa collettiva
`,
    },
  ]),
};
