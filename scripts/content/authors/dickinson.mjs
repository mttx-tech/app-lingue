// Emily Dickinson: vita e spiegazione delle poesie principali, tutti testi scritti da noi (livello B2).
// Le poesie non hanno titolo: si citano con il primo verso, come si usa di solito.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Emily=Emily (nome); Dickinson=Dickinson (cognome); Dickinson's=di Dickinson
Amherst=Amherst (cittadina del Massachusetts); Austin=Austin (nome); Christ=Cristo; Congress=Congresso; Edward=Edward (nome); Emily's=di Emily; fifty-five=cinquantacinque; Gilbert=Gilbert (cognome); H=H (iniziale); Higginson=Higginson (cognome); Holyoke=Holyoke (Mount Holyoke: collegio femminile); Homestead=Homestead (la casa di famiglia); Johnson=Johnson (cognome); Lavinia=Lavinia (nome); Loomis=Loomis (secondo nome); Mabel=Mabel (nome); Massachusetts=Massachusetts; Mount=monte (Mount Holyoke); Susan=Susan (nome); Thomas=Thomas (nome); Todd=Todd (cognome); Walt=Walt (nome); Wentworth=Wentworth (secondo nome); Whitman=Whitman (poeta americano)
`;

export default {
  author: {
    slug: 'dickinson',
    name: 'Emily Dickinson',
    born: 1830,
    died: 1886,
    country: 'Stati Uniti',
    summary: 'Poetessa che visse quasi sempre chiusa nella casa di famiglia: scrisse quasi 1\'800 poesie brevi e originalissime sulla morte, la natura e l\'anima.',
    voice: 'en-US-Neural2-H',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Emily Dickinson',
      titleIt: 'La vita di Emily Dickinson',
      body: `
Emily Dickinson was born on December 10, 1830, in Amherst, a small town in Massachusetts, into a respected and religious family. | Emily Dickinson nacque il 10 dicembre 1830 ad Amherst, una piccola città del Massachusetts, in una famiglia rispettata e religiosa.
Her grandfather had helped to found Amherst College, and her father, Edward, was a lawyer who served for a time in the United States Congress. | Il nonno aveva contribuito a fondare l'Amherst College, e il padre, Edward, era un avvocato che per un periodo fu membro del Congresso degli Stati Uniti.
She had an older brother, Austin, and a younger sister, Lavinia, and she lived almost all her life in the same house, called the Homestead. | Aveva un fratello maggiore, Austin, e una sorella minore, Lavinia, e visse quasi tutta la vita nella stessa casa, chiamata la Homestead.

She received an excellent education for a girl of her time, studying science, Latin, and literature. | Ricevette un'ottima istruzione per una ragazza del suo tempo, studiando scienze, latino e letteratura.
In 1847 she spent a year at a college for women, Mount Holyoke, but she refused to declare publicly that she had accepted Christ, as many of her classmates did. | Nel 1847 passò un anno in un collegio femminile, il Mount Holyoke, ma si rifiutò di dichiarare pubblicamente di aver accolto Cristo, come facevano molte compagne.
Throughout her life she remained independent in matters of faith, full of questions about God, death, and eternity. | Per tutta la vita restò indipendente in materia di fede, piena di domande su Dio, sulla morte e sull'eternità.

As she grew older, she spent more and more time at home, and by the 1860s she rarely left the house and the garden. | Crescendo passò sempre più tempo in casa, e negli anni Sessanta dell'Ottocento usciva raramente dalla casa e dal giardino.
She dressed in white, and she often spoke to visitors from behind a half-closed door. | Si vestiva di bianco, e spesso parlava con i visitatori da dietro una porta socchiusa.
Yet she was not cut off from the world: she wrote hundreds of letters to friends, read widely, and was deeply loved by her family and by children, to whom she lowered baskets of gingerbread from her window. | Eppure non era isolata dal mondo: scrisse centinaia di lettere agli amici, leggeva moltissimo ed era profondamente amata dalla famiglia e dai bambini, ai quali calava dalla finestra cestini di pan di zenzero.
Her closest friend was Susan Gilbert, who married Austin and lived next door. | La sua amica più cara era Susan Gilbert, che sposò Austin e abitava nella casa accanto.

