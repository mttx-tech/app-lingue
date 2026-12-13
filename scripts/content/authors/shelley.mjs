// Mary Shelley: vita, nascita di Frankenstein, spiegazione delle opere principali, tutti testi scritti da noi
// (livello B2), con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Mary=Mary (nome); Shelley=Shelley (cognome); Shelley's=di Shelley; Frankenstein=Frankenstein; Frankenstein's=di Frankenstein
Adam=Adamo; Adrian=Adrian (nome); Alps=Alpi; Byron=Byron (poeta inglese); Bysshe=Bysshe (secondo nome); creates=crea; Diodati=Diodati (Villa Diodati, vicino a Ginevra); Elizabeth=Elizabeth (nome); fifty-three=cinquantatré; Florence=Firenze, Florence (nome); Geneva=Ginevra; Godwin=Godwin (cognome); Henry=Henry (nome); John=John (nome); La=La (La Spezia); Lionel=Lionel (nome); Lionel's=di Lionel; Milton's=di Milton; Naples=Napoli; Paradise=paradiso; Percy=Percy (nome); Percy's=di Percy; Pisa=Pisa; Polidori=Polidori (cognome); Prometheus=Prometeo; Raymond=Raymond (nome); Robert=Robert (nome); Rome=Roma; Satan=Satana; Spezia=Spezia (La Spezia); Switzerland=Svizzera; Vampyre=vampiro (grafia antica); Venice=Venezia; Verney=Verney (cognome); Victor=Victor (nome); Victor's=di Victor; Walton=Walton (cognome); Walton's=di Walton; William=William (nome); Wollstonecraft=Wollstonecraft (cognome)
`;

export default {
  author: {
    slug: 'shelley',
    name: 'Mary Shelley',
    born: 1797,
    died: 1851,
    country: 'Inghilterra',
    summary: 'Scrittrice romantica: a diciotto anni immaginò Frankenstein, il primo grande romanzo di fantascienza, sulla responsabilità di chi crea.',
    voice: 'en-GB-Wavenet-A',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Mary Shelley',
      titleIt: 'La vita di Mary Shelley',
      body: `
Mary Shelley was born Mary Wollstonecraft Godwin in London on August 30, 1797, the daughter of two of the most famous radical thinkers in England. | Mary Shelley nacque a Londra il 30 agosto 1797 con il nome di Mary Wollstonecraft Godwin, figlia di due dei pensatori radicali più famosi d'Inghilterra.
Her mother, the feminist writer Mary Wollstonecraft, died of an infection only eleven days after giving birth to her. | La madre, la scrittrice femminista Mary Wollstonecraft, morì di un'infezione solo undici giorni dopo averla data alla luce.
Her father, the philosopher William Godwin, gave her a rich intellectual education, but she never got along with her stepmother, and she often went to read beside her mother's grave. | Il padre, il filosofo William Godwin, le diede una ricca educazione intellettuale, ma lei non andò mai d'accordo con la matrigna, e andava spesso a leggere accanto alla tomba della madre.

At sixteen she fell in love with the young poet Percy Bysshe Shelley, one of her father's admirers, who was already married. | A sedici anni si innamorò del giovane poeta Percy Bysshe Shelley, un ammiratore di suo padre, che era già sposato.
In 1814 the couple ran away to France, and Godwin refused to speak to his daughter for a long time. | Nel 1814 la coppia fuggì in Francia, e Godwin si rifiutò a lungo di parlare con la figlia.
Their first child, a premature baby girl, died after a few days. | La loro prima figlia, nata prematura, morì dopo pochi giorni.
In the summer of 1816, near Geneva, Mary began writing Frankenstein, and at the end of that year, after the suicide of Percy's first wife, the two were finally married. | Nell'estate del 1816, vicino a Ginevra, Mary cominciò a scrivere Frankenstein, e alla fine di quell'anno, dopo il suicidio della prima moglie di Percy, i due si sposarono finalmente.

