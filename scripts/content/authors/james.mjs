// William James: vita, pensiero (pragmatismo) e spiegazione delle opere principali, tutti testi scritti da
// noi (livello B2), con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
William=William (nome); James=James (cognome); James's=di James
Agassiz=Agassiz (naturalista svizzero-americano); Alice=Alice (nome); B=B (iniziale); Bertrand=Bertrand (nome); Bois=Bois (Du Bois: cognome); Brazil=Brasile; Brown=Brown (università americana); Carl=Carl (nome); Charles=Charles (nome); Clifford=Clifford (cognome); Clifford's=di Clifford; Dewey=Dewey (cognome); Du=Du (Du Bois: cognome); E=E (iniziale); Edinburgh=Edimburgo; Gertrude=Gertrude (nome); Gibbens=Gibbens (cognome); Hampshire=Hampshire (New Hampshire: Stato americano); Harvard=Harvard (università); Henry=Henry (nome); Howe=Howe (secondo nome); John=John (nome); Joyce=Joyce (scrittore irlandese); Lange=Lange (medico danese); Louis=Louis (nome); Peirce=Peirce (filosofo americano); Roosevelt=Roosevelt (presidente americano); Russell=Russell (filosofo inglese); Sanders=Sanders (secondo nome); Stein=Stein (scrittrice americana); Switzerland=Svizzera; Theodore=Theodore (nome); thirty-five=trentacinque; Virginia=Virginia (nome); W=W (iniziale); Woolf=Woolf (scrittrice inglese); Yale=Yale (università americana); York=York (New York)
`;

export default {
  author: {
    slug: 'james',
    name: 'William James',
    born: 1842,
    died: 1910,
    country: 'Stati Uniti',
    summary: 'Psicologo e filosofo, padre del pragmatismo: studiò la coscienza come un flusso e giudicò le idee dalle loro conseguenze nella vita.',
    voice: 'en-US-Wavenet-B',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of William James',
      titleIt: 'La vita di William James',
      body: `
William James was born in New York on January 11, 1842, the oldest of five children in a rich and unusual family. | William James nacque a New York l'11 gennaio 1842, primo di cinque figli di una famiglia ricca e fuori dal comune.
His father, Henry James Senior, was an independent religious thinker who wanted his children to see the world, so they grew up moving between America, England, France, Switzerland, and Germany. | Il padre, Henry James senior, era un pensatore religioso indipendente che voleva che i figli conoscessero il mondo, così crebbero spostandosi tra America, Inghilterra, Francia, Svizzera e Germania.
His younger brother Henry became one of the greatest novelists in the English language, and his sister Alice became known for her remarkable diary. | Il fratello minore Henry diventò uno dei più grandi romanzieri di lingua inglese, e la sorella Alice diventò nota per il suo straordinario diario.

At eighteen William wanted to be a painter, but after a year he changed his mind and studied chemistry and then medicine at Harvard. | A diciotto anni William voleva fare il pittore, ma dopo un anno cambiò idea e studiò chimica e poi medicina a Harvard.
In 1865 he joined a scientific expedition to Brazil, led by the famous naturalist Louis Agassiz, but he was often sick and discovered that he did not enjoy collecting specimens. | Nel 1865 partecipò a una spedizione scientifica in Brasile, guidata dal famoso naturalista Louis Agassiz, ma fu spesso malato e scoprì che raccogliere campioni non gli piaceva.
After finishing his medical degree, he fell into a deep depression and even thought about suicide. | Dopo la laurea in medicina cadde in una profonda depressione e pensò perfino al suicidio.
He found a way out by reading a French philosopher who defended free will, and on April 30, 1870, he wrote in his diary that his first act of free will would be to believe in free will. | Trovò una via d'uscita leggendo un filosofo francese che difendeva il libero arbitrio, e il 30 aprile 1870 scrisse nel diario che il suo primo atto di libero arbitrio sarebbe stato credere nel libero arbitrio.