In 1862 she sent four poems to the writer Thomas Wentworth Higginson, asking him whether her verse was alive. | Nel 1862 mandò quattro poesie allo scrittore Thomas Wentworth Higginson, chiedendogli se i suoi versi fossero vivi.
He was impressed but puzzled by her strange style, and he advised her not to publish yet. | Lui ne fu colpito ma anche sconcertato dal suo stile strano, e le consigliò di non pubblicare ancora.
They remained friends for life, but fewer than a dozen of her poems were published while she was alive, all without her name and often changed by editors. | Restarono amici per tutta la vita, ma meno di una dozzina delle sue poesie furono pubblicate mentre era in vita, tutte senza il suo nome e spesso modificate dai redattori.
She died of a kidney disease on May 15, 1886, at the age of fifty-five, and her sister Lavinia then discovered almost eighteen hundred poems in a locked chest in her bedroom. | Morì di una malattia dei reni il 15 maggio 1886, a cinquantacinque anni, e la sorella Lavinia scoprì allora quasi milleottocento poesie in un baule chiuso a chiave nella sua camera.
`,
      glossary: `
matters=questioni, materia; found=fondare
the life of Emily Dickinson=la vita di Emily Dickinson; on December 10, 1830=il 10 dicembre 1830; a small town in Massachusetts=una piccola città del Massachusetts; respected and religious=rispettata e religiosa; her grandfather=il nonno; had helped to found=aveva contribuito a fondare; Amherst College=Amherst College (università di Amherst); served for a time=fu per un periodo; the United States Congress=il Congresso degli Stati Uniti; an older brother=un fratello maggiore; a younger sister=una sorella minore; almost all her life=quasi tutta la vita; the same house=la stessa casa; the Homestead=la Homestead (la casa di famiglia)
an excellent education=un'ottima istruzione; for a girl of her time=per una ragazza del suo tempo; a college for women=un collegio femminile; Mount Holyoke=Mount Holyoke (collegio femminile del Massachusetts); declare publicly=dichiarare pubblicamente; had accepted Christ=aveva accolto Cristo; her classmates=le sue compagne; throughout her life=per tutta la vita; in matters of faith=in materia di fede; full of questions=piena di domande
as she grew older=crescendo; more and more time=sempre più tempo; by the 1860s=negli anni Sessanta dell'Ottocento; rarely left the house=usciva raramente dalla casa; dressed in white=si vestiva di bianco; from behind a half-closed door=da dietro una porta socchiusa; cut off from the world=isolata dal mondo; read widely=leggeva moltissimo; deeply loved=profondamente amata; lowered baskets of gingerbread=calava cestini di pan di zenzero; her closest friend=la sua amica più cara; Susan Gilbert=Susan Gilbert (cognata di Emily); lived next door=abitava nella casa accanto
Thomas Wentworth Higginson=Thomas Wentworth Higginson (scrittore americano); whether her verse was alive=se i suoi versi fossero vivi; impressed but puzzled=colpito ma sconcertato; advised her not to publish yet=le consigliò di non pubblicare ancora; friends for life=amici per tutta la vita; fewer than a dozen=meno di una dozzina; while she was alive=mentre era in vita; without her name=senza il suo nome; changed by editors=modificate dai redattori; a kidney disease=una malattia dei reni; on May 15, 1886=il 15 maggio 1886; at the age of fifty-five=a cinquantacinque anni; almost eighteen hundred poems=quasi milleottocento poesie; a locked chest=un baule chiuso a chiave
`,
    },
    {
      slug: 'style',
      level: 'B2',
      work: true,
      title: "Dickinson's Style",
      titleIt: 'Lo stile di Emily Dickinson',
      body: `
Emily Dickinson's poems look different from any other poetry of the nineteenth century, and readers can recognize them at a glance. | Le poesie di Emily Dickinson hanno un aspetto diverso da qualsiasi altra poesia dell'Ottocento, e i lettori le riconoscono a colpo d'occhio.
They are very short, usually between four and twenty lines, and they have no titles, so they are known by their first line or by a number. | Sono molto brevi, di solito tra quattro e venti versi, e non hanno titolo, quindi sono conosciute con il primo verso o con un numero.