Frankenstein was published anonymously in 1818, and many readers assumed that Percy had written it. | Frankenstein fu pubblicato in forma anonima nel 1818, e molti lettori pensarono che l'avesse scritto Percy.
That same year the family moved to Italy, where they lived in Venice, Rome, Pisa, and other cities, but where two more of their children died within a year. | Quello stesso anno la famiglia si trasferì in Italia, dove visse a Venezia, a Roma, a Pisa e in altre città, ma dove morirono altri due figli nel giro di un anno.
Only one son, Percy Florence, born in Florence in 1819, survived into adulthood. | Solo un figlio, Percy Florence, nato a Firenze nel 1819, arrivò all'età adulta.
Then, in July 1822, Percy drowned when his boat sank in a storm off the coast near La Spezia. | Poi, nel luglio 1822, Percy annegò quando la sua barca affondò in una tempesta al largo della costa vicino a La Spezia.
Mary was only twenty-four. | Mary aveva solo ventiquattro anni.

She returned to England and supported herself and her son by writing novels, short stories, travel books, and biographies. | Tornò in Inghilterra e mantenne sé e il figlio scrivendo romanzi, racconti, libri di viaggio e biografie.
She also edited her husband's poems, helping to build his reputation as one of the great Romantic poets. | Curò anche l'edizione delle poesie del marito, contribuendo a costruirne la fama di grande poeta romantico.
She died in London on February 1, 1851, at the age of fifty-three, and after her death her family found, among her belongings, a copy of one of Percy's poems with what was believed to be the remains of his heart. | Morì a Londra il 1° febbraio 1851, a cinquantatré anni, e dopo la sua morte i familiari trovarono tra le sue cose una copia di una poesia di Percy con quelli che si credeva fossero i resti del suo cuore.
`,
      glossary: `
the life of Mary Shelley=la vita di Mary Shelley; Mary Wollstonecraft Godwin=Mary Wollstonecraft Godwin (nome da nubile); on August 30, 1797=il 30 agosto 1797; radical thinkers=pensatori radicali; the feminist writer Mary Wollstonecraft=la scrittrice femminista Mary Wollstonecraft; died of an infection=morì di un'infezione; eleven days after giving birth to her=undici giorni dopo averla data alla luce; the philosopher William Godwin=il filosofo William Godwin; a rich intellectual education=una ricca educazione intellettuale; never got along with=non andò mai d'accordo con; her stepmother=la matrigna; beside her mother's grave=accanto alla tomba della madre
at sixteen=a sedici anni; fell in love with=si innamorò di; Percy Bysshe Shelley=Percy Bysshe Shelley (poeta romantico inglese); her father's admirers=gli ammiratori di suo padre; was already married=era già sposato; the couple ran away=la coppia fuggì; refused to speak to his daughter=si rifiutò di parlare con la figlia; for a long time=a lungo; their first child=la loro prima figlia; a premature baby girl=nata prematura; after a few days=dopo pochi giorni; in the summer of 1816=nell'estate del 1816; began writing=cominciò a scrivere; at the end of that year=alla fine di quell'anno; Percy's first wife=la prima moglie di Percy; were finally married=si sposarono finalmente
published anonymously=pubblicato in forma anonima; assumed that=pensarono che; that same year=quello stesso anno; two more of their children=altri due figli; within a year=nel giro di un anno; Percy Florence=Percy Florence (figlio di Mary); survived into adulthood=arrivò all'età adulta; in July 1822=nel luglio 1822; his boat sank=la sua barca affondò; in a storm=in una tempesta; off the coast=al largo della costa; La Spezia=La Spezia; only twenty-four=solo ventiquattro anni
supported herself and her son=mantenne sé e il figlio; short stories=racconti; travel books=libri di viaggio; edited her husband's poems=curò l'edizione delle poesie del marito; build his reputation=costruirne la fama; Romantic poets=poeti romantici; on February 1, 1851=il 1° febbraio 1851; at the age of fifty-three=a cinquantatré anni; among her belongings=tra le sue cose; Percy's poems=le poesie di Percy; what was believed to be=quelli che si credeva fossero; the remains of his heart=i resti del suo cuore
`,
    },
    {
      slug: 'diodati',
      level: 'B2',
      work: true,
      title: 'How Frankenstein Was Born',
      titleIt: 'Come nacque Frankenstein',
      body: `
