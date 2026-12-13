// Edgar Allan Poe: vita e spiegazione delle opere principali, tutti testi scritti da noi (livello B2),
// con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Edgar=Edgar (nome); Allan=Allan (secondo nome, dal padre adottivo); Poe=Poe (cognome); Poe's=di Poe
Arthur=Arthur (nome); Athena=Atena; Atlantic=Atlantico; Auguste=Auguste (nome); Baltimore=Baltimora; Baudelaire=Baudelaire (poeta francese); Boston=Boston; C=C (iniziale); Charles=Charles (nome); Clemm=Clemm (cognome); Conan=Conan (Conan Doyle); Doyle=Doyle (Conan Doyle); Dupin=Dupin (l'investigatore); H=H (iniziale); Holmes=Holmes (Sherlock Holmes); John=John (nome); Jules=Jules (nome); Lenore=Lenore (nome); Lovecraft=Lovecraft (scrittore americano); Madeline=Madeline (nome); Maria=Maria (nome); Morgue=Morgue (Rue Morgue: via immaginaria); P=P (iniziale); Philadelphia=Filadelfia; Richmond=Richmond (città della Virginia); Roderick=Roderick (nome); Rue=rue (francese: via); Sherlock=Sherlock (nome); Stephen=Stephen (nome); Usher=Usher (cognome); Ushers=gli Usher; Verne=Verne (scrittore francese); Virginia=Virginia (Stato americano; nome); York=York (New York)
`;

export default {
  author: {
    slug: 'poe',
    name: 'Edgar Allan Poe',
    born: 1809,
    died: 1849,
    country: 'Stati Uniti',
    summary: 'Maestro del racconto del terrore e inventore del giallo moderno: la sua vita breve e infelice somiglia ai suoi racconti.',
    voice: 'en-US-Neural2-D',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Edgar Allan Poe',
      titleIt: 'La vita di Edgar Allan Poe',
      body: `
Edgar Poe was born in Boston on January 19, 1809, the son of two traveling actors. | Edgar Poe nacque a Boston il 19 gennaio 1809, figlio di due attori girovaghi.
His father abandoned the family, and in 1811 his mother died of tuberculosis in Richmond, Virginia, when Edgar was not yet three. | Il padre abbandonò la famiglia, e nel 1811 la madre morì di tubercolosi a Richmond, in Virginia, quando Edgar non aveva ancora tre anni.
He was taken in by John Allan, a rich tobacco merchant, and his wife, who gave him their name but never formally adopted him. | Fu accolto da John Allan, un ricco commerciante di tabacco, e da sua moglie, che gli diedero il loro cognome ma non lo adottarono mai ufficialmente.

As a boy he spent five years at school in England, and in 1826 he entered the University of Virginia, where he was an excellent student but ran up heavy gambling debts. | Da ragazzo passò cinque anni a scuola in Inghilterra, e nel 1826 entrò all'Università della Virginia, dove fu un ottimo studente ma accumulò pesanti debiti di gioco.
John Allan refused to pay them, and after a bitter quarrel Poe left home. | John Allan si rifiutò di pagarli, e dopo un litigio amaro Poe se ne andò di casa.
He joined the army under a false name, published his first small book of poems in 1827, and later entered the military academy at West Point, where he got himself expelled on purpose. | Si arruolò nell'esercito con un nome falso, pubblicò il suo primo libretto di poesie nel 1827, e più tardi entrò all'accademia militare di West Point, da cui si fece espellere di proposito.

He then moved to Baltimore to live with his aunt, Maria Clemm, and in 1836 he married her daughter Virginia, his cousin, who was only thirteen years old. | Si trasferì poi a Baltimora per vivere con la zia, Maria Clemm, e nel 1836 sposò sua figlia Virginia, sua cugina, che aveva solo tredici anni.
For the rest of his life he worked for magazines in Richmond, Philadelphia, and New York, writing stories, poems, and sharp reviews that made him many enemies. | Per il resto della vita lavorò per diverse riviste a Richmond, a Filadelfia e a New York, scrivendo racconti, poesie e recensioni pungenti che gli procurarono molti nemici.
He was one of the first Americans to try to live entirely by writing, and he was almost always poor. | Fu uno dei primi americani a cercare di vivere solo di scrittura, e fu quasi sempre povero.

In 1845 his poem The Raven made him famous overnight, but it brought him very little money. | Nel 1845 la poesia Il corvo lo rese famoso dall'oggi al domani, ma gli portò pochissimo denaro.
Two years later Virginia died of tuberculosis, and Poe never recovered from the loss. | Due anni dopo Virginia morì di tubercolosi, e Poe non si riprese mai dalla perdita.
In October 1849 he was found in a street in Baltimore, delirious and wearing someone else's clothes, and he died in a hospital four days later, on October 7, at the age of forty. | Nell'ottobre 1849 fu trovato in una strada di Baltimora, in delirio e con addosso i vestiti di un altro, e morì in ospedale quattro giorni dopo, il 7 ottobre, a quarant'anni.
The cause of his death remains a mystery. | La causa della sua morte resta un mistero.
After his death, a rival writer published a cruel obituary that described him as a drunk and a madman, and this false image lasted for a long time. | Dopo la sua morte uno scrittore rivale pubblicò un necrologio crudele che lo descriveva come un ubriacone e un pazzo, e questa falsa immagine durò a lungo.
`,
      glossary: `
the life of Edgar Allan Poe=la vita di Edgar Allan Poe; was born in Boston=nacque a Boston; on January 19, 1809=il 19 gennaio 1809; traveling actors=attori girovaghi; abandoned the family=abbandonò la famiglia; died of tuberculosis=morì di tubercolosi; Richmond, Virginia=Richmond, in Virginia; not yet three=non ancora tre anni; was taken in by=fu accolto da; John Allan=John Allan (padre adottivo di Poe); a rich tobacco merchant=un ricco commerciante di tabacco; gave him their name=gli diedero il loro cognome; never formally adopted him=non lo adottarono mai ufficialmente
as a boy=da ragazzo; five years at school=cinque anni a scuola; the University of Virginia=l'Università della Virginia; an excellent student=un ottimo studente; ran up heavy gambling debts=accumulò pesanti debiti di gioco; refused to pay them=si rifiutò di pagarli; a bitter quarrel=un litigio amaro; left home=se ne andò di casa; joined the army=si arruolò nell'esercito; under a false name=con un nome falso; his first small book of poems=il suo primo libretto di poesie; the military academy=l'accademia militare; West Point=West Point (accademia militare americana); got himself expelled on purpose=si fece espellere di proposito
his aunt, Maria Clemm=la zia, Maria Clemm; his cousin=sua cugina; only thirteen years old=solo tredici anni; for the rest of his life=per il resto della vita; worked for magazines=lavorò per riviste; sharp reviews=recensioni pungenti; made him many enemies=gli procurarono molti nemici; one of the first Americans=uno dei primi americani; to live entirely by writing=vivere solo di scrittura; almost always poor=quasi sempre povero
The Raven=Il corvo (poesia, 1845); made him famous overnight=lo rese famoso dall'oggi al domani; very little money=pochissimo denaro; two years later=due anni dopo; never recovered from the loss=non si riprese mai dalla perdita; in October 1849=nell'ottobre 1849; was found in a street=fu trovato in una strada; wearing someone else's clothes=con addosso i vestiti di un altro; four days later=quattro giorni dopo; on October 7=il 7 ottobre; at the age of forty=a quarant'anni; remains a mystery=resta un mistero; a rival writer=uno scrittore rivale; a cruel obituary=un necrologio crudele; a drunk and a madman=un ubriacone e un pazzo; this false image=questa falsa immagine; for a long time=a lungo
`,
    },
    {
      slug: 'tales-of-terror',
      level: 'B2',
      work: true,
      title: 'The Tales of Terror',
      titleIt: 'I racconti del terrore',
      body: `
Poe is best known for his short tales of horror, in which fear comes less from ghosts and monsters than from the human mind itself. | Poe è noto soprattutto per i suoi brevi racconti dell'orrore, in cui la paura nasce meno da fantasmi e mostri che dalla mente umana stessa.
Many of them are told by narrators who are sick, obsessed, or mad, and who try to convince the reader that they are perfectly reasonable. | Molti sono raccontati da narratori malati, ossessionati o pazzi, che cercano di convincere il lettore di essere perfettamente ragionevoli.

In The Tell-Tale Heart, published in 1843, the narrator insists from the first line that he is not mad. | In Il cuore rivelatore, pubblicato nel 1843, il narratore insiste fin dalla prima riga di non essere pazzo.
He lives with an old man whom he loves, but he cannot bear the old man's pale blue eye, which looks to him like the eye of a vulture. | Vive con un vecchio a cui vuole bene, ma non sopporta il suo occhio azzurro e pallido, che gli sembra l'occhio di un avvoltoio.
After watching him every night for a week, he kills him, cuts up the body, and hides it under the floor. | Dopo averlo spiato ogni notte per una settimana, lo uccide, fa a pezzi il corpo e lo nasconde sotto il pavimento.
When the police arrive, he calmly invites them to sit in the very room where the body is hidden. | Quando arriva la polizia, la invita con calma a sedersi proprio nella stanza in cui è nascosto il corpo.
But soon he begins to hear a low, regular beating, louder and louder, which he believes is the dead man's heart, until he can no longer stand it and confesses his crime. | Ma presto comincia a sentire un battito basso e regolare, sempre più forte, che crede sia il cuore del morto, finché non riesce più a sopportarlo e confessa il delitto.
The real subject of the story is guilt, which grows inside the murderer until it destroys him. | Il vero tema del racconto è il senso di colpa, che cresce dentro l'assassino fino a distruggerlo.

The Fall of the House of Usher, from 1839, is told by a man who visits his childhood friend Roderick Usher in a gloomy old mansion. | La caduta della casa Usher, del 1839, è raccontata da un uomo che va a trovare il suo amico d'infanzia Roderick Usher in una cupa e vecchia dimora.
Roderick suffers from a nervous illness that makes all his senses painfully sharp, and his twin sister Madeline is slowly dying of a mysterious disease. | Roderick soffre di una malattia nervosa che rende tutti i suoi sensi dolorosamente acuti, e la sua sorella gemella Madeline sta morendo lentamente di una malattia misteriosa.
When Madeline seems to die, the two men place her body in a vault under the house, but days later, during a terrible storm, she appears at the door, covered in blood, and falls dead on her brother, who dies of terror. | Quando Madeline sembra morire, i due uomini mettono il suo corpo in una cripta sotto la casa, ma giorni dopo, durante una tempesta terribile, lei compare sulla porta, coperta di sangue, e cade morta sul fratello, che muore di terrore.
As the narrator escapes, the whole house cracks in two and sinks into the dark lake in front of it. | Mentre il narratore fugge, l'intera casa si spacca in due e sprofonda nel lago scuro che le sta davanti.
The house and the family are one thing, and when the last of the Ushers dies, the building dies too. | La casa e la famiglia sono una cosa sola, e quando muore l'ultimo degli Usher muore anche l'edificio.

The fear of being buried alive, which appears in this story and in several others, was very real in Poe's time, when doctors could not always be sure that a person was dead. | La paura di essere sepolti vivi, che compare in questo racconto e in molti altri, era molto reale ai tempi di Poe, quando i medici non sempre potevano essere sicuri che una persona fosse morta.
`,
      glossary: `
bear=sopportare; stand=sopportare
the tales of terror=i racconti del terrore; is best known for=è noto soprattutto per; short tales of horror=brevi racconti dell'orrore; fear comes less from ghosts and monsters than from=la paura nasce meno da fantasmi e mostri che da; the human mind itself=la mente umana stessa; sick, obsessed, or mad=malati, ossessionati o pazzi; convince the reader=convincere il lettore; perfectly reasonable=perfettamente ragionevoli
The Tell-Tale Heart=Il cuore rivelatore (racconto, 1843); from the first line=fin dalla prima riga; he is not mad=non è pazzo; an old man=un vecchio; cannot bear=non sopporta; the old man's pale blue eye=l'occhio azzurro e pallido del vecchio; the eye of a vulture=l'occhio di un avvoltoio; every night for a week=ogni notte per una settimana; cuts up the body=fa a pezzi il corpo; under the floor=sotto il pavimento; calmly invites them=li invita con calma; the very room=proprio la stanza; a low, regular beating=un battito basso e regolare; louder and louder=sempre più forte; the dead man's heart=il cuore del morto; can no longer stand it=non riesce più a sopportarlo; confesses his crime=confessa il delitto; the real subject=il vero tema; inside the murderer=dentro l'assassino
The Fall of the House of Usher=La caduta della casa Usher (racconto, 1839); his childhood friend=il suo amico d'infanzia; Roderick Usher=Roderick Usher (personaggio); a gloomy old mansion=una cupa e vecchia dimora; a nervous illness=una malattia nervosa; painfully sharp=dolorosamente acuti; his twin sister Madeline=la sua sorella gemella Madeline; a mysterious disease=una malattia misteriosa; a vault under the house=una cripta sotto la casa; days later=giorni dopo; covered in blood=coperta di sangue; falls dead on her brother=cade morta sul fratello; dies of terror=muore di terrore; cracks in two=si spacca in due; sinks into the dark lake=sprofonda nel lago scuro; in front of it=davanti; are one thing=sono una cosa sola; the last of the Ushers=l'ultimo degli Usher
being buried alive=essere sepolti vivi; in Poe's time=ai tempi di Poe; could not always be sure=non sempre potevano essere sicuri
`,
    },
    {
      slug: 'detective',
      level: 'B2',
      work: true,
      title: 'The Inventor of the Detective Story',
      titleIt: "L'inventore del racconto poliziesco",
      body: `
In 1841 Poe published The Murders in the Rue Morgue, which is generally considered the first modern detective story. | Nel 1841 Poe pubblicò I delitti della Rue Morgue, generalmente considerato il primo racconto poliziesco moderno.
Its hero is C. Auguste Dupin, a poor but brilliant gentleman who lives in Paris with the unnamed narrator, his friend and admirer. | Il protagonista è C. Auguste Dupin, un gentiluomo povero ma geniale che vive a Parigi con il narratore senza nome, suo amico e ammiratore.
Dupin solves crimes not by chasing criminals but by sitting in his room and reasoning, a method Poe called ratiocination. | Dupin risolve i delitti non inseguendo i criminali ma restando seduto nella sua stanza a ragionare, un metodo che Poe chiamò raziocinio.

In the story, an old woman and her daughter are found brutally murdered in a locked room on the fourth floor of a house in the Rue Morgue. | Nel racconto, una donna anziana e sua figlia vengono trovate assassinate brutalmente in una stanza chiusa a chiave al quarto piano di una casa della Rue Morgue.
The police are confused: there is no way in or out, money has been left on the floor, and the witnesses heard a strange voice that each of them thought was speaking a different foreign language. | La polizia è confusa: non c'è modo di entrare né di uscire, il denaro è rimasto sul pavimento, e i testimoni hanno sentito una voce strana che ognuno di loro credeva parlasse una lingua straniera diversa.
Dupin examines the details that the police have ignored, such as a broken nail in a window and a tuft of hair that is not human. | Dupin esamina i dettagli che la polizia ha trascurato, come un chiodo rotto in una finestra e un ciuffo di peli che non sono umani.
He concludes that the murderer was an orangutan that had escaped from a sailor, and he proves it by placing an advertisement in a newspaper. | Conclude che l'assassino era un orango scappato a un marinaio, e lo dimostra pubblicando un annuncio su un giornale.

Dupin appears in two more stories. | Dupin compare in altri due racconti.
In The Purloined Letter, from 1844, a government minister has stolen a compromising letter, and the police search his apartment for months without finding it. | In La lettera rubata, del 1844, un ministro ha rubato una lettera compromettente, e la polizia perquisisce il suo appartamento per mesi senza trovarla.
Dupin understands that the minister, who is clever, has hidden it in the most obvious place, a card rack in plain sight, where nobody would think of looking. | Dupin capisce che il ministro, che è astuto, l'ha nascosta nel posto più ovvio, un portalettere in piena vista, dove a nessuno verrebbe in mente di cercare.

With these three stories Poe created almost all the elements of the genre: the brilliant amateur detective, the friend who tells the story, the slow and unimaginative police, the locked room, and the final explanation in which the solution is revealed. | Con questi tre racconti Poe creò quasi tutti gli elementi del genere: il geniale investigatore dilettante, l'amico che racconta la storia, la polizia lenta e senza fantasia, la stanza chiusa e la spiegazione finale in cui si rivela la soluzione.
Arthur Conan Doyle, who created Sherlock Holmes more than forty years later, openly admitted his debt, asking where the detective story was before Poe breathed the breath of life into it. | Arthur Conan Doyle, che creò Sherlock Holmes più di quarant'anni dopo, riconobbe apertamente il suo debito, chiedendosi dove fosse il racconto poliziesco prima che Poe gli soffiasse dentro la vita.
Today the most important American prize for crime writing is still called the Edgar Award in his honor. | Ancora oggi il premio americano più importante per la narrativa poliziesca si chiama Edgar Award in suo onore.
`,
      glossary: `
the inventor of the detective story=l'inventore del racconto poliziesco; The Murders in the Rue Morgue=I delitti della Rue Morgue (racconto, 1841); Rue Morgue=Rue Morgue (via immaginaria di Parigi); generally considered=generalmente considerato; the first modern detective story=il primo racconto poliziesco moderno; C. Auguste Dupin=C. Auguste Dupin (l'investigatore di Poe); a poor but brilliant gentleman=un gentiluomo povero ma geniale; the unnamed narrator=il narratore senza nome; his friend and admirer=suo amico e ammiratore; solves crimes=risolve i delitti; chasing criminals=inseguendo i criminali; ratiocination=raziocinio (ragionamento rigoroso)
an old woman and her daughter=una donna anziana e sua figlia; brutally murdered=assassinate brutalmente; a locked room=una stanza chiusa a chiave; on the fourth floor=al quarto piano; no way in or out=non c'è modo di entrare né di uscire; has been left on the floor=è rimasto sul pavimento; the witnesses=i testimoni; a strange voice=una voce strana; a different foreign language=una lingua straniera diversa; examines the details=esamina i dettagli; a broken nail=un chiodo rotto; a tuft of hair=un ciuffo di peli; an orangutan=un orango; had escaped from a sailor=scappato a un marinaio; placing an advertisement=pubblicando un annuncio
appears in two more stories=compare in altri due racconti; The Purloined Letter=La lettera rubata (racconto, 1844); a government minister=un ministro; a compromising letter=una lettera compromettente; search his apartment=perquisisce il suo appartamento; for months=per mesi; without finding it=senza trovarla; the most obvious place=il posto più ovvio; a card rack=un portalettere; in plain sight=in piena vista; nobody would think of looking=a nessuno verrebbe in mente di cercare
almost all the elements of the genre=quasi tutti gli elementi del genere; amateur detective=investigatore dilettante; who tells the story=che racconta la storia; slow and unimaginative police=polizia lenta e senza fantasia; the final explanation=la spiegazione finale; the solution is revealed=si rivela la soluzione; Arthur Conan Doyle=Arthur Conan Doyle (scrittore scozzese); Sherlock Holmes=Sherlock Holmes (il detective di Conan Doyle); more than forty years later=più di quarant'anni dopo; openly admitted his debt=riconobbe apertamente il suo debito; breathed the breath of life into it=gli soffiasse dentro la vita; crime writing=narrativa poliziesca; the Edgar Award=l'Edgar Award (premio per i gialli); in his honor=in suo onore
`,
    },
    {
      slug: 'raven',
      level: 'B2',
      work: true,
      title: 'The Raven',
      titleIt: 'Il corvo',
      body: `