The most striking feature is the dash. | La caratteristica più evidente è la lineetta.
Instead of commas and full stops, Dickinson used short horizontal lines that interrupt the sentence, create pauses, and leave the meaning open. | Invece di virgole e punti, Dickinson usava brevi trattini orizzontali che interrompono la frase, creano pause e lasciano aperto il significato.
She also wrote many nouns with a capital letter, such as Death, Hope, or Soul, which gives them almost the importance of characters. | Scriveva anche molti sostantivi con la maiuscola, come Morte, Speranza o Anima, il che dà loro quasi l'importanza di personaggi.
When her poems were first published after her death, the editors replaced the dashes with normal punctuation and corrected the capitals, and only in 1955 did a complete edition reproduce her poems as she had written them. | Quando le sue poesie furono pubblicate per la prima volta dopo la morte, i curatori sostituirono le lineette con la punteggiatura normale e corressero le maiuscole, e solo nel 1955 un'edizione completa riprodusse le poesie come lei le aveva scritte.

Her rhythm comes from the Protestant hymns she sang in church as a child. | Il suo ritmo viene dagli inni protestanti che cantava in chiesa da bambina.
Most of her poems use short stanzas of four lines, with lines of eight and six syllables, like a simple song. | La maggior parte delle sue poesie usa brevi strofe di quattro versi, con versi di otto e sei sillabe, come una canzone semplice.
But inside this familiar form she put surprising ideas, often about doubt rather than faith. | Ma dentro questa forma familiare metteva idee sorprendenti, spesso sul dubbio più che sulla fede.
She also loved slant rhyme, or half rhyme, in which words almost rhyme but not quite, such as "room" and "storm," giving her poems a strange, unsettled sound. | Amava anche la rima imperfetta, in cui le parole quasi fanno rima ma non del tutto, come «room» e «storm», il che dà alle sue poesie un suono strano e inquieto.

Her language is extremely compressed. | Il suo linguaggio è estremamente concentrato.
She often leaves out small words, uses unusual images, and jumps from one idea to another, forcing the reader to fill the gaps. | Spesso omette le parole piccole, usa immagini insolite e salta da un'idea all'altra, costringendo il lettore a riempire i vuoti.
In one poem she gives her own advice to poets: tell all the truth but tell it slant, because the truth, like lightning, must be revealed gradually, or it would blind us. | In una poesia dà lei stessa un consiglio ai poeti: dire tutta la verità ma dirla di sbieco, perché la verità, come un lampo, deve rivelarsi a poco a poco, altrimenti ci accecherebbe.
`,
      glossary: `
capital=maiuscola; stops=punti; full stops=punti
Dickinson's style=lo stile di Emily Dickinson; Emily Dickinson's poems=le poesie di Emily Dickinson; look different from=hanno un aspetto diverso da; any other poetry=qualsiasi altra poesia; the nineteenth century=l'Ottocento; at a glance=a colpo d'occhio; very short=molto brevi; between four and twenty lines=tra quattro e venti versi; have no titles=non hanno titolo; their first line=il primo verso; by a number=con un numero
the most striking feature=la caratteristica più evidente; the dash=la lineetta; commas and full stops=virgole e punti; short horizontal lines=brevi trattini orizzontali; interrupt the sentence=interrompono la frase; create pauses=creano pause; leave the meaning open=lasciano aperto il significato; with a capital letter=con la maiuscola; the importance of characters=l'importanza di personaggi; were first published=furono pubblicate per la prima volta; replaced the dashes=sostituirono le lineette; normal punctuation=la punteggiatura normale; corrected the capitals=corressero le maiuscole; a complete edition=un'edizione completa; as she had written them=come lei le aveva scritte
her rhythm=il suo ritmo; Protestant hymns=inni protestanti; as a child=da bambina; short stanzas of four lines=brevi strofe di quattro versi; eight and six syllables=otto e sei sillabe; a simple song=una canzone semplice; this familiar form=questa forma familiare; surprising ideas=idee sorprendenti; doubt rather than faith=il dubbio più che la fede; slant rhyme=rima imperfetta (letteralmente: rima obliqua); half rhyme=rima imperfetta; almost rhyme=quasi fanno rima; not quite=non del tutto; room=stanza; storm=tempesta; an unsettled sound=un suono inquieto
extremely compressed=estremamente concentrato; leaves out small words=omette le parole piccole; unusual images=immagini insolite; jumps from one idea to another=salta da un'idea all'altra; fill the gaps=riempire i vuoti; her own advice=lei stessa un consiglio; tell all the truth but tell it slant=dire tutta la verità ma dirla di sbieco; like lightning=come un lampo; must be revealed gradually=deve rivelarsi a poco a poco; it would blind us=ci accecherebbe
`,
    },
    {
      slug: 'death',
      level: 'B2',
      work: true,
      title: 'Poems About Death and Eternity',
      titleIt: "Le poesie sulla morte e l'eternità",
      body: `
