// Ralph Waldo Emerson: vita, pensiero e spiegazione delle opere principali, tutti testi scritti da noi
// (livello B2). Le opere sono di pubblico dominio, ma Mattia ha chiesto per i nuovi autori niente estratti:
// solo poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Ralph=Ralph (nome); Waldo=Waldo (nome); Emerson=Emerson (cognome); Emerson's=di Emerson
Boston=Boston; Mary=Mary (nome); Moody=Moody (secondo nome); Harvard=Harvard (università); Ellen=Ellen (nome); Tucker=Tucker (cognome); Wordsworth=Wordsworth (poeta inglese); Coleridge=Coleridge (poeta inglese); Thomas=Thomas (nome); Carlyle=Carlyle (saggista scozzese); Concord=Concord (cittadina del Massachusetts); Massachusetts=Massachusetts; Lidian=Lidian (nome); Jackson=Jackson (cognome); Henry=Henry (nome); David=David (nome); Thoreau=Thoreau (scrittore americano); Walden=Walden (laghetto); Pond=laghetto, stagno; Walt=Walt (nome); Whitman=Whitman (poeta americano); Immanuel=Immanuel (nome); Kant=Kant (filosofo tedesco); Emily=Emily (nome); Dickinson=Dickinson (poetessa americana); William=William (nome); James=James (cognome); John=John (nome); Dewey=Dewey (cognome); Friedrich=Friedrich (nome); Nietzsche=Nietzsche (filosofo tedesco); Phi=Phi (lettera greca); Beta=Beta (lettera greca); Kappa=Kappa (lettera greca); Oliver=Oliver (nome); Wendell=Wendell (secondo nome); Holmes=Holmes (cognome); Jesus=Gesù
`;

export default {
  author: {
    slug: 'emerson',
    name: 'Ralph Waldo Emerson',
    born: 1803,
    died: 1882,
    country: 'Stati Uniti',
    summary: 'Saggista e poeta, guida del trascendentalismo: invitava ogni persona a fidarsi di sé, a leggere la natura e a pensare con la propria testa.',
    voice: 'en-US-Wavenet-D',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Ralph Waldo Emerson',
      titleIt: 'La vita di Ralph Waldo Emerson',
      body: `
Ralph Waldo Emerson was born in Boston on May 25, 1803, into a family that had produced ministers for several generations. | Ralph Waldo Emerson nacque a Boston il 25 maggio 1803, in una famiglia che da diverse generazioni dava pastori alla Chiesa.
His father died when Ralph was not yet eight, and his mother raised her sons with very little money, helped by a brilliant and eccentric aunt, Mary Moody Emerson. | Il padre morì quando Ralph non aveva ancora otto anni, e la madre crebbe i figli con pochissimo denaro, aiutata da una zia brillante ed eccentrica, Mary Moody Emerson.
He entered Harvard at fourteen, worked as a teacher for a few years, and then studied to become a minister like his father. | Entrò a Harvard a quattordici anni, fece l'insegnante per qualche anno e poi studiò per diventare pastore come il padre.

In 1829 he became the pastor of a church in Boston and married Ellen Tucker, whom he loved deeply. | Nel 1829 diventò pastore di una chiesa di Boston e sposò Ellen Tucker, che amava profondamente.
Less than two years later Ellen died of tuberculosis at the age of nineteen, and Emerson entered a long crisis. | Meno di due anni dopo Ellen morì di tubercolosi a diciannove anni, ed Emerson entrò in una lunga crisi.
In 1832 he resigned from his church, explaining that he could no longer celebrate a ritual he did not believe in, and he sailed to Europe. | Nel 1832 lasciò la sua chiesa, spiegando che non poteva più celebrare un rito in cui non credeva, e partì per l'Europa.
There he met the British writers he most admired, including the poets Wordsworth and Coleridge and the Scottish essayist Thomas Carlyle, who became a lifelong friend. | Lì conobbe gli scrittori britannici che ammirava di più, tra cui i poeti Wordsworth e Coleridge e il saggista scozzese Thomas Carlyle, che diventò un amico per la vita.

Back in America, he settled in the small town of Concord, Massachusetts, married Lidian Jackson, and began a new career as a lecturer and writer. | Tornato in America, si stabilì nella piccola città di Concord, nel Massachusetts, sposò Lidian Jackson e iniziò una nuova carriera come conferenziere e scrittore.
His home became the center of a group of thinkers known as the Transcendentalists, and he encouraged a young neighbor called Henry David Thoreau, who later built his famous cabin on land that Emerson owned at Walden Pond. | La sua casa diventò il centro di un gruppo di pensatori noti come trascendentalisti, e incoraggiò un giovane vicino di nome Henry David Thoreau, che in seguito costruì la sua famosa capanna su un terreno di proprietà di Emerson, a Walden Pond.
In 1842 his first son, Waldo, died of scarlet fever at the age of five, a loss that he never fully overcame. | Nel 1842 il primo figlio, Waldo, morì di scarlattina a cinque anni, una perdita che non superò mai del tutto.