The Raven, published in January 1845, is one of the most famous poems in American literature. | Il corvo, pubblicato nel gennaio 1845, è una delle poesie più famose della letteratura americana.
It became popular immediately and was reprinted, recited, and parodied all over the country, so that people even started calling Poe "the Raven." | Diventò subito popolare e fu ristampata, recitata e parodiata in tutto il paese, tanto che la gente cominciò a chiamare Poe «il Corvo».

The poem is told by a young man who is sitting alone in his room at midnight, on a cold night in December. | La poesia è raccontata da un giovane seduto da solo nella sua stanza a mezzanotte, in una fredda notte di dicembre.
He is reading old books, trying to forget his sorrow for the death of a beautiful young woman named Lenore, whom he loved. | Legge vecchi libri, cercando di dimenticare il dolore per la morte di una bella ragazza di nome Lenore, che amava.
Suddenly he hears a tapping at his door, but when he opens it, he finds only darkness. | All'improvviso sente bussare alla porta, ma quando apre trova solo l'oscurità.
Then the tapping comes from the window, and when he opens it, a large black raven flies in and sits on a statue of the goddess Athena above the door. | Poi il bussare viene dalla finestra, e quando la apre un grosso corvo nero entra volando e si posa su una statua della dea Atena sopra la porta.
At first the young man is amused, and he asks the bird its name, but the raven answers with a single word: "Nevermore." | All'inizio il giovane si diverte e chiede all'uccello il suo nome, ma il corvo risponde con una sola parola: «Mai più».