Death is the subject Emily Dickinson returned to most often, and some of her greatest poems imagine the moment of dying or what comes after it. | La morte è il tema a cui Emily Dickinson tornò più spesso, e alcune delle sue poesie più grandi immaginano il momento della morte o ciò che viene dopo.
This was not only a literary choice: in nineteenth-century New England people often died young, and Dickinson saw many friends and relatives disappear. | Non era solo una scelta letteraria: nel New England dell'Ottocento si moriva spesso giovani, e Dickinson vide scomparire molti amici e parenti.
For about fifteen years, as a girl and a young woman, she also lived next to the town cemetery and could see it from her window. | Per circa quindici anni, da bambina e da giovane, visse anche accanto al cimitero della città, che poteva vedere dalla sua finestra.

Her most famous poem on this theme begins "Because I could not stop for Death." | La sua poesia più famosa su questo tema comincia con «Poiché io non potevo fermarmi per la Morte».
Here Death is not a terrible figure, but a polite gentleman who kindly stops his carriage to pick up the speaker, as if he were taking her for a drive. | Qui la Morte non è una figura terribile, ma un gentiluomo cortese che ferma gentilmente la carrozza per prendere a bordo chi parla, come se la portasse a fare un giro.
Immortality rides in the carriage with them. | Con loro, nella carrozza, viaggia l'Immortalità.
On the slow journey they pass a school where children are playing, fields of ripe grain, and the setting sun, images that represent the stages of life: childhood, maturity, and old age. | Nel lento viaggio passano accanto a una scuola dove giocano dei bambini, a campi di grano maturo e al sole che tramonta, immagini che rappresentano le fasi della vita: l'infanzia, la maturità e la vecchiaia.
Then they stop at a house that is hardly above the ground, which is clearly a grave. | Poi si fermano davanti a una casa che sporge appena dal terreno, ed è chiaramente una tomba.
In the last stanza the speaker reveals that this happened centuries ago, but the time has felt shorter than a day. | Nell'ultima strofa chi parla rivela che è successo secoli fa, ma il tempo le è sembrato più breve di un giorno.

Another famous poem, "I heard a Fly buzz – when I died," describes a deathbed scene from the point of view of the dying person. | Un'altra poesia famosa, «Ho sentito una mosca ronzare quando sono morta», descrive una scena sul letto di morte dal punto di vista della persona che muore.
The family is waiting in silence for the solemn moment when the soul leaves the body, perhaps to meet God. | La famiglia aspetta in silenzio il momento solenne in cui l'anima lascia il corpo, forse per incontrare Dio.
But instead of a vision of heaven, a common fly comes between the dying woman and the light, with its uncertain, stumbling buzz, and then she can see no more. | Ma invece di una visione del paradiso, una comune mosca si mette tra la morente e la luce, con il suo ronzio incerto e incespicante, e poi lei non vede più niente.
The poem is almost ironic: the great question of what happens after death receives no answer, only the small, ordinary noise of an insect. | La poesia è quasi ironica: la grande domanda su che cosa succede dopo la morte non riceve risposta, solo il piccolo rumore quotidiano di un insetto.

In these poems Dickinson neither accepts the comforting answers of religion nor rejects them completely. | In queste poesie Dickinson né accetta le risposte consolanti della religione né le respinge del tutto.
She looks at death with curiosity, humor, and fear, and she leaves the reader with questions rather than certainties. | Guarda la morte con curiosità, umorismo e paura, e lascia il lettore con domande più che con certezze.
`,
      glossary: `