In 1831, for a new edition of Frankenstein, Mary Shelley wrote an introduction in which she explained how the idea for the novel had come to her. | Nel 1831, per una nuova edizione di Frankenstein, Mary Shelley scrisse un'introduzione in cui spiegava come le fosse venuta l'idea del romanzo.
The story takes us back to the summer of 1816, which was so cold and rainy all over Europe that it was called the year without a summer. | La storia ci riporta all'estate del 1816, così fredda e piovosa in tutta Europa da essere chiamata l'anno senza estate.
We now know that the cause was a huge volcanic eruption in Indonesia the year before. | Oggi sappiamo che la causa fu un'enorme eruzione vulcanica in Indonesia l'anno precedente.

Mary and Percy had rented a house near Lake Geneva, close to the Villa Diodati, where the famous poet Lord Byron was staying with his young doctor, John Polidori. | Mary e Percy avevano affittato una casa vicino al lago di Ginevra, accanto a Villa Diodati, dove alloggiava il famoso poeta Lord Byron con il suo giovane medico, John Polidori.
Because of the constant storms, the friends spent many evenings indoors, reading German ghost stories by the fire and discussing science and philosophy. | A causa dei temporali continui, gli amici passarono molte serate in casa, leggendo storie di fantasmi tedesche accanto al fuoco e discutendo di scienza e di filosofia.
They talked about the experiments of the time with electricity, which some scientists believed might be able to bring dead bodies back to life. | Parlavano degli esperimenti dell'epoca sull'elettricità, che secondo alcuni scienziati avrebbe potuto riportare in vita i corpi morti.
One night Byron proposed a challenge: each of them should write a ghost story. | Una sera Byron propose una sfida: ognuno di loro doveva scrivere una storia di fantasmi.

For several days Mary could not think of anything, and every morning her friends asked her if she had found her story. | Per diversi giorni Mary non riuscì a pensare a niente, e ogni mattina gli amici le chiedevano se avesse trovato la sua storia.
Then, one night, as she lay in bed unable to sleep, she saw a terrible scene with her eyes closed, as clearly as in a dream. | Poi, una notte, mentre era a letto senza riuscire a dormire, vide una scena terribile a occhi chiusi, chiara come in un sogno.
She saw a pale student kneeling beside the thing he had put together, and the hideous figure of a man that showed signs of life and moved with an uneasy motion. | Vide uno studente pallido inginocchiato accanto alla cosa che aveva assemblato, e l'orribile figura di un uomo che dava segni di vita e si muoveva in modo inquieto.
She was so frightened that she opened her eyes in terror, and she realized that what had frightened her would frighten others too. | Era così spaventata che aprì gli occhi terrorizzata, e capì che ciò che aveva spaventato lei avrebbe spaventato anche gli altri.

At first she planned a short tale, but Percy encouraged her to develop it into a novel. | All'inizio pensava a un racconto breve, ma Percy la incoraggiò a farne un romanzo.
Byron and Percy soon abandoned their own stories, but Polidori wrote The Vampyre, the first modern vampire story in English. | Byron e Percy abbandonarono presto le loro storie, ma Polidori scrisse Il vampiro, la prima storia moderna di vampiri in inglese.
So that rainy summer gave birth to two of the most important monsters in modern culture. | Così quella piovosa estate diede vita a due dei mostri più importanti della cultura moderna.
Mary was only eighteen years old. | Mary aveva solo diciotto anni.
`,
      glossary: `