In 1872 he began teaching at Harvard, where he stayed for thirty-five years, moving from physiology to psychology and finally to philosophy. | Nel 1872 cominciò a insegnare a Harvard, dove rimase trentacinque anni, passando dalla fisiologia alla psicologia e infine alla filosofia.
He created one of the first laboratories of experimental psychology in America, and in 1878 he married Alice Howe Gibbens, a teacher who supported his work for the rest of his life. | Creò uno dei primi laboratori di psicologia sperimentale in America, e nel 1878 sposò Alice Howe Gibbens, un'insegnante che sostenne il suo lavoro per il resto della vita.
His students included the future president Theodore Roosevelt, the writer Gertrude Stein, and the civil rights leader W. E. B. Du Bois. | Tra i suoi studenti ci furono il futuro presidente Theodore Roosevelt, la scrittrice Gertrude Stein e il leader dei diritti civili W. E. B. Du Bois.

He was a brilliant and lively teacher, and his books, written in a clear and personal style, were read far beyond the universities. | Era un insegnante brillante e vivace, e i suoi libri, scritti in uno stile chiaro e personale, furono letti ben oltre le università.
He suffered from heart disease in his last years, and he died at his country house in New Hampshire on August 26, 1910. | Negli ultimi anni soffrì di una malattia di cuore, e morì nella sua casa di campagna nel New Hampshire il 26 agosto 1910.
`,
      glossary: `
will=volontà
the life of William James=la vita di William James; was born in New York=nacque a New York; on January 11, 1842=l'11 gennaio 1842; the oldest of five children=primo di cinque figli; a rich and unusual family=una famiglia ricca e fuori dal comune; Henry James Senior=Henry James senior (padre); religious thinker=pensatore religioso; see the world=conoscessero il mondo; grew up moving between=crebbero spostandosi tra; his younger brother Henry=il fratello minore Henry; the greatest novelists=i più grandi romanzieri; in the English language=di lingua inglese; became known for=diventò nota per; remarkable diary=straordinario diario
at eighteen=a diciotto anni; changed his mind=cambiò idea; a scientific expedition=una spedizione scientifica; led by=guidata da; the famous naturalist Louis Agassiz=il famoso naturalista Louis Agassiz; collecting specimens=raccogliere campioni; his medical degree=la laurea in medicina; fell into a deep depression=cadde in una profonda depressione; thought about suicide=pensò al suicidio; a way out=una via d'uscita; free will=libero arbitrio; on April 30, 1870=il 30 aprile 1870; his first act of free will=il suo primo atto di libero arbitrio
began teaching=cominciò a insegnare; for thirty-five years=trentacinque anni; experimental psychology=psicologia sperimentale; Alice Howe Gibbens=Alice Howe Gibbens (moglie di James); for the rest of his life=per il resto della vita; the future president=il futuro presidente; Theodore Roosevelt=Theodore Roosevelt (presidente degli Stati Uniti); Gertrude Stein=Gertrude Stein (scrittrice americana); the civil rights leader=il leader dei diritti civili; W. E. B. Du Bois=W. E. B. Du Bois (sociologo e attivista afroamericano)
a brilliant and lively teacher=un insegnante brillante e vivace; a clear and personal style=uno stile chiaro e personale; far beyond the universities=ben oltre le università; heart disease=malattia di cuore; in his last years=negli ultimi anni; his country house=la sua casa di campagna; New Hampshire=New Hampshire (Stato del nord-est); on August 26, 1910=il 26 agosto 1910
`,
    },
    {
      slug: 'psychology',
      level: 'B2',
      work: true,
      title: 'The Principles of Psychology',
      titleIt: 'I principi di psicologia',
      body: `
The Principles of Psychology, published in 1890, took James twelve years to write and fills two thick volumes. | I principi di psicologia, pubblicato nel 1890, costò a James dodici anni di lavoro e riempie due grossi volumi.
It helped to turn psychology from a branch of philosophy into an independent science, and it is still read today because of its vivid style and its many observations from everyday life. | Contribuì a trasformare la psicologia da ramo della filosofia in scienza indipendente, e si legge ancora oggi per il suo stile vivace e per le molte osservazioni prese dalla vita quotidiana.
James defined psychology as the science of mental life, and he insisted that it should study the mind together with the brain and the body. | James definì la psicologia la scienza della vita mentale, e insistette che dovesse studiare la mente insieme al cervello e al corpo.