As the poem continues, the narrator asks the raven more and more desperate questions. | Man mano che la poesia prosegue, il narratore fa al corvo domande sempre più disperate.
He asks whether there is any relief for his pain, and whether he will meet Lenore again in heaven. | Chiede se esiste un sollievo al suo dolore, e se rivedrà Lenore in paradiso.
To every question, the bird gives the same answer, and the young man, although he knows that it is only repeating the one word it has learned, cannot stop asking, as if he wanted to torture himself. | A ogni domanda l'uccello dà la stessa risposta, e il giovane, pur sapendo che ripete soltanto l'unica parola che ha imparato, non riesce a smettere di chiedere, come se volesse torturarsi.
In the end he screams at the raven to leave, but it does not move, and its shadow lies on the floor, from which his soul, he says, shall be lifted nevermore. | Alla fine urla al corvo di andarsene, ma quello non si muove, e la sua ombra resta sul pavimento, da cui la sua anima, dice, non si solleverà mai più.

The poem is famous for its hypnotic music. | La poesia è famosa per la sua musica ipnotica.
Poe used long lines with internal rhymes, many repeated sounds, and a refrain that returns at the end of every stanza, so that the poem almost sounds like a spell. | Poe usò versi lunghi con rime interne, molti suoni ripetuti e un ritornello che torna alla fine di ogni strofa, così che la poesia sembra quasi un incantesimo.
The raven itself becomes a symbol of grief that never ends and of memory that cannot be escaped. | Il corvo stesso diventa il simbolo di un dolore che non finisce mai e di un ricordo a cui non si può sfuggire.
`,
      glossary: `