how Frankenstein was born=come nacque Frankenstein; for a new edition=per una nuova edizione; had come to her=le fosse venuta; takes us back to=ci riporta a; so cold and rainy=così fredda e piovosa; all over Europe=in tutta Europa; the year without a summer=l'anno senza estate; we now know=oggi sappiamo; a huge volcanic eruption=un'enorme eruzione vulcanica; Indonesia=Indonesia; the year before=l'anno precedente
had rented a house=avevano affittato una casa; Lake Geneva=il lago di Ginevra; Villa Diodati=Villa Diodati; Lord Byron=Lord Byron (poeta romantico inglese); was staying=alloggiava; his young doctor=il suo giovane medico; John Polidori=John Polidori (medico e scrittore); because of the constant storms=a causa dei temporali continui; spent many evenings indoors=passarono molte serate in casa; ghost stories=storie di fantasmi; by the fire=accanto al fuoco; experiments of the time=esperimenti dell'epoca; bring dead bodies back to life=riportare in vita i corpi morti; one night=una sera; proposed a challenge=propose una sfida
for several days=per diversi giorni; could not think of anything=non riuscì a pensare a niente; every morning=ogni mattina; as she lay in bed=mentre era a letto; unable to sleep=senza riuscire a dormire; with her eyes closed=a occhi chiusi; as clearly as in a dream=chiara come in un sogno; a pale student=uno studente pallido; kneeling beside=inginocchiato accanto a; the thing he had put together=la cosa che aveva assemblato; the hideous figure of a man=l'orribile figura di un uomo; showed signs of life=dava segni di vita; with an uneasy motion=in modo inquieto; in terror=terrorizzata; would frighten others too=avrebbe spaventato anche gli altri
at first=all'inizio; a short tale=un racconto breve; develop it into a novel=farne un romanzo; abandoned their own stories=abbandonarono le loro storie; The Vampyre=Il vampiro (racconto di Polidori, 1819); the first modern vampire story=la prima storia moderna di vampiri; that rainy summer=quella piovosa estate; gave birth to=diede vita a; modern culture=cultura moderna; only eighteen years old=solo diciotto anni
`,
    },
    {
      slug: 'frankenstein-story',
      level: 'B2',
      work: true,
      title: 'Frankenstein: The Story',
      titleIt: 'Frankenstein: la storia',
      body: `
Frankenstein, or The Modern Prometheus begins with the letters of Robert Walton, an English explorer whose ship is trapped in the ice near the North Pole. | Frankenstein, o il moderno Prometeo comincia con le lettere di Robert Walton, un esploratore inglese la cui nave è bloccata nel ghiaccio vicino al Polo Nord.
One day his crew rescues an exhausted man from the ice, and this man, Victor Frankenstein, tells Walton his story. | Un giorno l'equipaggio salva dal ghiaccio un uomo stremato, e quest'uomo, Victor Frankenstein, racconta a Walton la sua storia.

Victor grew up in a happy family in Geneva, and as a young man he went to study science at the university of Ingolstadt, in Germany. | Victor era cresciuto in una famiglia felice a Ginevra, e da giovane andò a studiare scienze all'università di Ingolstadt, in Germania.
There he became obsessed with the secret of life, and after two years of work, using parts of dead bodies, he built a creature and brought it to life on a dark night in November. | Lì diventò ossessionato dal segreto della vita, e dopo due anni di lavoro, usando parti di cadaveri, costruì una creatura e le diede la vita in una buia notte di novembre.
But as soon as the creature opened its yellow eye, Victor was horrified by its ugliness, and he ran away, abandoning it. | Ma appena la creatura aprì il suo occhio giallo, Victor fu inorridito dalla sua bruttezza, e scappò, abbandonandola.