For forty years he traveled across the United States giving lectures, often in small towns on the frontier, and he became the most famous intellectual in the country. | Per quarant'anni viaggiò negli Stati Uniti tenendo conferenze, spesso in piccole città della frontiera, e diventò l'intellettuale più famoso del paese.
He publicly opposed slavery, and in 1855 he wrote an enthusiastic letter to an unknown poet, Walt Whitman, greeting him at the beginning of a great career. | Si oppose pubblicamente alla schiavitù, e nel 1855 scrisse una lettera entusiasta a un poeta sconosciuto, Walt Whitman, salutandolo all'inizio di una grande carriera.
In his last years his memory slowly failed, and he died in Concord on April 27, 1882, remembered as the Sage of Concord. | Negli ultimi anni la memoria lo abbandonò a poco a poco, e morì a Concord il 27 aprile 1882, ricordato come il Saggio di Concord.
`,
      glossary: `
the life of Ralph Waldo Emerson=la vita di Ralph Waldo Emerson; was born in Boston=nacque a Boston; on May 25, 1803=il 25 maggio 1803; had produced ministers=aveva dato pastori; for several generations=da diverse generazioni; not yet eight=non ancora otto anni; very little money=pochissimo denaro; entered Harvard=entrò a Harvard; at fourteen=a quattordici anni; for a few years=per qualche anno; to become a minister=per diventare pastore
became the pastor=diventò pastore; whom he loved deeply=che amava profondamente; less than two years later=meno di due anni dopo; died of tuberculosis=morì di tubercolosi; at the age of nineteen=a diciannove anni; a long crisis=una lunga crisi; resigned from his church=lasciò la sua chiesa; could no longer=non poteva più; a ritual he did not believe in=un rito in cui non credeva; sailed to Europe=partì per l'Europa; he most admired=che ammirava di più; Scottish essayist=saggista scozzese; a lifelong friend=un amico per la vita
back in America=tornato in America; settled in=si stabilì a; small town=piccola città; a new career=una nuova carriera; known as=noti come; young neighbor=giovane vicino; Henry David Thoreau=Henry David Thoreau (scrittore americano); famous cabin=famosa capanna; Walden Pond=Walden Pond (laghetto vicino a Concord); died of scarlet fever=morì di scarlattina; at the age of five=a cinque anni; never fully overcame=non superò mai del tutto
for forty years=per quarant'anni; across the United States=negli Stati Uniti; giving lectures=tenendo conferenze; on the frontier=della frontiera; publicly opposed slavery=si oppose pubblicamente alla schiavitù; an enthusiastic letter=una lettera entusiasta; an unknown poet=un poeta sconosciuto; Walt Whitman=Walt Whitman (poeta americano); at the beginning of a great career=all'inizio di una grande carriera; in his last years=negli ultimi anni; his memory slowly failed=la memoria lo abbandonò a poco a poco; on April 27, 1882=il 27 aprile 1882; the Sage of Concord=il Saggio di Concord
`,
    },
    {
      slug: 'transcendentalism',
      level: 'B2',
      title: 'Emerson and Transcendentalism',
      titleIt: 'Emerson e il trascendentalismo',
      body: `
Transcendentalism was a movement of ideas that developed in New England in the 1830s, and Emerson was its most important voice. | Il trascendentalismo fu un movimento di idee nato nel New England negli anni Trenta dell'Ottocento, ed Emerson ne fu la voce più importante.
The name comes from the German philosopher Immanuel Kant, who had used the word transcendental for knowledge that does not come from the senses. | Il nome viene dal filosofo tedesco Immanuel Kant, che aveva usato la parola trascendentale per la conoscenza che non viene dai sensi.
Emerson used it more freely, to mean that human beings can know the most important truths directly, through intuition, without depending on books, priests, or tradition. | Emerson la usava più liberamente, per dire che gli esseri umani possono conoscere le verità più importanti direttamente, con l'intuizione, senza dipendere da libri, sacerdoti o tradizione.

At the center of his thought is the idea that God, or the divine, is not far away in heaven but present in nature and in every human soul. | Al centro del suo pensiero c'è l'idea che Dio, o il divino, non sia lontano in cielo ma presente nella natura e in ogni anima umana.
In a famous essay he called this universal spirit the Over-Soul: a single life that flows through all people and all things. | In un saggio famoso chiamò questo spirito universale l'Anima suprema: un'unica vita che scorre in tutte le persone e in tutte le cose.
If this is true, then each individual already has access to the truth, and the task of life is to listen to that inner voice. | Se è così, ogni individuo ha già accesso alla verità, e il compito della vita è ascoltare quella voce interiore.