The book's most famous chapter describes what James called the stream of thought, or stream of consciousness. | Il capitolo più famoso del libro descrive quello che James chiamò il flusso del pensiero, o flusso di coscienza.
Many psychologists of his time imagined the mind as a collection of separate sensations and ideas, like bricks in a wall. | Molti psicologi del suo tempo immaginavano la mente come un insieme di sensazioni e idee separate, come i mattoni di un muro.
James replied that consciousness is not chopped up in bits, but flows continuously, like a river. | James rispose che la coscienza non è tagliata a pezzi, ma scorre di continuo, come un fiume.
Every thought is personal, always changing, and connected to the thoughts that come before and after it, and it is surrounded by a fringe of vague feelings and meanings. | Ogni pensiero è personale, sempre in cambiamento e legato ai pensieri che vengono prima e dopo, ed è circondato da un alone di sensazioni e significati vaghi.
This idea later influenced novelists such as James Joyce and Virginia Woolf, who tried to reproduce the flow of the mind in their writing. | Questa idea influenzò più tardi romanzieri come James Joyce e Virginia Woolf, che cercarono di riprodurre il flusso della mente nella loro scrittura.

Another famous chapter is about habit. | Un altro capitolo famoso riguarda l'abitudine.
James explains that repeated actions create paths in the nervous system, so that they become easier and almost automatic. | James spiega che le azioni ripetute creano dei percorsi nel sistema nervoso, così che diventano più facili e quasi automatiche.
He calls habit the enormous flywheel of society, because it keeps people in their jobs and social positions, and he advises the young to make useful actions automatic as early as possible. | Chiama l'abitudine l'enorme volano della società, perché tiene le persone nei loro mestieri e nelle loro posizioni sociali, e consiglia ai giovani di rendere automatiche le azioni utili il prima possibile.

James also proposed a surprising theory of emotion, developed at the same time by the Danish doctor Carl Lange. | James propose anche una teoria sorprendente delle emozioni, sviluppata nello stesso periodo dal medico danese Carl Lange.
Common sense says that we see a bear, feel afraid, and then run. | Il senso comune dice che vediamo un orso, abbiamo paura e poi scappiamo.
James argued that the order is the opposite: we feel afraid because our body trembles and runs, and we feel sorry because we cry. | James sostenne che l'ordine è il contrario: abbiamo paura perché il nostro corpo trema e scappa, e siamo tristi perché piangiamo.
Modern research has shown that the truth is more complex, but the idea that the body plays a central role in our emotions remains very influential. | La ricerca moderna ha mostrato che la verità è più complessa, ma l'idea che il corpo abbia un ruolo centrale nelle emozioni resta molto influente.
`,
      glossary: `
The Principles of Psychology=I principi di psicologia (1890); took James twelve years to write=costò a James dodici anni di lavoro; two thick volumes=due grossi volumi; helped to turn psychology=contribuì a trasformare la psicologia; a branch of philosophy=un ramo della filosofia; an independent science=una scienza indipendente; vivid style=stile vivace; observations from everyday life=osservazioni prese dalla vita quotidiana; the science of mental life=la scienza della vita mentale; together with the brain and the body=insieme al cervello e al corpo
the book's most famous chapter=il capitolo più famoso del libro; the stream of thought=il flusso del pensiero; stream of consciousness=flusso di coscienza; psychologists of his time=psicologi del suo tempo; separate sensations and ideas=sensazioni e idee separate; like bricks in a wall=come i mattoni di un muro; chopped up in bits=tagliata a pezzi; flows continuously=scorre di continuo; always changing=sempre in cambiamento; connected to=legato a; come before and after it=vengono prima e dopo; a fringe of vague feelings and meanings=un alone di sensazioni e significati vaghi; James Joyce=James Joyce (scrittore irlandese); Virginia Woolf=Virginia Woolf (scrittrice inglese); the flow of the mind=il flusso della mente
is about habit=riguarda l'abitudine; repeated actions=azioni ripetute; create paths=creano dei percorsi; the nervous system=il sistema nervoso; almost automatic=quasi automatiche; the enormous flywheel of society=l'enorme volano della società; social positions=posizioni sociali; advises the young=consiglia ai giovani; as early as possible=il prima possibile
a surprising theory of emotion=una teoria sorprendente delle emozioni; at the same time=nello stesso periodo; the Danish doctor Carl Lange=il medico danese Carl Lange; common sense=il senso comune; we see a bear=vediamo un orso; feel afraid=abbiamo paura; the order is the opposite=l'ordine è il contrario; our body trembles and runs=il nostro corpo trema e scappa; we feel sorry because we cry=siamo tristi perché piangiamo; modern research=la ricerca moderna; more complex=più complessa; plays a central role=ha un ruolo centrale; remains very influential=resta molto influente
`,
    },
    {
      slug: 'will-to-believe',
      level: 'B2',
      work: true,
      title: 'The Will to Believe',
      titleIt: 'La volontà di credere',
      body: `