The creature, alone and confused, wanders through the forests. | La creatura, sola e confusa, vaga per le foreste.
Everyone who sees it screams or attacks it, so it hides in a shed next to a poor family's cottage. | Chiunque la veda urla o la attacca, così si nasconde in un capanno accanto al cottage di una famiglia povera.
By watching the family through a hole in the wall, it learns to speak and read, and it secretly helps them by collecting wood at night. | Osservando la famiglia da un buco nel muro impara a parlare e a leggere, e la aiuta in segreto raccogliendo legna di notte.
When it finally shows itself, hoping to be accepted, the family flees in terror. | Quando finalmente si mostra, sperando di essere accettata, la famiglia fugge terrorizzata.

Filled with rage, the creature looks for its creator, and in Geneva it kills Victor's little brother, William. | Piena di rabbia, la creatura cerca il suo creatore, e a Ginevra uccide il fratellino di Victor, William.
Later it meets Victor on a glacier in the Alps and tells him its story, asking him to make a female companion who will share its life. | Più tardi incontra Victor su un ghiacciaio delle Alpi e gli racconta la sua storia, chiedendogli di creare una compagna che condivida la sua vita.
Victor agrees, but while he is working on a remote Scottish island, he destroys the female creature, afraid of creating a race of monsters. | Victor accetta, ma mentre lavora su una remota isola scozzese distrugge la creatura femminile, per paura di creare una razza di mostri.
The creature swears revenge, kills Victor's best friend, Henry, and then his bride, Elizabeth, on their wedding night. | La creatura giura vendetta, uccide il migliore amico di Victor, Henry, e poi la sua sposa, Elizabeth, la prima notte di nozze.
Victor follows it to the Arctic to destroy it, but he dies on Walton's ship. | Victor la insegue fino all'Artico per distruggerla, ma muore sulla nave di Walton.
In the final scene, the creature appears beside its creator's body, full of grief, and then disappears into the darkness, promising to end its own life. | Nella scena finale la creatura compare accanto al corpo del suo creatore, piena di dolore, e poi scompare nell'oscurità, promettendo di porre fine alla propria vita.
`,
      glossary: `