This belief made Emerson a great optimist about human possibilities. | Questa convinzione fece di Emerson un grande ottimista sulle possibilità umane.
He thought that ordinary men and women were capable of much more than society expected of them, and that institutions such as churches, schools, and political parties often made people smaller by teaching them to imitate. | Pensava che uomini e donne comuni fossero capaci di molto più di quanto la società si aspettasse da loro, e che istituzioni come chiese, scuole e partiti politici spesso rendessero le persone più piccole insegnando loro a imitare.
He also believed in compensation, the idea that every loss in life is balanced by some gain, and every gain has its price. | Credeva anche nella compensazione, l'idea che ogni perdita nella vita sia bilanciata da un guadagno, e ogni guadagno abbia il suo prezzo.

Emerson was not a systematic philosopher, and he was not afraid to contradict himself. | Emerson non era un filosofo sistematico, e non aveva paura di contraddirsi.
His essays are made of brilliant single sentences rather than long arguments, and they are meant to wake readers up rather than to prove a theory. | I suoi saggi sono fatti di singole frasi brillanti più che di lunghi ragionamenti, e servono a risvegliare i lettori più che a dimostrare una teoria.
His influence on American culture was enormous: writers such as Thoreau, Whitman, and Emily Dickinson, and later the philosophers William James and John Dewey, all owed something to him. | La sua influenza sulla cultura americana fu enorme: scrittori come Thoreau, Whitman ed Emily Dickinson, e più tardi i filosofi William James e John Dewey, gli dovevano tutti qualcosa.
Even the German philosopher Friedrich Nietzsche read him with passion all his life. | Perfino il filosofo tedesco Friedrich Nietzsche lo lesse con passione per tutta la vita.
`,
      glossary: `
Emerson and Transcendentalism=Emerson e il trascendentalismo; a movement of ideas=un movimento di idee; New England=New England (nord-est degli Stati Uniti); in the 1830s=negli anni Trenta dell'Ottocento; its most important voice=la sua voce più importante; comes from=viene da; Immanuel Kant=Immanuel Kant (filosofo tedesco); does not come from the senses=non viene dai sensi; more freely=più liberamente; human beings=esseri umani; without depending on=senza dipendere da
at the center of his thought=al centro del suo pensiero; far away in heaven=lontano in cielo; every human soul=ogni anima umana; universal spirit=spirito universale; the Over-Soul=l'Anima suprema (saggio del 1841); a single life=un'unica vita; flows through=scorre in; all things=tutte le cose; if this is true=se è così; has access to=ha accesso a; the task of life=il compito della vita; inner voice=voce interiore
made Emerson a great optimist=fece di Emerson un grande ottimista; human possibilities=possibilità umane; capable of much more=capaci di molto più; expected of them=si aspettasse da loro; political parties=partiti politici; made people smaller=rendessero le persone più piccole; by teaching them to imitate=insegnando loro a imitare; every loss=ogni perdita; is balanced by=è bilanciata da; has its price=ha il suo prezzo
systematic philosopher=filosofo sistematico; was not afraid to contradict himself=non aveva paura di contraddirsi; are made of=sono fatti di; single sentences=singole frasi; long arguments=lunghi ragionamenti; are meant to=servono a; wake readers up=risvegliare i lettori; prove a theory=dimostrare una teoria; American culture=cultura americana; Emily Dickinson=Emily Dickinson (poetessa americana); William James=William James (filosofo americano); John Dewey=John Dewey (filosofo americano); owed something to him=gli dovevano qualcosa; Friedrich Nietzsche=Friedrich Nietzsche (filosofo tedesco); with passion=con passione; all his life=per tutta la vita
`,
    },
    {
      slug: 'nature',
      level: 'B2',
      work: true,
      title: 'Nature',
      titleIt: 'Natura',
      body: `
Nature, a short book published anonymously in 1836, is often considered the founding text of Transcendentalism. | Natura, un libro breve pubblicato in forma anonima nel 1836, è spesso considerato il testo fondatore del trascendentalismo.
It begins with a complaint: our age, Emerson says, looks backward and sees God and nature only through the eyes of earlier generations. | Comincia con una protesta: la nostra epoca, dice Emerson, guarda all'indietro e vede Dio e la natura solo con gli occhi delle generazioni passate.
Why should we not also enjoy an original relation to the universe? | Perché non dovremmo avere anche noi un rapporto originale con l'universo?