The Will to Believe is a lecture that James gave to students at Yale and Brown in 1896 and published the following year. | La volontà di credere è una conferenza che James tenne agli studenti di Yale e di Brown nel 1896 e pubblicò l'anno seguente.
It was a reply to the English mathematician William Clifford, who had argued that it is wrong always, everywhere, and for anyone, to believe anything upon insufficient evidence. | Era una risposta al matematico inglese William Clifford, che aveva sostenuto che è sbagliato sempre, ovunque e per chiunque credere qualcosa sulla base di prove insufficienti.
Clifford's rule sounds reasonable, especially in science, but James thought that in some situations it is not only impossible to follow, but harmful. | La regola di Clifford sembra ragionevole, soprattutto nella scienza, ma James pensava che in alcune situazioni non solo sia impossibile seguirla, ma sia dannosa.

James begins by defining the kind of choice he is talking about, which he calls a genuine option. | James comincia definendo il tipo di scelta di cui parla, che chiama un'opzione autentica.
A genuine option has three features. | Un'opzione autentica ha tre caratteristiche.
It is living, which means that both possibilities seem real to the person who must choose. | È viva, cioè entrambe le possibilità sembrano reali a chi deve scegliere.
It is forced, which means that there is no third way and refusing to choose is already a choice. | È obbligata, cioè non esiste una terza via, e rifiutarsi di scegliere è già una scelta.
And it is momentous, which means that the stakes are high and the opportunity may not come again. | Ed è decisiva, cioè la posta in gioco è alta e l'occasione potrebbe non ripresentarsi.

When an option of this kind cannot be decided by evidence or logic, James argues, we have the right to let our passional nature decide. | Quando un'opzione di questo tipo non si può decidere con le prove o con la logica, sostiene James, abbiamo il diritto di lasciar decidere la nostra natura emotiva.
Religious belief is his main example: we cannot prove or disprove the existence of God, but refusing to believe until we have proof means losing the possible benefits of faith. | La fede religiosa è il suo esempio principale: non possiamo dimostrare né confutare l'esistenza di Dio, ma rifiutarsi di credere finché non si hanno prove significa perdere i possibili benefici della fede.
In some cases, he adds, faith can even help to create the fact it believes in. | In alcuni casi, aggiunge, la fede può perfino contribuire a creare il fatto in cui crede.
If I believe that a person likes me and act on that belief, my trust may make the friendship real. | Se credo che una persona mi voglia bene e agisco di conseguenza, la mia fiducia può rendere reale l'amicizia.
In another essay from the same collection, he adds that a climber in a dangerous situation who believes he can make a difficult jump is much more likely to succeed. | In un altro saggio della stessa raccolta aggiunge che uno scalatore in una situazione pericolosa che crede di poter fare un salto difficile ha molte più probabilità di riuscirci.

Critics accused James of encouraging wishful thinking, and he later joked that he should have called the essay The Right to Believe. | I critici accusarono James di incoraggiare l'illusione di credere a ciò che si desidera, e lui più tardi scherzò che avrebbe dovuto intitolare il saggio Il diritto di credere.
His point was not that we may believe whatever we like, but that where evidence cannot decide, a reasonable person is allowed to take a risk. | Il suo punto non era che possiamo credere a qualunque cosa ci piaccia, ma che dove le prove non possono decidere, una persona ragionevole ha il diritto di correre un rischio.
`,
      glossary: `