poems about death and eternity=le poesie sulla morte e l'eternità; returned to most often=tornò più spesso; the moment of dying=il momento della morte; what comes after it=ciò che viene dopo; a literary choice=una scelta letteraria; nineteenth-century New England=il New England dell'Ottocento; died young=si moriva giovani; friends and relatives=amici e parenti; the funerals passing=i funerali che passavano; on their way to=diretti a; the town cemetery=il cimitero della città
on this theme=su questo tema; Because I could not stop for Death=Poiché io non potevo fermarmi per la Morte; a terrible figure=una figura terribile; a polite gentleman=un gentiluomo cortese; kindly stops his carriage=ferma gentilmente la carrozza; to pick up the speaker=per prendere a bordo chi parla; as if he were taking her for a drive=come se la portasse a fare un giro; rides in the carriage=viaggia nella carrozza; the slow journey=il lento viaggio; children are playing=giocano dei bambini; fields of ripe grain=campi di grano maturo; the setting sun=il sole che tramonta; the stages of life=le fasi della vita; old age=la vecchiaia; hardly above the ground=sporge appena dal terreno; in the last stanza=nell'ultima strofa; centuries ago=secoli fa; shorter than a day=più breve di un giorno
I heard a Fly buzz – when I died=Ho sentito una mosca ronzare quando sono morta; a deathbed scene=una scena sul letto di morte; from the point of view=dal punto di vista; the dying person=la persona che muore; waiting in silence=aspetta in silenzio; the solemn moment=il momento solenne; leaves the body=lascia il corpo; a vision of heaven=una visione del paradiso; a common fly=una comune mosca; the dying woman=la morente; uncertain, stumbling buzz=ronzio incerto e incespicante; can see no more=non vede più niente; almost ironic=quasi ironica; the great question=la grande domanda; after death=dopo la morte; receives no answer=non riceve risposta; ordinary noise=rumore quotidiano; an insect=un insetto
neither accepts=né accetta; comforting answers=risposte consolanti; nor rejects them completely=né le respinge del tutto; with curiosity, humor, and fear=con curiosità, umorismo e paura; questions rather than certainties=domande più che certezze
`,
    },
    {
      slug: 'hope-and-soul',
      level: 'B2',
      work: true,
      title: 'Poems About Hope, Nature, and the Self',
      titleIt: "Le poesie sulla speranza, la natura e l'io",
      body: `
Not all of Emily Dickinson's poems are dark. | Non tutte le poesie di Emily Dickinson sono cupe.
Many of them describe small things with joy and wit, and some explore the mysteries of the human mind with surprising modern insight. | Molte descrivono piccole cose con gioia e arguzia, e alcune esplorano i misteri della mente umana con un'intuizione sorprendentemente moderna.

One of her best-loved poems begins with the line "'Hope' is the thing with feathers." | Una delle sue poesie più amate comincia con il verso «La "Speranza" è una cosa con le piume».
In it, hope is imagined as a little bird that lives in the soul and sings a tune without words, never stopping. | In essa la speranza è immaginata come un uccellino che vive nell'anima e canta una melodia senza parole, senza fermarsi mai.
It sings most sweetly in the worst storms, and it has kept many people warm in the coldest land and on the strangest sea. | Canta più dolcemente durante le tempeste peggiori, e ha tenuto al caldo molte persone nella terra più fredda e sul mare più strano.
Yet, the poet says, even in the most extreme situations, it has never asked her for a single crumb. | Eppure, dice la poetessa, anche nelle situazioni più estreme non le ha mai chiesto nemmeno una briciola.
Hope gives everything and asks for nothing in return. | La speranza dà tutto e non chiede niente in cambio.

Dickinson also wrote about the self and about fame. | Dickinson scrisse anche dell'io e della fama.
In "I'm Nobody! Who are you?" the speaker happily meets another nobody and suggests that they keep their secret, because being somebody would be dreary. | In «Io sono Nessuno! Tu chi sei?» chi parla incontra felice un altro nessuno e propone di mantenere il segreto, perché essere qualcuno sarebbe noioso.
Famous people, she says, are like frogs that repeat their names all summer long to an admiring swamp. | Le persone famose, dice, sono come rane che ripetono il proprio nome per tutta l'estate a una palude che le ammira.
Coming from a poet who refused to publish, these lines sound almost like a personal manifesto. | Dette da una poetessa che rifiutava di pubblicare, queste righe suonano quasi come un manifesto personale.