The most famous passage describes a walk across a bare common at twilight, on a cloudy winter evening. | Il passo più famoso descrive una passeggiata attraverso un prato spoglio al crepuscolo, in una nuvolosa sera d'inverno.
Without any special reason, Emerson feels a perfect joy, and in the woods he loses his sense of being a separate self. | Senza alcun motivo particolare, Emerson prova una gioia perfetta, e nei boschi perde la sensazione di essere un io separato.
He describes himself as a transparent eyeball: he is nothing, he sees all, and the currents of the universal being circulate through him. | Si descrive come un bulbo oculare trasparente: non è niente, vede tutto, e le correnti dell'essere universale scorrono attraverso di lui.
The image is strange, almost comic, but it expresses a mystical experience in which the boundary between the person and the world disappears. | L'immagine è strana, quasi comica, ma esprime un'esperienza mistica in cui il confine tra la persona e il mondo scompare.

The rest of the book explains the different ways in which nature serves us. | Il resto del libro spiega i diversi modi in cui la natura ci è utile.
First, it gives us practical benefits, which Emerson calls commodity: food, heat, and the materials we use to build. | Prima di tutto ci dà vantaggi pratici, che Emerson chiama utilità: cibo, calore e i materiali che usiamo per costruire.
Then it gives us beauty, which delights the eye and inspires art. | Poi ci dà la bellezza, che rallegra l'occhio e ispira l'arte.
It also gives us language, because our words for mental states come from natural things: we say that a person is upright, or that an idea is bright. | Ci dà anche il linguaggio, perché le nostre parole per gli stati mentali vengono dalle cose naturali: diciamo che una persona è retta, o che un'idea è brillante.
Finally, nature is a discipline that teaches us moral lessons, since every natural fact is a symbol of some spiritual fact. | Infine la natura è una disciplina che ci insegna lezioni morali, poiché ogni fatto naturale è il simbolo di un fatto spirituale.

At the end, Emerson goes further and suggests that the world exists, in a sense, inside the mind, as an expression of spirit. | Alla fine Emerson va oltre e suggerisce che il mondo esista, in un certo senso, dentro la mente, come espressione dello spirito.
His conclusion is an invitation to every reader: build, therefore, your own world. | La sua conclusione è un invito rivolto a ogni lettore: costruisci, dunque, il tuo mondo.
`,
      glossary: `
common=prato comune
published anonymously=pubblicato in forma anonima; the founding text=il testo fondatore; begins with a complaint=comincia con una protesta; our age=la nostra epoca; looks backward=guarda all'indietro; through the eyes of earlier generations=con gli occhi delle generazioni passate; why should we not=perché non dovremmo; an original relation to the universe=un rapporto originale con l'universo
the most famous passage=il passo più famoso; a bare common=un prato spoglio (common: terreno comunale); at twilight=al crepuscolo; a cloudy winter evening=una nuvolosa sera d'inverno; without any special reason=senza alcun motivo particolare; a perfect joy=una gioia perfetta; in the woods=nei boschi; a separate self=un io separato; describes himself as=si descrive come; a transparent eyeball=un bulbo oculare trasparente; he sees all=vede tutto; the currents of the universal being=le correnti dell'essere universale; circulate through him=scorrono attraverso di lui; almost comic=quasi comica; a mystical experience=un'esperienza mistica; the boundary between=il confine tra
the rest of the book=il resto del libro; serves us=ci è utile; practical benefits=vantaggi pratici; commodity=utilità (vantaggio materiale); delights the eye=rallegra l'occhio; inspires art=ispira l'arte; mental states=stati mentali; natural things=cose naturali; is upright=è retta (dritta, onesta); moral lessons=lezioni morali; every natural fact=ogni fatto naturale; a symbol of=un simbolo di; spiritual fact=fatto spirituale
goes further=va oltre; in a sense=in un certo senso; inside the mind=dentro la mente; an expression of spirit=un'espressione dello spirito; an invitation to every reader=un invito rivolto a ogni lettore; build, therefore, your own world=costruisci, dunque, il tuo mondo
`,
    },
    {
      slug: 'american-scholar',
      level: 'B2',
      work: true,
      title: 'The American Scholar',
      titleIt: "Lo studioso americano",
      body: `
On August 31, 1837, Emerson gave a speech at Harvard to the Phi Beta Kappa Society, an association of the best students, and called it The American Scholar. | Il 31 agosto 1837 Emerson tenne un discorso a Harvard davanti alla Phi Beta Kappa Society, un'associazione dei migliori studenti, e lo intitolò Lo studioso americano.
Its message was that the United States had been politically independent for sixty years, but was still culturally dependent on Europe. | Il suo messaggio era che gli Stati Uniti erano politicamente indipendenti da sessant'anni, ma ancora culturalmente dipendenti dall'Europa.
American writers imitated English models, and American students learned to admire the past instead of thinking for themselves. | Gli scrittori americani imitavano i modelli inglesi, e gli studenti americani imparavano ad ammirare il passato invece di pensare con la propria testa.