will=volontà
The Will to Believe=La volontà di credere (1896); gave to students=tenne agli studenti; Yale and Brown=Yale e Brown (università americane); the following year=l'anno seguente; the English mathematician William Clifford=il matematico inglese William Clifford; it is wrong always, everywhere, and for anyone=è sbagliato sempre, ovunque e per chiunque; upon insufficient evidence=sulla base di prove insufficienti; Clifford's rule=la regola di Clifford; sounds reasonable=sembra ragionevole; not only impossible to follow=non solo impossibile da seguire
begins by defining=comincia definendo; the kind of choice=il tipo di scelta; he is talking about=di cui parla; a genuine option=un'opzione autentica; three features=tre caratteristiche; both possibilities=entrambe le possibilità; the person who must choose=chi deve scegliere; no third way=nessuna terza via; refusing to choose=rifiutarsi di scegliere; is already a choice=è già una scelta; the stakes are high=la posta in gioco è alta; may not come again=potrebbe non ripresentarsi
of this kind=di questo tipo; cannot be decided by evidence or logic=non si può decidere con le prove o con la logica; we have the right to=abbiamo il diritto di; our passional nature=la nostra natura emotiva; religious belief=fede religiosa; main example=esempio principale; prove or disprove=dimostrare né confutare; the existence of God=l'esistenza di Dio; until we have proof=finché non si hanno prove; the possible benefits of faith=i possibili benefici della fede; in some cases=in alcuni casi; the fact it believes in=il fatto in cui crede; likes me=mi vuole bene; act on that belief=agisco di conseguenza; make the friendship real=rendere reale l'amicizia; in another essay from the same collection=in un altro saggio della stessa raccolta; a climber=uno scalatore; a difficult jump=un salto difficile; much more likely to succeed=molte più probabilità di riuscirci
encouraging wishful thinking=incoraggiare l'illusione di credere a ciò che si desidera; should have called the essay=avrebbe dovuto intitolare il saggio; The Right to Believe=Il diritto di credere; his point=il suo punto; whatever we like=qualunque cosa ci piaccia; a reasonable person=una persona ragionevole; is allowed to take a risk=ha il diritto di correre un rischio
`,
    },
    {
      slug: 'varieties',
      level: 'B2',
      work: true,
      title: 'The Varieties of Religious Experience',
      titleIt: "Le varie forme dell'esperienza religiosa",
      body: `
The Varieties of Religious Experience began as a series of lectures that James gave at the University of Edinburgh in 1901 and 1902, and it was published in 1902. | Le varie forme dell'esperienza religiosa nacque come una serie di conferenze che James tenne all'Università di Edimburgo nel 1901 e nel 1902, e fu pubblicato nel 1902.
It is a study not of churches or theology, but of personal religious experience, which James considered the root of all religions. | È uno studio non delle chiese o della teologia, ma dell'esperienza religiosa personale, che James considerava la radice di tutte le religioni.
He approached the subject as a psychologist, collecting hundreds of documents in which people described their own conversions, visions, and moments of mystical union. | Affrontò il tema da psicologo, raccogliendo centinaia di documenti in cui le persone descrivevano le proprie conversioni, visioni e momenti di unione mistica.

James distinguishes between two types of religious personality. | James distingue tra due tipi di personalità religiosa.
The healthy-minded are naturally optimistic: they see the world as good and feel at home in it, and their religion is a happy one. | Gli animi sani sono ottimisti per natura: vedono il mondo come buono e ci si sentono a casa, e la loro religione è felice.
The sick souls, on the other hand, are deeply aware of evil, suffering, and death, and they cannot be happy until they find some kind of deliverance. | Le anime malate, invece, sono profondamente consapevoli del male, della sofferenza e della morte, e non possono essere felici finché non trovano una qualche forma di liberazione.
For them, true peace comes only after a crisis and a conversion, which is why James calls them twice-born. | Per loro la vera pace arriva solo dopo una crisi e una conversione, ed è per questo che James li chiama nati due volte.
In the chapter on the sick soul, James includes the anonymous account of a man who suddenly felt a horrible fear of his own existence; later scholars discovered that the man was James himself. | Nel capitolo sull'anima malata James include il racconto anonimo di un uomo che provò all'improvviso una paura orribile della propria esistenza; in seguito gli studiosi scoprirono che quell'uomo era James stesso.

One of the most influential chapters concerns mysticism. | Uno dei capitoli più influenti riguarda il misticismo.
James identifies four marks of mystical experience: it cannot be described in words, it seems to give real knowledge, it lasts only a short time, and the person feels passive, as if grasped by a higher power. | James individua quattro caratteri dell'esperienza mistica: non si può descrivere a parole, sembra dare una conoscenza reale, dura solo poco tempo, e la persona si sente passiva, come afferrata da un potere superiore.