Nature appears everywhere in her poetry, but it is never simply pretty. | La natura compare ovunque nella sua poesia, ma non è mai semplicemente graziosa.
She observed bees, birds, snakes, and the changing light of the seasons with the precision of a scientist. | Osservava le api, gli uccelli, i serpenti e la luce che cambia con le stagioni con la precisione di una scienziata.
In "There's a certain Slant of light," a winter afternoon light becomes a kind of heavenly pain that leaves no visible wound but changes the soul from within. | In «C'è una certa luce obliqua», la luce di un pomeriggio d'inverno diventa una specie di dolore celeste che non lascia ferite visibili ma cambia l'anima dall'interno.
For Dickinson, the outer world and the inner world are always connected, and a change in the weather can reveal a truth about the heart. | Per Dickinson il mondo esterno e quello interiore sono sempre collegati, e un cambiamento del tempo può rivelare una verità sul cuore.
`,
      glossary: `
poems about hope, nature, and the self=le poesie sulla speranza, la natura e l'io; not all of=non tutte; small things=piccole cose; with joy and wit=con gioia e arguzia; explore the mysteries=esplorano i misteri; the human mind=la mente umana; surprising modern insight=un'intuizione sorprendentemente moderna
best-loved poems=poesie più amate; with the line=con il verso; Hope is the thing with feathers=la Speranza è una cosa con le piume; a little bird=un uccellino; sings a tune without words=canta una melodia senza parole; never stopping=senza fermarsi mai; most sweetly=più dolcemente; the worst storms=le tempeste peggiori; has kept many people warm=ha tenuto al caldo molte persone; the coldest land=la terra più fredda; the strangest sea=il mare più strano; the most extreme situations=le situazioni più estreme; a single crumb=nemmeno una briciola; asks for nothing in return=non chiede niente in cambio
the self=l'io; about fame=della fama; I'm Nobody! Who are you?=Io sono Nessuno! Tu chi sei?; another nobody=un altro nessuno; keep their secret=mantenere il segreto; being somebody=essere qualcuno; would be dreary=sarebbe noioso; famous people=le persone famose; like frogs=come rane; all summer long=per tutta l'estate; an admiring swamp=una palude che le ammira; coming from a poet=dette da una poetessa; refused to publish=rifiutava di pubblicare; a personal manifesto=un manifesto personale
appears everywhere=compare ovunque; simply pretty=semplicemente graziosa; bees, birds, snakes=le api, gli uccelli, i serpenti; the changing light of the seasons=la luce che cambia con le stagioni; the precision of a scientist=la precisione di una scienziata; There's a certain Slant of light=C'è una certa luce obliqua; a winter afternoon light=la luce di un pomeriggio d'inverno; heavenly pain=dolore celeste; leaves no visible wound=non lascia ferite visibili; from within=dall'interno; the outer world=il mondo esterno; the inner world=il mondo interiore; a change in the weather=un cambiamento del tempo; reveal a truth about the heart=rivelare una verità sul cuore
`,
    },
    {
      slug: 'legacy',
      level: 'B2',
      title: 'How Emily Dickinson Was Discovered',
      titleIt: 'Come fu scoperta Emily Dickinson',
      body: `
When Emily Dickinson died in 1886, almost nobody outside her family and a few friends knew that she was a poet. | Quando Emily Dickinson morì, nel 1886, quasi nessuno al di fuori della famiglia e di pochi amici sapeva che era una poetessa.
She had asked her sister Lavinia to burn her letters, and Lavinia obeyed, but she found no instructions about the poems. | Aveva chiesto alla sorella Lavinia di bruciare le sue lettere, e Lavinia obbedì, ma non trovò istruzioni sulle poesie.

In a chest in Emily's bedroom she discovered about forty small booklets, which Emily had made herself by copying her poems on sheets of paper and sewing them together with thread. | In un baule nella camera di Emily scoprì una quarantina di libretti, che Emily aveva fatto da sé copiando le poesie su fogli di carta e cucendoli insieme con il filo.
There were also hundreds of other poems written on loose sheets, on the backs of envelopes, and on scraps of paper. | C'erano anche centinaia di altre poesie scritte su fogli sciolti, sul retro di buste e su pezzetti di carta.
Lavinia decided that the world should read them. | Lavinia decise che il mondo doveva leggerle.