Emerson begins with an old fable: in the beginning, the gods divided Man into many men, so that he could be more useful, just as the hand is divided into fingers. | Emerson comincia con una vecchia favola: all'inizio gli dei divisero l'Uomo in tanti uomini, perché potesse essere più utile, così come la mano è divisa in dita.
The problem is that each person has become only a part, such as a farmer, a lawyer, or a sailor, and has forgotten the whole. | Il problema è che ogni persona è diventata solo una parte, come un contadino, un avvocato o un marinaio, e ha dimenticato l'insieme.
The true scholar, therefore, should not be a mere thinker or a bookworm, but what Emerson calls Man Thinking. | Il vero studioso, quindi, non dovrebbe essere un semplice pensatore o un topo di biblioteca, ma quello che Emerson chiama l'Uomo che pensa.

He then describes three influences that educate the scholar. | Descrive poi tre influenze che educano lo studioso.
The first is nature, which the scholar must study until he discovers that its laws are also the laws of his own mind. | La prima è la natura, che lo studioso deve studiare finché scopre che le sue leggi sono anche le leggi della propria mente.
The second is books, which are useful when they inspire us, but dangerous when we treat them as idols. | La seconda sono i libri, utili quando ci ispirano, ma pericolosi quando li trattiamo come idoli.
Books are for the scholar's idle times, Emerson says; when he can read God directly, he should not waste time reading other men's transcripts of their readings. | I libri sono per i momenti d'ozio dello studioso, dice Emerson; quando può leggere Dio direttamente, non dovrebbe perdere tempo a leggere le trascrizioni che altri uomini hanno fatto delle loro letture.
The third influence is action, because thought without experience is weak, and life itself is the scholar's dictionary. | La terza influenza è l'azione, perché il pensiero senza esperienza è debole, e la vita stessa è il dizionario dello studioso.

The speech ends with a call to independence: we will walk on our own feet, work with our own hands, and speak our own minds. | Il discorso si chiude con un appello all'indipendenza: cammineremo con i nostri piedi, lavoreremo con le nostre mani e diremo quello che pensiamo.
The writer Oliver Wendell Holmes, who was in the audience, later called it America's intellectual Declaration of Independence. | Lo scrittore Oliver Wendell Holmes, che era tra il pubblico, la definì più tardi la Dichiarazione d'indipendenza intellettuale dell'America.
`,
      glossary: `
The American Scholar=Lo studioso americano (discorso del 1837); on August 31, 1837=il 31 agosto 1837; gave a speech=tenne un discorso; Phi Beta Kappa Society=Phi Beta Kappa Society (associazione universitaria); an association of the best students=un'associazione dei migliori studenti; politically independent=politicamente indipendenti; for sixty years=da sessant'anni; culturally dependent on Europe=culturalmente dipendenti dall'Europa; English models=modelli inglesi; instead of thinking for themselves=invece di pensare con la propria testa
an old fable=una vecchia favola; in the beginning=all'inizio; divided Man into many men=divisero l'Uomo in tanti uomini; so that he could be more useful=perché potesse essere più utile; just as=così come; is divided into fingers=è divisa in dita; only a part=solo una parte; has forgotten the whole=ha dimenticato l'insieme; the true scholar=il vero studioso; a mere thinker=un semplice pensatore; a bookworm=un topo di biblioteca; Man Thinking=l'Uomo che pensa
three influences=tre influenze; his own mind=la propria mente; treat them as idols=li trattiamo come idoli; the scholar's idle times=i momenti d'ozio dello studioso; read God directly=leggere Dio direttamente; other men's transcripts of their readings=le trascrizioni che altri uomini hanno fatto delle loro letture; thought without experience=il pensiero senza esperienza; life itself=la vita stessa; the scholar's dictionary=il dizionario dello studioso
ends with a call to independence=si chiude con un appello all'indipendenza; walk on our own feet=cammineremo con i nostri piedi; work with our own hands=lavoreremo con le nostre mani; speak our own minds=diremo quello che pensiamo; Oliver Wendell Holmes=Oliver Wendell Holmes (scrittore e medico americano); in the audience=tra il pubblico; America's intellectual Declaration of Independence=la Dichiarazione d'indipendenza intellettuale dell'America
`,
    },
    {
      slug: 'divinity-school',
      level: 'B2',
      work: true,
      title: 'The Divinity School Address',
      titleIt: 'Il discorso alla Facoltà di teologia',
      body: `