James did not try to prove that religious beliefs are true. | James non cercò di dimostrare che le credenze religiose sono vere.
Instead, following his pragmatic method, he judged religion by its fruits, not by its roots: what matters is the effect it has on people's lives. | Invece, seguendo il suo metodo pragmatico, giudicò la religione dai suoi frutti, non dalle sue radici: ciò che conta è l'effetto che ha sulla vita delle persone.
He concluded that religious experience can give people strength, courage, and a sense of meaning, and that science has no right to dismiss it as mere illusion. | Concluse che l'esperienza religiosa può dare alle persone forza, coraggio e un senso, e che la scienza non ha il diritto di liquidarla come semplice illusione.
`,
      glossary: `
study=studio
The Varieties of Religious Experience=Le varie forme dell'esperienza religiosa (1902); began as a series of lectures=nacque come una serie di conferenze; the University of Edinburgh=l'Università di Edimburgo; personal religious experience=l'esperienza religiosa personale; the root of all religions=la radice di tutte le religioni; approached the subject=affrontò il tema; as a psychologist=da psicologo; hundreds of documents=centinaia di documenti; their own conversions=le proprie conversioni; moments of mystical union=momenti di unione mistica
distinguishes between=distingue tra; two types of religious personality=due tipi di personalità religiosa; the healthy-minded=gli animi sani; naturally optimistic=ottimisti per natura; feel at home in it=ci si sentono a casa; a happy one=una religione felice; the sick souls=le anime malate; on the other hand=invece; deeply aware of evil=profondamente consapevoli del male; some kind of deliverance=una qualche forma di liberazione; true peace=la vera pace; which is why=ed è per questo che; twice-born=nati due volte; the sick soul=l'anima malata; the anonymous account=il racconto anonimo; a horrible fear=una paura orribile; his own existence=la propria esistenza; later scholars=in seguito gli studiosi; James himself=James stesso
the most influential chapters=i capitoli più influenti; concerns mysticism=riguarda il misticismo; four marks of mystical experience=quattro caratteri dell'esperienza mistica; cannot be described in words=non si può descrivere a parole; real knowledge=una conoscenza reale; lasts only a short time=dura solo poco tempo; feels passive=si sente passiva; as if grasped by a higher power=come afferrata da un potere superiore
did not try to prove=non cercò di dimostrare; religious beliefs=credenze religiose; following his pragmatic method=seguendo il suo metodo pragmatico; judged religion by its fruits=giudicò la religione dai suoi frutti; not by its roots=non dalle sue radici; what matters=ciò che conta; people's lives=la vita delle persone; a sense of meaning=un senso; has no right to dismiss it=non ha il diritto di liquidarla; as mere illusion=come semplice illusione
`,
    },
    {
      slug: 'pragmatism',
      level: 'B2',
      work: true,
      title: 'Pragmatism',
      titleIt: 'Il pragmatismo',
      body: `
Pragmatism, published in 1907, collects eight popular lectures in which James explained the philosophy that made him famous. | Il pragmatismo, pubblicato nel 1907, raccoglie otto conferenze divulgative in cui James spiegò la filosofia che lo rese famoso.
He gave credit for the basic idea to his friend Charles Sanders Peirce, but it was James who turned it into a movement that spread across the world. | Attribuì l'idea di base al suo amico Charles Sanders Peirce, ma fu James a trasformarla in un movimento che si diffuse in tutto il mondo.
The word comes from the Greek for action, and that is the key to the whole method. | La parola viene dal greco e significa azione, ed è questa la chiave di tutto il metodo.

James begins with a story from a camping trip. | James comincia con una storia di una gita in campeggio.
A squirrel is clinging to one side of a tree, while a man walks quickly around the tree trying to see it, but the squirrel always moves to stay on the opposite side. | Uno scoiattolo è aggrappato a un lato di un albero, mentre un uomo gira velocemente intorno all'albero cercando di vederlo, ma lo scoiattolo si sposta sempre per restare sul lato opposto.
His friends were arguing about a question: does the man go round the squirrel or not? | I suoi amici stavano discutendo una questione: l'uomo gira intorno allo scoiattolo oppure no?
James answered that it depends on what you practically mean by "going round." | James rispose che dipende da che cosa si intende in pratica con «girare intorno».
If you mean passing north, east, south, and west of it, the answer is yes, but if you mean being in front of it, then behind it, and so on, the answer is no. | Se si intende passargli a nord, a est, a sud e a ovest, la risposta è sì, ma se si intende stargli davanti, poi dietro e così via, la risposta è no.
Once this is clear, the dispute disappears. | Una volta chiarito questo, la disputa scompare.