lies=si stende, giace
The Raven=Il corvo (poesia, 1845); in January 1845=nel gennaio 1845; the most famous poems=le poesie più famose; American literature=letteratura americana; became popular immediately=diventò subito popolare; reprinted, recited, and parodied=ristampata, recitata e parodiata; all over the country=in tutto il paese; so that=tanto che
sitting alone in his room=seduto da solo nella sua stanza; at midnight=a mezzanotte; on a cold night in December=in una fredda notte di dicembre; his sorrow for the death=il dolore per la morte; a beautiful young woman named Lenore=una bella ragazza di nome Lenore; a tapping at his door=bussare alla porta; finds only darkness=trova solo l'oscurità; a large black raven=un grosso corvo nero; flies in=entra volando; a statue of the goddess Athena=una statua della dea Atena; above the door=sopra la porta; at first=all'inizio; is amused=si diverte; asks the bird its name=chiede all'uccello il suo nome; a single word=una sola parola; Nevermore=mai più
as the poem continues=man mano che la poesia prosegue; more and more desperate questions=domande sempre più disperate; any relief for his pain=un sollievo al suo dolore; meet Lenore again=rivedrà Lenore; in heaven=in paradiso; the same answer=la stessa risposta; the one word it has learned=l'unica parola che ha imparato; cannot stop asking=non riesce a smettere di chiedere; as if he wanted to torture himself=come se volesse torturarsi; in the end=alla fine; screams at the raven to leave=urla al corvo di andarsene; its shadow lies on the floor=la sua ombra resta sul pavimento; shall be lifted nevermore=non si solleverà mai più
hypnotic music=musica ipnotica; long lines=versi lunghi; internal rhymes=rime interne; repeated sounds=suoni ripetuti; a refrain=un ritornello; at the end of every stanza=alla fine di ogni strofa; sounds like a spell=sembra un incantesimo; a symbol of grief=il simbolo di un dolore; never ends=non finisce mai; cannot be escaped=a cui non si può sfuggire
`,
    },
    {
      slug: 'ideas-and-legacy',
      level: 'B2',
      title: "Poe's Ideas About Writing and His Legacy",
      titleIt: "Le idee di Poe sulla scrittura e la sua eredità",
      body: `