On July 15, 1838, a small group of students who were about to become ministers invited Emerson to speak at Harvard Divinity School, the university's school of theology. | Il 15 luglio 1838 un piccolo gruppo di studenti che stavano per diventare pastori invitò Emerson a parlare alla Harvard Divinity School, la facoltà di teologia dell'università.
The speech he gave that evening caused one of the biggest scandals of his life. | Il discorso che tenne quella sera provocò uno dei più grandi scandali della sua vita.

He began by describing the beauty of summer and the moral sense that every person feels within. | Cominciò descrivendo la bellezza dell'estate e il senso morale che ogni persona sente dentro di sé.
This religious sentiment, he said, is the real source of religion, and it cannot be received from someone else; it can only be awakened. | Questo sentimento religioso, disse, è la vera fonte della religione, e non si può ricevere da un altro; si può solo risvegliare.
Then he criticized what he called historical Christianity. | Poi criticò quello che chiamava il cristianesimo storico.
In his view, the churches had made a mistake by turning Jesus into a god to be worshipped, instead of seeing him as a man who had understood that God lives in every human being. | Secondo lui le chiese avevano sbagliato a trasformare Gesù in un dio da adorare, invece di vederlo come un uomo che aveva capito che Dio vive in ogni essere umano.
He also argued that miracles were not the proof of religion, and that the real miracle is life itself. | Sostenne anche che i miracoli non erano la prova della religione, e che il vero miracolo è la vita stessa.

Emerson was equally hard on the preachers of his time. | Emerson fu altrettanto duro con i predicatori del suo tempo.
He told the story of a sermon he had heard on a snowy day: the snowstorm outside the window was real, while the preacher inside seemed like a ghost, because nothing in his words came from his own life. | Raccontò di una predica che aveva ascoltato in un giorno di neve: la tempesta di neve fuori dalla finestra era reale, mentre il predicatore sembrava un fantasma, perché niente nelle sue parole veniva dalla sua vita.
His advice to the young students was to forget conventions and to speak from their own experience, daring to love God without a mediator. | Il suo consiglio ai giovani studenti fu di dimenticare le convenzioni e di parlare a partire dalla propria esperienza, osando amare Dio senza intermediari.

Many professors were furious, and newspapers accused Emerson of atheism and of corrupting young people. | Molti professori furono furiosi, e i giornali accusarono Emerson di ateismo e di corrompere i giovani.
He did not reply to the attacks, but he was not invited to speak at Harvard again for almost thirty years. | Lui non rispose agli attacchi, ma non fu più invitato a parlare a Harvard per quasi trent'anni.
Today the address is seen as an important moment in the history of religious freedom in America. | Oggi quel discorso è visto come un momento importante nella storia della libertà religiosa in America.
`,
      glossary: `
The Divinity School Address=Il discorso alla Facoltà di teologia (1838); on July 15, 1838=il 15 luglio 1838; a small group of students=un piccolo gruppo di studenti; were about to become ministers=stavano per diventare pastori; Harvard Divinity School=Harvard Divinity School (facoltà di teologia di Harvard); the university's school of theology=la facoltà di teologia dell'università; that evening=quella sera; caused one of the biggest scandals=provocò uno dei più grandi scandali
began by describing=cominciò descrivendo; the beauty of summer=la bellezza dell'estate; moral sense=senso morale; feels within=sente dentro di sé; religious sentiment=sentimento religioso; the real source of religion=la vera fonte della religione; from someone else=da un altro; it can only be awakened=si può solo risvegliare; historical Christianity=il cristianesimo storico; in his view=secondo lui; made a mistake=avevano sbagliato; by turning Jesus into a god=a trasformare Gesù in un dio; to be worshipped=da adorare; every human being=ogni essere umano; the proof of religion=la prova della religione; the real miracle=il vero miracolo; life itself=la vita stessa
equally hard on=altrettanto duro con; the preachers of his time=i predicatori del suo tempo; on a snowy day=in un giorno di neve; the snowstorm outside the window=la tempesta di neve fuori dalla finestra; seemed like a ghost=sembrava un fantasma; came from his own life=veniva dalla sua vita; forget conventions=dimenticare le convenzioni; from their own experience=a partire dalla propria esperienza; daring to love God=osando amare Dio; without a mediator=senza intermediari
accused Emerson of atheism=accusarono Emerson di ateismo; corrupting young people=corrompere i giovani; did not reply to the attacks=non rispose agli attacchi; for almost thirty years=per quasi trent'anni; is seen as=è visto come; religious freedom=libertà religiosa
`,
    },
    {
      slug: 'self-reliance',
      level: 'B2',
      work: true,
      title: 'Self-Reliance',
      titleIt: 'Fiducia in se stessi',
      body: `
Self-Reliance, published in 1841 in Emerson's first collection of essays, is his most famous work and one of the most influential texts in American culture. | Fiducia in se stessi, pubblicato nel 1841 nella prima raccolta di saggi di Emerson, è la sua opera più famosa e uno dei testi più influenti della cultura americana.
Its central idea can be summed up in two words that appear early in the essay: trust thyself. | La sua idea centrale si può riassumere in due parole che compaiono all'inizio del saggio: fidati di te stesso.