the story=la storia; Frankenstein, or The Modern Prometheus=Frankenstein, o il moderno Prometeo (1818); the letters of Robert Walton=le lettere di Robert Walton; an English explorer=un esploratore inglese; whose ship=la cui nave; is trapped in the ice=è bloccata nel ghiaccio; the North Pole=il Polo Nord; one day=un giorno; his crew rescues=l'equipaggio salva; an exhausted man=un uomo stremato; Victor Frankenstein=Victor Frankenstein (lo scienziato)
grew up=era cresciuto; as a young man=da giovane; to study science=a studiare scienze; Ingolstadt=Ingolstadt (città tedesca con un'antica università); became obsessed with=diventò ossessionato da; the secret of life=il segreto della vita; two years of work=due anni di lavoro; parts of dead bodies=parti di cadaveri; brought it to life=le diede la vita; on a dark night in November=in una buia notte di novembre; as soon as=appena; its yellow eye=il suo occhio giallo; was horrified by its ugliness=fu inorridito dalla sua bruttezza
alone and confused=sola e confusa; wanders through the forests=vaga per le foreste; screams or attacks it=urla o la attacca; hides in a shed=si nasconde in un capanno; a poor family's cottage=il cottage di una famiglia povera; through a hole in the wall=da un buco nel muro; learns to speak and read=impara a parlare e a leggere; collecting wood at night=raccogliendo legna di notte; shows itself=si mostra; hoping to be accepted=sperando di essere accettata; flees in terror=fugge terrorizzata
filled with rage=piena di rabbia; its creator=il suo creatore; Victor's little brother=il fratellino di Victor; on a glacier in the Alps=su un ghiacciaio delle Alpi; a female companion=una compagna; share its life=condivida la sua vita; a remote Scottish island=una remota isola scozzese; the female creature=la creatura femminile; afraid of creating=per paura di creare; a race of monsters=una razza di mostri; swears revenge=giura vendetta; Victor's best friend=il migliore amico di Victor; his bride=la sua sposa; on their wedding night=la prima notte di nozze; to the Arctic=fino all'Artico; Walton's ship=la nave di Walton; in the final scene=nella scena finale; its creator's body=il corpo del suo creatore; full of grief=piena di dolore; into the darkness=nell'oscurità; to end its own life=porre fine alla propria vita
`,
    },
    {
      slug: 'frankenstein-meaning',
      level: 'B2',
      work: true,
      title: 'Frankenstein: What It Means',
      titleIt: 'Frankenstein: che cosa significa',
      body: `
Many people today think that Frankenstein is the name of the monster, but in the novel it is the name of the scientist, while the creature never receives a name at all. | Molti oggi pensano che Frankenstein sia il nome del mostro, ma nel romanzo è il nome dello scienziato, mentre la creatura non riceve mai un nome.
This confusion is meaningful, because the book constantly asks who the real monster is. | Questa confusione è significativa, perché il libro si chiede di continuo chi sia il vero mostro.

The subtitle, The Modern Prometheus, refers to the Greek myth of the Titan who stole fire from the gods to give it to humanity and was terribly punished. | Il sottotitolo, Il moderno Prometeo, si riferisce al mito greco del titano che rubò il fuoco agli dei per darlo all'umanità e fu punito in modo terribile.
Like Prometheus, Victor wants to go beyond human limits, and like him he pays a high price. | Come Prometeo, Victor vuole andare oltre i limiti umani, e come lui paga un prezzo alto.
For this reason Frankenstein is often read as a warning about science without responsibility. | Per questo Frankenstein è spesso letto come un avvertimento sulla scienza senza responsabilità.
Victor's mistake is not only that he creates life, but that he refuses to take care of what he has created. | L'errore di Victor non è solo creare la vita, ma rifiutarsi di prendersi cura di ciò che ha creato.
Today, in debates about genetic engineering or artificial intelligence, people still mention his name. | Oggi, nei dibattiti sull'ingegneria genetica o sull'intelligenza artificiale, si cita ancora il suo nome.

The novel also explores how a being becomes good or evil. | Il romanzo esplora anche come un essere diventi buono o cattivo.
The creature is born innocent and gentle; it loves nature, music, and books, and it is moved by the kindness of the family it watches. | La creatura nasce innocente e mite; ama la natura, la musica e i libri, ed è commossa dalla gentilezza della famiglia che osserva.
It becomes violent only after being rejected again and again because of its appearance. | Diventa violenta solo dopo essere stata respinta più e più volte a causa del suo aspetto.
It says to Victor that it was benevolent and good, and that misery made it a fiend. | Dice a Victor che era benevola e buona, e che è stata l'infelicità a renderla un demonio.
Here Mary Shelley echoes the ideas of her parents, who believed that people are shaped by their education and their circumstances. | Qui Mary Shelley riprende le idee dei suoi genitori, che pensavano che le persone siano formate dall'educazione e dalle circostanze.

The creature learns about the world by reading three books, including Milton's Paradise Lost, and it compares itself both to Adam, the first man, and to Satan, the fallen angel. | La creatura impara a conoscere il mondo leggendo tre libri, tra cui Il paradiso perduto di Milton, e si paragona sia ad Adamo, il primo uomo, sia a Satana, l'angelo caduto.
Like Adam, it was made by a creator, but unlike Adam it was abandoned and left with no companion. | Come Adamo è stata fatta da un creatore, ma a differenza di Adamo è stata abbandonata e lasciata senza compagna.
Loneliness is perhaps the deepest theme of the book: Victor, Walton, and the creature all suffer because they are isolated from others. | La solitudine è forse il tema più profondo del libro: Victor, Walton e la creatura soffrono tutti perché sono isolati dagli altri.
Many critics consider Frankenstein the first true work of science fiction, because the wonder in it comes not from magic but from science. | Molti critici considerano Frankenstein la prima vera opera di fantascienza, perché il prodigio non viene dalla magia ma dalla scienza.
`,
      glossary: `
what it means=che cosa significa; the name of the monster=il nome del mostro; the name of the scientist=il nome dello scienziato; never receives a name at all=non riceve mai un nome; this confusion is meaningful=questa confusione è significativa; who the real monster is=chi sia il vero mostro
the subtitle=il sottotitolo; The Modern Prometheus=il moderno Prometeo; refers to=si riferisce a; the Greek myth=il mito greco; the Titan=il titano; stole fire from the gods=rubò il fuoco agli dei; was terribly punished=fu punito in modo terribile; go beyond human limits=andare oltre i limiti umani; pays a high price=paga un prezzo alto; for this reason=per questo; science without responsibility=la scienza senza responsabilità; Victor's mistake=l'errore di Victor; take care of=prendersi cura di; genetic engineering=ingegneria genetica; artificial intelligence=intelligenza artificiale; mention his name=si cita il suo nome
explores how=esplora come; good or evil=buono o cattivo; innocent and gentle=innocente e mite; is moved by=è commossa da; again and again=più e più volte; because of its appearance=a causa del suo aspetto; benevolent and good=benevola e buona; misery made it a fiend=l'infelicità l'ha resa un demonio; echoes the ideas of her parents=riprende le idee dei suoi genitori; are shaped by=sono formate da; their circumstances=le circostanze
learns about the world=impara a conoscere il mondo; Milton's Paradise Lost=Il paradiso perduto di Milton (poema del 1667); compares itself=si paragona; the first man=il primo uomo; the fallen angel=l'angelo caduto; unlike Adam=a differenza di Adamo; left with no companion=lasciata senza compagna; the deepest theme=il tema più profondo; isolated from others=isolati dagli altri; the first true work of science fiction=la prima vera opera di fantascienza; the wonder in it=il prodigio
`,
    },
    {
      slug: 'last-man',
      level: 'B2',
      work: true,
      title: 'The Last Man',
      titleIt: "L'ultimo uomo",
      body: `
The Last Man, published in 1826, is the most ambitious of Mary Shelley's later novels and one of the first stories about the end of the human race. | L'ultimo uomo, pubblicato nel 1826, è il più ambizioso dei romanzi successivi di Mary Shelley e una delle prime storie sulla fine del genere umano.
She wrote it after the deaths of her husband and of their close friend Lord Byron, and she said that she felt like the last relic of a beloved group, whose companions had died before her. | Lo scrisse dopo la morte del marito e del loro caro amico Lord Byron, e disse di sentirsi come l'ultima reliquia di un gruppo amato, i cui compagni erano morti prima di lei.

In a short introduction, the author claims to have found some ancient pages in a cave near Naples, written by a prophetess who saw the future. | In una breve introduzione l'autrice dice di aver trovato alcune pagine antiche in una grotta vicino a Napoli, scritte da una profetessa che vedeva il futuro.
The story itself takes place at the end of the twenty-first century and is told by Lionel Verney, a young Englishman who grows from a wild shepherd boy into a cultured and gentle man. | La storia vera e propria si svolge alla fine del ventunesimo secolo ed è raccontata da Lionel Verney, un giovane inglese che da pastorello selvatico diventa un uomo colto e gentile.
In the first part, England has become a republic, and Lionel's friends, the idealistic Adrian and the ambitious hero Lord Raymond, play important roles in politics and war. | Nella prima parte l'Inghilterra è diventata una repubblica, e gli amici di Lionel, l'idealista Adrian e l'ambizioso eroe Lord Raymond, hanno ruoli importanti nella politica e nella guerra.
Readers soon recognized in these two characters portraits of Percy Shelley and Byron. | I lettori riconobbero presto in questi due personaggi i ritratti di Percy Shelley e di Byron.

Then a deadly plague appears in the East and slowly spreads across the whole world. | Poi una peste mortale compare in Oriente e si diffonde lentamente in tutto il mondo.
Governments collapse, cities empty, and the survivors leave England to look for a safer place in Switzerland and Italy. | I governi crollano, le città si svuotano, e i sopravvissuti lasciano l'Inghilterra per cercare un posto più sicuro in Svizzera e in Italia.
One by one, all of Lionel's friends and family die, and in the end he finds himself completely alone in Rome. | Uno dopo l'altro muoiono tutti gli amici e i familiari di Lionel, e alla fine lui si ritrova completamente solo a Roma.
He spends his days among the empty palaces and libraries, writing his story for readers who may never exist. | Passa le giornate tra i palazzi e le biblioteche vuote, scrivendo la sua storia per lettori che forse non esisteranno mai.
In the last pages he takes a small boat and sails away, with only a dog for company, hoping to find another survivor somewhere. | Nelle ultime pagine prende una piccola barca e salpa, con un cane come unica compagnia, sperando di trovare un altro sopravvissuto da qualche parte.

The novel was badly received at the time, and critics found it too depressing. | All'epoca il romanzo fu accolto male, e i critici lo trovarono troppo deprimente.
It was rediscovered in the twentieth century, and today it is admired as a powerful reflection on loss, on the fragility of civilization, and on the idea that progress cannot save humanity from nature. | Fu riscoperto nel Novecento, e oggi è ammirato come una potente riflessione sulla perdita, sulla fragilità della civiltà e sull'idea che il progresso non possa salvare l'umanità dalla natura.
`,
      glossary: `
The Last Man=L'ultimo uomo (1826); the most ambitious=il più ambizioso; later novels=romanzi successivi; the end of the human race=la fine del genere umano; the deaths of her husband=la morte del marito; their close friend Lord Byron=il loro caro amico Lord Byron; felt like=si sentiva come; the last relic of a beloved group=l'ultima reliquia di un gruppo amato; whose companions=i cui compagni; had died before her=erano morti prima di lei
a short introduction=una breve introduzione; claims to have found=dice di aver trovato; ancient pages=pagine antiche; in a cave near Naples=in una grotta vicino a Napoli; a prophetess=una profetessa; saw the future=vedeva il futuro; the story itself=la storia vera e propria; takes place=si svolge; the twenty-first century=il ventunesimo secolo; Lionel Verney=Lionel Verney (il narratore); a young Englishman=un giovane inglese; a wild shepherd boy=un pastorello selvatico; a cultured and gentle man=un uomo colto e gentile; in the first part=nella prima parte; has become a republic=è diventata una repubblica; the idealistic Adrian=l'idealista Adrian; Lord Raymond=Lord Raymond (personaggio del romanzo); play important roles=hanno ruoli importanti; these two characters=questi due personaggi; portraits of=i ritratti di
a deadly plague=una peste mortale; in the East=in Oriente; spreads across the whole world=si diffonde in tutto il mondo; cities empty=le città si svuotano; the survivors=i sopravvissuti; a safer place=un posto più sicuro; one by one=uno dopo l'altro; in the end=alla fine; finds himself completely alone=si ritrova completamente solo; spends his days=passa le giornate; the empty palaces and libraries=i palazzi e le biblioteche vuote; may never exist=forse non esisteranno mai; in the last pages=nelle ultime pagine; sails away=salpa; with only a dog for company=con un cane come unica compagnia; another survivor=un altro sopravvissuto; somewhere=da qualche parte
was badly received=fu accolto male; at the time=all'epoca; too depressing=troppo deprimente; was rediscovered=fu riscoperto; in the twentieth century=nel Novecento; a powerful reflection=una potente riflessione; the fragility of civilization=la fragilità della civiltà; save humanity from nature=salvare l'umanità dalla natura
`,
    },
  ]),
};