Poe was not only a writer of stories and poems, but also one of the first serious literary critics in America. | Poe non fu solo autore di racconti e poesie, ma anche uno dei primi critici letterari seri d'America.
He believed that a story or a poem should be short enough to be read in a single sitting, because if the reader is interrupted, the effect is lost. | Pensava che un racconto o una poesia dovessero essere abbastanza brevi da leggersi in una sola volta, perché se il lettore viene interrotto l'effetto si perde.
The most important thing, he said, is the unity of effect: before writing the first sentence, the author should decide what single impression he wants to create, and every word should help to create it. | La cosa più importante, diceva, è l'unità d'effetto: prima di scrivere la prima frase, l'autore dovrebbe decidere quale impressione vuole creare, e ogni parola dovrebbe contribuire a crearla.

In 1846 he published an essay called The Philosophy of Composition, in which he claimed to explain step by step how he had written The Raven. | Nel 1846 pubblicò un saggio intitolato La filosofia della composizione, in cui diceva di spiegare passo per passo come aveva scritto Il corvo.
He said that he had chosen the length, the tone of sadness, the refrain, and even the bird logically, like a mathematician solving a problem. | Disse di aver scelto la lunghezza, il tono di tristezza, il ritornello e perfino l'uccello in modo logico, come un matematico che risolve un problema.
He also claimed that the death of a beautiful woman is, unquestionably, the most poetical topic in the world. | Sostenne anche che la morte di una bella donna è, senza alcun dubbio, il tema più poetico del mondo.
Many critics suspect that the essay is partly a joke, but it shows how much Poe cared about technique and control. | Molti critici sospettano che il saggio sia in parte uno scherzo, ma mostra quanto Poe tenesse alla tecnica e al controllo.