This is the pragmatic method: to understand any idea, we should ask what practical difference it would make if it were true. | Questo è il metodo pragmatico: per capire un'idea dobbiamo chiederci quale differenza pratica farebbe se fosse vera.
If two theories make no difference at all to our experience, then they mean the same thing, and arguing about them is a waste of time. | Se due teorie non fanno alcuna differenza per la nostra esperienza, allora significano la stessa cosa, e discuterne è una perdita di tempo.
James applied the same test to old philosophical problems, such as the debate between materialism and religion or between free will and determinism. | James applicò la stessa prova a vecchi problemi filosofici, come il dibattito tra materialismo e religione o tra libero arbitrio e determinismo.

The most controversial part of the book is James's theory of truth. | La parte più discussa del libro è la teoria della verità di James.
For him, an idea is true not because it copies reality like a photograph, but because it works: it guides us successfully through experience and connects well with our other beliefs. | Per lui un'idea è vera non perché copia la realtà come una fotografia, ma perché funziona: ci guida con successo nell'esperienza e si collega bene alle altre nostre convinzioni.
He spoke of the cash value of an idea, meaning its concrete consequences in life. | Parlava del valore in contanti di un'idea, cioè delle sue conseguenze concrete nella vita.
Critics, including Bertrand Russell, accused him of confusing truth with usefulness, but his approach deeply shaped American philosophy, especially through his younger colleague John Dewey. | I critici, tra cui Bertrand Russell, lo accusarono di confondere la verità con l'utilità, ma il suo approccio segnò profondamente la filosofia americana, soprattutto attraverso il suo collega più giovane John Dewey.
`,
      glossary: `
works=funziona; walks=cammina; will=volontà
Pragmatism=Il pragmatismo (1907); collects eight popular lectures=raccoglie otto conferenze divulgative; made him famous=lo rese famoso; gave credit for the basic idea=attribuì l'idea di base; Charles Sanders Peirce=Charles Sanders Peirce (filosofo americano); turned it into a movement=la trasformò in un movimento; spread across the world=si diffuse in tutto il mondo; comes from the Greek for action=viene dal greco e significa azione; the key to the whole method=la chiave di tutto il metodo
a camping trip=una gita in campeggio; a squirrel=uno scoiattolo; is clinging to=è aggrappato a; one side of a tree=un lato di un albero; walks quickly around the tree=gira velocemente intorno all'albero; on the opposite side=sul lato opposto; were arguing about a question=stavano discutendo una questione; go round the squirrel=gira intorno allo scoiattolo; it depends on=dipende da; practically mean=si intende in pratica; going round=girare intorno; north, east, south, and west=a nord, a est, a sud e a ovest; in front of it=davanti; and so on=e così via; once this is clear=una volta chiarito questo; the dispute disappears=la disputa scompare
the pragmatic method=il metodo pragmatico; practical difference=differenza pratica; if it were true=se fosse vera; make no difference at all=non fanno alcuna differenza; mean the same thing=significano la stessa cosa; a waste of time=una perdita di tempo; the same test=la stessa prova; old philosophical problems=vecchi problemi filosofici; free will and determinism=libero arbitrio e determinismo
the most controversial part=la parte più discussa; James's theory of truth=la teoria della verità di James; copies reality like a photograph=copia la realtà come una fotografia; it works=funziona; guides us successfully=ci guida con successo; connects well with=si collega bene a; the cash value of an idea=il valore in contanti di un'idea; concrete consequences=conseguenze concrete; Bertrand Russell=Bertrand Russell (filosofo inglese); confusing truth with usefulness=confondere la verità con l'utilità; deeply shaped American philosophy=segnò profondamente la filosofia americana; his younger colleague John Dewey=il suo collega più giovane John Dewey
`,
    },
  ]),
};