The first selection was published in 1890, edited by Higginson and by Mabel Loomis Todd, a friend of the family. | La prima scelta fu pubblicata nel 1890, curata da Higginson e da Mabel Loomis Todd, un'amica di famiglia.
To make the poems more acceptable to the public, they gave them titles, corrected the rhymes and punctuation, and sometimes changed words. | Per rendere le poesie più accettabili per il pubblico, diedero loro dei titoli, corressero le rime e la punteggiatura e a volte cambiarono delle parole.
The book was an unexpected success and was reprinted many times in its first two years, and more volumes followed. | Il libro ebbe un successo inatteso e fu ristampato molte volte nei primi due anni, e seguirono altri volumi.
However, a bitter quarrel between Mabel Loomis Todd and the Dickinson family, partly caused by a love affair between Mabel and Emily's brother Austin, divided the manuscripts for decades. | Tuttavia un'aspra lite tra Mabel Loomis Todd e la famiglia Dickinson, causata in parte da una relazione amorosa tra Mabel e il fratello di Emily, Austin, divise i manoscritti per decenni.

Only in 1955 did the scholar Thomas H. Johnson publish a complete edition of all her poems, with her original dashes and capitals, numbered in the order in which he thought they had been written. | Solo nel 1955 lo studioso Thomas H. Johnson pubblicò un'edizione completa di tutte le sue poesie, con le lineette e le maiuscole originali, numerate nell'ordine in cui pensava che fossero state scritte.
Since then, Emily Dickinson has been recognized, together with Walt Whitman, as one of the two founders of modern American poetry. | Da allora Emily Dickinson è stata riconosciuta, insieme a Walt Whitman, come uno dei due fondatori della poesia americana moderna.
The two poets never met and were completely different: Whitman wrote long, open lines for the crowd, while Dickinson wrote short, secret poems for herself. | I due poeti non si incontrarono mai ed erano del tutto diversi: Whitman scriveva versi lunghi e aperti per la folla, mentre Dickinson scriveva poesie brevi e segrete per se stessa.
Her house in Amherst is now a museum, and the woman who hid her poems in a chest is today one of the most read poets in the world. | La sua casa di Amherst oggi è un museo, e la donna che nascondeva le sue poesie in un baule è oggi una delle poetesse più lette al mondo.
`,
      glossary: `
how Emily Dickinson was discovered=come fu scoperta Emily Dickinson; almost nobody=quasi nessuno; outside her family=al di fuori della famiglia; a few friends=pochi amici; to burn her letters=di bruciare le sue lettere; found no instructions=non trovò istruzioni
in a chest=in un baule; Emily's bedroom=la camera di Emily; about forty small booklets=una quarantina di libretti; had made herself=aveva fatto da sé; sheets of paper=fogli di carta; sewing them together with thread=cucendoli insieme con il filo; loose sheets=fogli sciolti; the backs of envelopes=il retro di buste; scraps of paper=pezzetti di carta; the world should read them=il mondo doveva leggerle
the first selection=la prima scelta; edited by=curata da; Higginson=Higginson (scrittore, amico di Emily); Mabel Loomis Todd=Mabel Loomis Todd (curatrice delle prime edizioni); a friend of the family=un'amica di famiglia; more acceptable to the public=più accettabili per il pubblico; gave them titles=diedero loro dei titoli; an unexpected success=un successo inatteso; was reprinted many times=fu ristampato molte volte; in its first two years=nei primi due anni; more volumes followed=seguirono altri volumi; a bitter quarrel=un'aspra lite; the Dickinson family=la famiglia Dickinson; a love affair=una relazione amorosa; Emily's brother Austin=il fratello di Emily, Austin; for decades=per decenni
the scholar Thomas H. Johnson=lo studioso Thomas H. Johnson; a complete edition=un'edizione completa; her original dashes and capitals=le lineette e le maiuscole originali; in the order in which=nell'ordine in cui; had been written=fossero state scritte; since then=da allora; has been recognized=è stata riconosciuta; together with=insieme a; Walt Whitman=Walt Whitman (poeta americano); the two founders=i due fondatori; modern American poetry=la poesia americana moderna; never met=non si incontrarono mai; long, open lines=versi lunghi e aperti; for the crowd=per la folla; short, secret poems=poesie brevi e segrete; for herself=per se stessa; the most read poets in the world=le poetesse più lette al mondo
`,
    },
  ]),
};