In America, Poe was long considered a talented but unhealthy writer. | In America Poe fu considerato a lungo uno scrittore di talento ma morboso.
His reputation was saved in France, where the poet Charles Baudelaire translated his stories and presented him as a misunderstood genius, a victim of a materialistic society. | La sua reputazione fu salvata in Francia, dove il poeta Charles Baudelaire tradusse i suoi racconti e lo presentò come un genio incompreso, vittima di una società materialista.
Through Baudelaire, Poe influenced the French Symbolist poets and, later, writers all over Europe. | Attraverso Baudelaire, Poe influenzò i poeti simbolisti francesi e, più tardi, scrittori in tutta Europa.

His influence on popular culture is enormous. | La sua influenza sulla cultura popolare è enorme.
Besides inventing the detective story, he helped to shape horror fiction and wrote some of the earliest science fiction, such as stories about a balloon trip to the moon and across the Atlantic. | Oltre a inventare il racconto poliziesco, contribuì a dare forma alla narrativa dell'orrore e scrisse alcune delle prime storie di fantascienza, come racconti su un viaggio in mongolfiera fino alla luna e attraverso l'Atlantico.
Writers such as Jules Verne, H. P. Lovecraft, and Stephen King have all acknowledged him as a master. | Scrittori come Jules Verne, H. P. Lovecraft e Stephen King lo hanno tutti riconosciuto come un maestro.
`,
      glossary: `