Emerson starts from a simple observation. | Emerson parte da un'osservazione semplice.
When we read the work of a genius, we often recognize in it thoughts that we had ourselves but rejected because they were ours. | Quando leggiamo l'opera di un genio, spesso vi riconosciamo pensieri che avevamo avuto anche noi ma che abbiamo scartato perché erano nostri.
To believe your own thought, and to believe that what is true for you in your private heart is true for all people, that, he says, is genius. | Credere nel proprio pensiero, e credere che ciò che è vero per te nel profondo del cuore sia vero per tutti, questo, dice, è il genio.
Children and young people still have this confidence, but adults lose it because they worry too much about what others think. | I bambini e i ragazzi hanno ancora questa fiducia, ma gli adulti la perdono perché si preoccupano troppo di ciò che pensano gli altri.

For this reason, society is described as a conspiracy against the independence of each of its members, and its favorite virtue is conformity. | Per questo la società è descritta come una cospirazione contro l'indipendenza di ciascuno dei suoi membri, e la sua virtù preferita è il conformismo.
Emerson also attacks the fear of contradicting what we said yesterday. | Emerson attacca anche la paura di contraddire quello che abbiamo detto ieri.
In one of his most quoted lines, he writes that a foolish consistency is the hobgoblin of little minds. | In una delle sue frasi più citate scrive che una coerenza sciocca è lo spauracchio delle menti piccole.
To be great, he adds, is to be misunderstood, and he reminds us that Socrates, Jesus, Galileo, and Newton were all misunderstood in their time. | Essere grandi, aggiunge, significa essere fraintesi, e ricorda che Socrate, Gesù, Galileo e Newton furono tutti fraintesi ai loro tempi.

The essay ends by criticizing other forms of dependence: on traditional prayers, on travel to famous places, and on property and political parties. | Il saggio si chiude criticando altre forme di dipendenza: dalle preghiere tradizionali, dai viaggi verso luoghi famosi, dalla proprietà e dai partiti politici.
Nothing, Emerson concludes, can bring you peace but yourself. | Niente, conclude Emerson, può darti la pace se non te stesso.
It is important to understand that self-reliance, for him, did not mean selfishness. | È importante capire che la fiducia in se stessi, per lui, non significava egoismo.
Since the same divine spirit lives in everyone, trusting your deepest self is a way of trusting something larger than yourself. | Poiché lo stesso spirito divino vive in tutti, fidarsi del proprio io più profondo è un modo di fidarsi di qualcosa di più grande di sé.
`,
      glossary: `
Self-Reliance=Fiducia in se stessi (saggio, 1841); self-reliance=fiducia in se stessi; Emerson's first collection of essays=la prima raccolta di saggi di Emerson; most influential texts=testi più influenti; American culture=cultura americana; central idea=idea centrale; can be summed up=si può riassumere; early in the essay=all'inizio del saggio; trust thyself=fidati di te stesso (forma antica)
starts from=parte da; the work of a genius=l'opera di un genio; we had ourselves=avevamo avuto anche noi; because they were ours=perché erano nostri; your own thought=il proprio pensiero; in your private heart=nel profondo del cuore; true for all people=vero per tutti; that, he says, is genius=questo, dice, è il genio; this confidence=questa fiducia; worry too much about=si preoccupano troppo di; what others think=ciò che pensano gli altri
for this reason=per questo; a conspiracy against=una cospirazione contro; each of its members=ciascuno dei suoi membri; favorite virtue=virtù preferita; the fear of contradicting=la paura di contraddire; one of his most quoted lines=una delle sue frasi più citate; a foolish consistency=una coerenza sciocca; the hobgoblin of little minds=lo spauracchio delle menti piccole; to be great=essere grandi; to be misunderstood=essere fraintesi; Socrates=Socrate; Galileo=Galileo; Newton=Newton; in their time=ai loro tempi
ends by criticizing=si chiude criticando; other forms of dependence=altre forme di dipendenza; traditional prayers=preghiere tradizionali; famous places=luoghi famosi; political parties=partiti politici; can bring you peace but yourself=può darti la pace se non te stesso; the same divine spirit=lo stesso spirito divino; your deepest self=il proprio io più profondo; a way of trusting=un modo di fidarsi; larger than yourself=più grande di sé
`,
    },
    {
      slug: 'experience',
      level: 'B2',
      work: true,
      title: 'Experience',
      titleIt: "L'esperienza",
      body: `