Poe's ideas about writing and his legacy=le idee di Poe sulla scrittura e la sua eredità; serious literary critics=critici letterari seri; short enough to be read=abbastanza brevi da leggersi; in a single sitting=in una sola volta; is interrupted=viene interrotto; the effect is lost=l'effetto si perde; the most important thing=la cosa più importante; the unity of effect=l'unità d'effetto; the first sentence=la prima frase; what single impression=quale impressione; help to create it=contribuire a crearla
The Philosophy of Composition=La filosofia della composizione (saggio, 1846); claimed to explain=diceva di spiegare; step by step=passo per passo; The Raven=Il corvo (poesia, 1845); the tone of sadness=il tono di tristezza; the refrain=il ritornello; a mathematician solving a problem=un matematico che risolve un problema; the death of a beautiful woman=la morte di una bella donna; unquestionably=senza alcun dubbio; the most poetical topic=il tema più poetico; partly a joke=in parte uno scherzo; how much Poe cared about=quanto Poe tenesse a; technique and control=la tecnica e il controllo
was long considered=fu considerato a lungo; a talented but unhealthy writer=uno scrittore di talento ma morboso; his reputation was saved=la sua reputazione fu salvata; Charles Baudelaire=Charles Baudelaire (poeta francese); a misunderstood genius=un genio incompreso; a victim of a materialistic society=vittima di una società materialista; the French Symbolist poets=i poeti simbolisti francesi; all over Europe=in tutta Europa
popular culture=cultura popolare; besides inventing=oltre a inventare; the detective story=il racconto poliziesco; shape horror fiction=dare forma alla narrativa dell'orrore; the earliest science fiction=le prime storie di fantascienza; a balloon trip to the moon=un viaggio in mongolfiera fino alla luna; across the Atlantic=attraverso l'Atlantico; Jules Verne=Jules Verne (scrittore francese); H. P. Lovecraft=H. P. Lovecraft (scrittore americano); Stephen King=Stephen King (scrittore americano); have acknowledged him as a master=lo hanno riconosciuto come un maestro
`,
    },
  ]),
};