Experience, published in 1844 in Emerson's second collection of essays, is very different from the confident tone of Self-Reliance. | L'esperienza, pubblicato nel 1844 nella seconda raccolta di saggi di Emerson, è molto diverso dal tono sicuro di Fiducia in se stessi.
He wrote it after the death of his son Waldo, and many critics consider it his deepest and most honest essay. | Lo scrisse dopo la morte del figlio Waldo, e molti critici lo considerano il suo saggio più profondo e più sincero.

It opens with a question: where do we find ourselves? | Si apre con una domanda: dove ci troviamo?
Emerson compares life to a staircase: we wake up and find ourselves on a stair, with stairs below us that we seem to have climbed and stairs above us that go up out of sight. | Emerson paragona la vita a una scala: ci svegliamo e ci troviamo su un gradino, con gradini sotto di noi che sembriamo aver salito e gradini sopra di noi che salgono fuori dalla nostra vista.
We live in a kind of fog, half asleep, and we never seem to touch reality directly. | Viviamo in una specie di nebbia, mezzo addormentati, e non sembriamo mai toccare direttamente la realtà.

The most surprising pages concern grief. | Le pagine più sorprendenti riguardano il dolore.
Emerson admits, with painful honesty, that the death of his son did not touch him as deeply as he expected. | Emerson ammette, con un'onestà dolorosa, che la morte del figlio non lo ha toccato così profondamente come si aspettava.
The only thing grief has taught him, he says, is how shallow it is: even our worst suffering seems to slide over us without changing who we are. | L'unica cosa che il dolore gli ha insegnato, dice, è quanto sia superficiale: anche la nostra sofferenza peggiore sembra scivolarci addosso senza cambiare chi siamo.
This is not coldness, but a terrible discovery about the distance between the self and the world. | Non è freddezza, ma una scoperta terribile sulla distanza tra l'io e il mondo.

Emerson then describes the forces that shape our experience, which he calls the lords of life, such as illusion, temperament, surprise, and reality. | Emerson descrive poi le forze che danno forma alla nostra esperienza, che chiama i signori della vita, come l'illusione, il temperamento, la sorpresa e la realtà.
Our moods color everything we see, and we pass from one mood to another without control. | I nostri stati d'animo colorano tutto ciò che vediamo, e passiamo da uno all'altro senza controllo.
His practical advice is modest: we should accept the present moment, do the work in front of us, and stop expecting life to be perfect. | Il suo consiglio pratico è modesto: dovremmo accettare il momento presente, fare il lavoro che abbiamo davanti e smettere di aspettarci che la vita sia perfetta.
To fill the hour, he writes, that is happiness. | Riempire l'ora, scrive, questa è la felicità.
Yet the essay ends with hope, saying that justice will still win in the end, and that the true romance of the world is the transformation of genius into practical power. | Eppure il saggio si chiude con speranza, dicendo che la giustizia alla fine vincerà ancora, e che il vero romanzo del mondo è la trasformazione del genio in potere pratico.
`,
      glossary: `
Emerson's second collection of essays=la seconda raccolta di saggi di Emerson; the confident tone=il tono sicuro; Self-Reliance=Fiducia in se stessi (saggio, 1841); the death of his son=la morte del figlio; deepest and most honest essay=saggio più profondo e più sincero
opens with a question=si apre con una domanda; where do we find ourselves=dove ci troviamo; compares life to a staircase=paragona la vita a una scala; on a stair=su un gradino; below us=sotto di noi; we seem to have climbed=sembriamo aver salito; above us=sopra di noi; go up out of sight=salgono fuori dalla nostra vista; a kind of fog=una specie di nebbia; half asleep=mezzo addormentati; touch reality directly=toccare direttamente la realtà
the most surprising pages=le pagine più sorprendenti; concern grief=riguardano il dolore; with painful honesty=con un'onestà dolorosa; as deeply as he expected=così profondamente come si aspettava; the only thing grief has taught him=l'unica cosa che il dolore gli ha insegnato; how shallow it is=quanto sia superficiale; worst suffering=sofferenza peggiore; slide over us=scivolarci addosso; who we are=chi siamo; a terrible discovery=una scoperta terribile; the distance between the self and the world=la distanza tra l'io e il mondo
shape our experience=danno forma alla nostra esperienza; the lords of life=i signori della vita; our moods=i nostri stati d'animo; color everything we see=colorano tutto ciò che vediamo; from one mood to another=da uno stato d'animo all'altro; without control=senza controllo; practical advice=consiglio pratico; the present moment=il momento presente; in front of us=davanti a noi; stop expecting=smettere di aspettarsi; to fill the hour=riempire l'ora; that is happiness=questa è la felicità; will still win in the end=alla fine vincerà ancora; the true romance of the world=il vero romanzo del mondo; practical power=potere pratico
`,
    },
  ]),
};
