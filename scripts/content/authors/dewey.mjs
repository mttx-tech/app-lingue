// John Dewey: vita, pensiero e spiegazione delle opere principali, tutti testi scritti da noi (livello B2).
// Dewey è morto nel 1952: le sue opere sono ancora protette in Italia, quindi solo testi nostri, con
// qualche brevissima citazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
John=John (nome); Dewey=Dewey (cognome); Dewey's=di Dewey
Addams=Addams (cognome); Alice=Alice (nome); Burlington=Burlington (città del Vermont); Charles=Charles (nome); Chicago=Chicago; China=Cina; Chipman=Chipman (cognome); Columbia=Columbia (università di New York); Copernicus=Copernico; Darwin=Darwin; Hegel=Hegel (filosofo tedesco); Hopkins=Hopkins (Johns Hopkins: università); Hull=Hull (Hull House: centro sociale); James=James (cognome); Jane=Jane (nome); Japan=Giappone; Johns=Johns (Johns Hopkins: università); Leon=Lev (nome); Lippmann=Lippmann (giornalista americano); Lippmann's=di Lippmann; Mexico=Messico; Michigan=Michigan (Stato americano); Moscow=Mosca; ninety-two=novantadue; Peirce=Peirce (filosofo americano); seventy-seven=settantasette; Trotsky=Trotsky; Turkey=Turchia; Vermont=Vermont (Stato americano); Walter=Walter (nome); William=William (nome); York=York (New York)
`;

export default {
  author: {
    slug: 'dewey',
    name: 'John Dewey',
    born: 1859,
    died: 1952,
    country: 'Stati Uniti',
    summary: "Filosofo pragmatista ed educatore: vedeva le idee come strumenti per risolvere problemi e la scuola come una piccola comunità democratica.",
    voice: 'en-US-Wavenet-I',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of John Dewey',
      titleIt: 'La vita di John Dewey',
      body: `
John Dewey was born on October 20, 1859, in Burlington, Vermont, a small town in New England, the son of a grocer. | John Dewey nacque il 20 ottobre 1859 a Burlington, nel Vermont, una piccola città del New England, figlio di un droghiere.
He studied at the University of Vermont and then taught at high schools for a few years, but he soon realized that he was more interested in philosophy. | Studiò all'Università del Vermont e poi insegnò per qualche anno nelle scuole superiori, ma capì presto che gli interessava di più la filosofia.
In 1884 he received his doctorate from Johns Hopkins University, one of the first American universities organized on the model of German research universities. | Nel 1884 prese il dottorato alla Johns Hopkins University, una delle prime università americane organizzate sul modello delle università di ricerca tedesche.

He taught first at the University of Michigan, and in 1886 he married Alice Chipman, a former student with strong opinions about social justice, who had a great influence on his ideas. | Insegnò prima all'Università del Michigan, e nel 1886 sposò Alice Chipman, una sua ex studentessa con idee forti sulla giustizia sociale, che ebbe una grande influenza sul suo pensiero.
In 1894 he moved to the new University of Chicago, where he founded an experimental elementary school, later known as the Laboratory School, to test his ideas about education. | Nel 1894 si trasferì alla nuova Università di Chicago, dove fondò una scuola elementare sperimentale, poi nota come Laboratory School, per mettere alla prova le sue idee sull'educazione.
In Chicago he also worked with Jane Addams at Hull House, a famous center that helped poor immigrant families. | A Chicago collaborò anche con Jane Addams alla Hull House, un centro famoso che aiutava le famiglie povere di immigrati.

In 1904 he moved to Columbia University in New York, where he taught until 1930 and wrote most of his major works. | Nel 1904 si trasferì alla Columbia University di New York, dove insegnò fino al 1930 e scrisse quasi tutte le sue opere principali.
He became the most famous American philosopher of his time and a public intellectual who wrote about everything from schools to politics. | Diventò il filosofo americano più famoso del suo tempo e un intellettuale pubblico che scriveva di tutto, dalla scuola alla politica.
He traveled widely, giving lectures in Japan, China, Turkey, Mexico, and the Soviet Union, and in China he stayed for more than two years. | Viaggiò molto, tenendo conferenze in Giappone, in Cina, in Turchia, in Messico e nell'Unione Sovietica, e in Cina rimase più di due anni.
He also helped to found several important organizations that defend civil liberties and the rights of African Americans. | Contribuì anche a fondare diverse organizzazioni importanti che difendono le libertà civili e i diritti degli afroamericani.

In 1937, at the age of seventy-seven, he went to Mexico to lead an independent commission that examined the accusations made in Moscow against Leon Trotsky, and it concluded that the charges were false. | Nel 1937, a settantasette anni, andò in Messico a guidare una commissione indipendente che esaminò le accuse lanciate a Mosca contro Lev Trotsky, e concluse che erano false.
He continued to write until his nineties, and he died in New York on June 1, 1952, at the age of ninety-two. | Continuò a scrivere fino a oltre novant'anni, e morì a New York il 1° giugno 1952, a novantadue anni.
`,
      glossary: `
found=fondare; lead=guidare; works=opere
the life of John Dewey=la vita di John Dewey; on October 20, 1859=il 20 ottobre 1859; a small town=una piccola città; the son of a grocer=figlio di un droghiere; taught at high schools=insegnò nelle scuole superiori; for a few years=per qualche anno; received his doctorate=prese il dottorato; Johns Hopkins University=Johns Hopkins University (università di Baltimora); on the model of=sul modello di; German research universities=università di ricerca tedesche
a former student=una sua ex studentessa; strong opinions=idee forti; social justice=giustizia sociale; had a great influence on=ebbe una grande influenza su; an experimental elementary school=una scuola elementare sperimentale; later known as=poi nota come; the Laboratory School=la Laboratory School (scuola laboratorio); to test his ideas=per mettere alla prova le sue idee; Jane Addams=Jane Addams (riformatrice sociale americana); Hull House=Hull House (centro di assistenza sociale a Chicago); poor immigrant families=famiglie povere di immigrati
Columbia University=Columbia University (università di New York); most of his major works=quasi tutte le sue opere principali; of his time=del suo tempo; a public intellectual=un intellettuale pubblico; everything from schools to politics=di tutto, dalla scuola alla politica; traveled widely=viaggiò molto; giving lectures=tenendo conferenze; the Soviet Union=l'Unione Sovietica; for more than two years=più di due anni; helped to found=contribuì a fondare; civil liberties=libertà civili; the rights of African Americans=i diritti degli afroamericani
at the age of seventy-seven=a settantasette anni; an independent commission=una commissione indipendente; the accusations made in Moscow=le accuse lanciate a Mosca; Leon Trotsky=Lev Trotsky (rivoluzionario russo); the charges were false=le accuse erano false; until his nineties=fino a oltre novant'anni; on June 1, 1952=il 1° giugno 1952; at the age of ninety-two=a novantadue anni
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: 'Ideas as Tools',
      titleIt: 'Le idee come strumenti',
      body: `
Dewey belonged to the tradition of American pragmatism, together with Charles Peirce and William James, but he preferred to call his own version instrumentalism. | Dewey apparteneva alla tradizione del pragmatismo americano, insieme a Charles Peirce e William James, ma preferiva chiamare la sua versione strumentalismo.
The name expresses his central idea: thoughts, concepts, and theories are instruments that human beings use to solve problems, just as a hammer is a tool for building a house. | Il nome esprime la sua idea centrale: pensieri, concetti e teorie sono strumenti che gli esseri umani usano per risolvere problemi, così come il martello è uno strumento per costruire una casa.
We do not think in order to copy reality, but in order to act more intelligently within it. | Non pensiamo per copiare la realtà, ma per agire in modo più intelligente al suo interno.

As a young man, Dewey had been influenced by the German philosopher Hegel, and later by the biology of Charles Darwin. | Da giovane Dewey era stato influenzato dal filosofo tedesco Hegel, e più tardi dalla biologia di Charles Darwin.
From Darwin he took the idea that human beings are living organisms that must constantly adapt to a changing environment. | Da Darwin prese l'idea che gli esseri umani siano organismi viventi che devono adattarsi di continuo a un ambiente che cambia.
Thinking begins, he said, when our usual habits stop working and we find ourselves in a problematic situation, uncertain about what to do. | Il pensiero comincia, diceva, quando le nostre abitudini smettono di funzionare e ci troviamo in una situazione problematica, incerti su che cosa fare.

He called the process of solving such problems inquiry, and he described its steps in his book How We Think, published in 1910. | Chiamava indagine il processo con cui si risolvono questi problemi, e ne descrisse le fasi nel libro Come pensiamo, pubblicato nel 1910.
First we feel a difficulty, then we define the problem clearly, suggest possible solutions, reason about their consequences, and finally test them in practice. | Prima sentiamo una difficoltà, poi definiamo chiaramente il problema, proponiamo possibili soluzioni, ragioniamo sulle loro conseguenze e infine le mettiamo alla prova nella pratica.
This is the method of science, but Dewey believed it should also be used in ethics, education, and politics. | È il metodo della scienza, ma Dewey pensava che si dovesse usare anche nell'etica, nell'educazione e nella politica.

Dewey also fought against the old divisions of Western philosophy, such as those between mind and body, theory and practice, or thought and action. | Dewey combatté anche le vecchie divisioni della filosofia occidentale, come quelle tra mente e corpo, teoria e pratica, pensiero e azione.
For him, these are not separate things but aspects of a single, continuous experience. | Per lui non sono cose separate ma aspetti di un'unica esperienza continua.
Even art, he argued in Art as Experience, published in 1934, is not something reserved for museums, but a more intense form of ordinary experience. | Perfino l'arte, sostenne in L'arte come esperienza, pubblicato nel 1934, non è qualcosa riservato ai musei, ma una forma più intensa dell'esperienza quotidiana.
In this sense, philosophy itself had to come down from the clouds and help people face the real problems of their lives. | In questo senso la filosofia stessa doveva scendere dalle nuvole e aiutare le persone ad affrontare i problemi reali della loro vita.
`,
      glossary: `
face=affrontare
ideas as tools=le idee come strumenti; belonged to the tradition=apparteneva alla tradizione; American pragmatism=pragmatismo americano; Charles Peirce=Charles Peirce (filosofo americano); William James=William James (filosofo americano); his own version=la sua versione; human beings=esseri umani; to solve problems=per risolvere problemi; just as=così come; a hammer=un martello; in order to copy reality=per copiare la realtà; more intelligently=in modo più intelligente; within it=al suo interno
as a young man=da giovane; had been influenced by=era stato influenzato da; the German philosopher Hegel=il filosofo tedesco Hegel; the biology of Charles Darwin=la biologia di Charles Darwin; living organisms=organismi viventi; adapt to a changing environment=adattarsi a un ambiente che cambia; our usual habits=le nostre abitudini; stop working=smettono di funzionare; a problematic situation=una situazione problematica; what to do=che cosa fare
the process of solving=il processo con cui si risolvono; such problems=questi problemi; How We Think=Come pensiamo (1910); feel a difficulty=sentiamo una difficoltà; define the problem clearly=definiamo chiaramente il problema; possible solutions=possibili soluzioni; reason about=ragioniamo su; test them in practice=le mettiamo alla prova nella pratica; the method of science=il metodo della scienza
fought against=combatté; the old divisions=le vecchie divisioni; Western philosophy=filosofia occidentale; mind and body=mente e corpo; theory and practice=teoria e pratica; thought and action=pensiero e azione; a single, continuous experience=un'unica esperienza continua; Art as Experience=L'arte come esperienza (1934); reserved for museums=riservato ai musei; a more intense form=una forma più intensa; ordinary experience=esperienza quotidiana; in this sense=in questo senso; philosophy itself=la filosofia stessa; come down from the clouds=scendere dalle nuvole; face the real problems=affrontare i problemi reali
`,
    },
    {
      slug: 'school-and-society',
      level: 'B2',
      work: true,
      title: 'The School and Society',
      titleIt: 'Scuola e società',
      body: `
The School and Society, published in 1899, is a short book based on three lectures that Dewey gave to parents and supporters of his experimental school in Chicago. | Scuola e società, pubblicato nel 1899, è un libro breve basato su tre conferenze che Dewey tenne ai genitori e ai sostenitori della sua scuola sperimentale di Chicago.
It quickly became one of the most widely read books on education in the world and was translated into many languages. | Diventò in fretta uno dei libri sull'educazione più letti al mondo e fu tradotto in molte lingue.

Dewey begins by describing how industry had changed American life. | Dewey comincia descrivendo come l'industria avesse cambiato la vita americana.
In the past, children grew up on farms or in small workshops, where they saw how food, clothes, and tools were produced, and they learned responsibility by taking part in the work of the household. | In passato i bambini crescevano nelle fattorie o in piccole botteghe, dove vedevano come si producevano il cibo, i vestiti e gli attrezzi, e imparavano la responsabilità partecipando al lavoro della casa.
In the modern city, this kind of experience had almost disappeared, but schools had not changed. | Nella città moderna questo tipo di esperienza era quasi scomparso, ma la scuola non era cambiata.

Traditional schools, he complained, were designed for listening. | Le scuole tradizionali, lamentava, erano fatte per ascoltare.
He tells the story of looking for desks for his school: one shopkeeper finally told him that he wanted something at which children could work, while all his desks were made for children to sit and listen. | Racconta di quando cercava dei banchi per la sua scuola: un negoziante alla fine gli disse che lui voleva qualcosa su cui i bambini potessero lavorare, mentre tutti i suoi banchi erano fatti perché i bambini stessero seduti ad ascoltare.
The child was treated as a passive container to be filled with facts, and the center of gravity was outside the child, in the teacher and the textbook. | Il bambino era trattato come un contenitore passivo da riempire di nozioni, e il centro di gravità era fuori dal bambino, nell'insegnante e nel libro di testo.

Dewey proposed a change as radical as the one made by Copernicus in astronomy: the child should become the sun around which education turns. | Dewey propose un cambiamento radicale come quello di Copernico in astronomia: il bambino doveva diventare il sole intorno a cui ruota l'educazione.
In his school, children cooked, sewed, built things in wood, and grew plants, and through these activities they learned reading, mathematics, science, and history. | Nella sua scuola i bambini cucinavano, cucivano, costruivano oggetti di legno e coltivavano piante, e attraverso queste attività imparavano la lettura, la matematica, le scienze e la storia.
Working with raw wool and cotton, for example, children discovered why cotton clothes became common only after the invention of machines, and this led them to geography, history, and technology. | Lavorando la lana e il cotone grezzi, per esempio, i bambini scoprivano perché i vestiti di cotone si diffusero solo dopo l'invenzione delle macchine, e questo li portava alla geografia, alla storia e alla tecnologia.
The school was meant to be a small community, in which children learned to cooperate rather than to compete. | La scuola doveva essere una piccola comunità, in cui i bambini imparavano a collaborare invece di competere.

Dewey's ideas are often summed up with the phrase "learning by doing," although he did not invent it. | Le idee di Dewey sono spesso riassunte con l'espressione «imparare facendo», anche se non l'ha inventata lui.
Later he criticized some progressive schools that misunderstood him, arguing that freedom without guidance is as bad as discipline without meaning. | In seguito criticò alcune scuole progressiste che lo avevano frainteso, sostenendo che la libertà senza guida è dannosa quanto la disciplina senza significato.
`,
      glossary: `
The School and Society=Scuola e società (1899); based on three lectures=basato su tre conferenze; parents and supporters=genitori e sostenitori; his experimental school=la sua scuola sperimentale; the most widely read books on education=i libri sull'educazione più letti; was translated into many languages=fu tradotto in molte lingue
begins by describing=comincia descrivendo; had changed American life=avesse cambiato la vita americana; in the past=in passato; grew up on farms=crescevano nelle fattorie; small workshops=piccole botteghe; food, clothes, and tools=il cibo, i vestiti e gli attrezzi; learned responsibility=imparavano la responsabilità; by taking part in=partecipando a; the work of the household=il lavoro della casa; the modern city=la città moderna; this kind of experience=questo tipo di esperienza; had almost disappeared=era quasi scomparso
traditional schools=le scuole tradizionali; were designed for listening=erano fatte per ascoltare; looking for desks=cercava dei banchi; one shopkeeper=un negoziante; something at which children could work=qualcosa su cui i bambini potessero lavorare; to sit and listen=stare seduti ad ascoltare; was treated as=era trattato come; a passive container=un contenitore passivo; to be filled with facts=da riempire di nozioni; the center of gravity=il centro di gravità; the textbook=il libro di testo
as radical as=radicale come; the one made by Copernicus=quello di Copernico; in astronomy=in astronomia; the sun around which education turns=il sole intorno a cui ruota l'educazione; built things in wood=costruivano oggetti di legno; grew plants=coltivavano piante; through these activities=attraverso queste attività; working with raw wool and cotton=lavorando la lana e il cotone grezzi; for example=per esempio; cotton clothes=i vestiti di cotone; became common=si diffusero; the invention of machines=l'invenzione delle macchine; was meant to be=doveva essere; a small community=una piccola comunità; rather than to compete=invece di competere
are often summed up=sono spesso riassunte; learning by doing=imparare facendo; he did not invent it=non l'ha inventata lui; progressive schools=scuole progressiste; that misunderstood him=che lo avevano frainteso; freedom without guidance=la libertà senza guida; as bad as=dannosa quanto; discipline without meaning=la disciplina senza significato
`,
    },
    {
      slug: 'democracy-and-education',
      level: 'B2',
      work: true,
      title: 'Democracy and Education',
      titleIt: 'Democrazia e educazione',
      body: `
Democracy and Education, published in 1916, is Dewey's most complete book on education, and he himself said that for many years it was the work in which his philosophy was most fully expressed. | Democrazia e educazione, pubblicato nel 1916, è il libro più completo di Dewey sull'educazione, e lui stesso disse che per molti anni fu l'opera in cui la sua filosofia era espressa nel modo più completo.
Its starting point is that education is a necessity of life. | Il suo punto di partenza è che l'educazione è una necessità della vita.
Every society is made of individuals who are born and die, so it must constantly pass on its knowledge, habits, and values to the young, or it will disappear. | Ogni società è fatta di individui che nascono e muoiono, quindi deve trasmettere di continuo le sue conoscenze, abitudini e valori ai giovani, altrimenti scompare.

Dewey rejects the idea that education is simply a preparation for adult life. | Dewey respinge l'idea che l'educazione sia semplicemente una preparazione alla vita adulta.
Children live in the present, and if school only tells them that they will need something in the distant future, they lose interest. | I bambini vivono nel presente, e se la scuola si limita a dire loro che qualcosa servirà in un futuro lontano, perdono interesse.
For Dewey, education is growth, and growth has no end beyond itself: the aim of education is to make people capable of further education throughout their lives. | Per Dewey l'educazione è crescita, e la crescita non ha uno scopo al di fuori di sé: il fine dell'educazione è rendere le persone capaci di continuare a educarsi per tutta la vita.
He defines education as the continuous reconstruction of experience, which adds to its meaning and increases our ability to direct what happens next. | Definisce l'educazione come la ricostruzione continua dell'esperienza, che ne accresce il significato e aumenta la nostra capacità di orientare ciò che accade dopo.

The second key idea is the link between education and democracy. | La seconda idea chiave è il legame tra educazione e democrazia.
For Dewey, democracy is more than a form of government or a system of elections. | Per Dewey la democrazia è più di una forma di governo o di un sistema di elezioni.
It is primarily a mode of associated living, a way of life in which people share many interests and interact freely with other groups. | È innanzitutto un modo di vivere associato, uno stile di vita in cui le persone condividono molti interessi e interagiscono liberamente con altri gruppi.
A society in which a small class gives orders and a large class only obeys cannot be truly democratic, because its members do not learn from each other. | Una società in cui una piccola classe dà ordini e una grande classe si limita a obbedire non può essere davvero democratica, perché i suoi membri non imparano gli uni dagli altri.

For this reason, schools have a political role. | Per questo la scuola ha un ruolo politico.
They should not separate future workers from future managers, but give all children the same chance to develop their intelligence and to understand the society they live in. | Non dovrebbe separare i futuri operai dai futuri dirigenti, ma dare a tutti i bambini la stessa possibilità di sviluppare la propria intelligenza e di capire la società in cui vivono.
Dewey also criticized the old separation between practical and intellectual studies, which reflected the division between workers and a leisure class. | Dewey criticò anche la vecchia separazione tra studi pratici e studi intellettuali, che rifletteva la divisione tra lavoratori e una classe agiata.
A democratic school, he believed, would produce citizens able to think critically, cooperate, and solve problems together. | Una scuola democratica, pensava, avrebbe formato cittadini capaci di pensare in modo critico, collaborare e risolvere i problemi insieme.
`,
      glossary: `
chance=possibilità
Democracy and Education=Democrazia e educazione (1916); Dewey's most complete book=il libro più completo di Dewey; he himself said=lui stesso disse; for many years=per molti anni; most fully expressed=espressa nel modo più completo; starting point=punto di partenza; a necessity of life=una necessità della vita; is made of individuals=è fatta di individui; are born and die=nascono e muoiono; pass on its knowledge=trasmettere le sue conoscenze; or it will disappear=altrimenti scompare
rejects the idea=respinge l'idea; a preparation for adult life=una preparazione alla vita adulta; live in the present=vivono nel presente; in the distant future=in un futuro lontano; lose interest=perdono interesse; education is growth=l'educazione è crescita; no end beyond itself=nessuno scopo al di fuori di sé; the aim of education=il fine dell'educazione; capable of further education=capaci di continuare a educarsi; throughout their lives=per tutta la vita; the continuous reconstruction of experience=la ricostruzione continua dell'esperienza; adds to its meaning=ne accresce il significato; direct what happens next=orientare ciò che accade dopo
the second key idea=la seconda idea chiave; the link between=il legame tra; more than a form of government=più di una forma di governo; a system of elections=un sistema di elezioni; primarily=innanzitutto; a mode of associated living=un modo di vivere associato; a way of life=uno stile di vita; share many interests=condividono molti interessi; interact freely=interagiscono liberamente; other groups=altri gruppi; gives orders=dà ordini; only obeys=si limita a obbedire; truly democratic=davvero democratica; learn from each other=imparano gli uni dagli altri
for this reason=per questo; a political role=un ruolo politico; future workers=futuri operai; future managers=futuri dirigenti; the same chance=la stessa possibilità; develop their intelligence=sviluppare la propria intelligenza; the society they live in=la società in cui vivono; the old separation=la vecchia separazione; practical and intellectual studies=studi pratici e studi intellettuali; a leisure class=una classe agiata; think critically=pensare in modo critico; solve problems together=risolvere i problemi insieme
`,
    },
    {
      slug: 'public',
      level: 'B2',
      work: true,
      title: 'The Public and Its Problems',
      titleIt: 'Il pubblico e i suoi problemi',
      body: `
The Public and Its Problems, published in 1927, is Dewey's most important book on political philosophy. | Il pubblico e i suoi problemi, pubblicato nel 1927 e tradotto in italiano come Comunità e potere, è il libro più importante di Dewey di filosofia politica.
It was a reply to the journalist Walter Lippmann, who had argued in two influential books that ordinary citizens no longer have the time or knowledge to understand modern politics. | Era una risposta al giornalista Walter Lippmann, che in due libri influenti aveva sostenuto che i cittadini comuni non hanno più il tempo né le conoscenze per capire la politica moderna.
According to Lippmann, decisions should be left to experts, while the people should simply choose between competing leaders at elections. | Secondo Lippmann le decisioni andrebbero lasciate agli esperti, mentre il popolo dovrebbe limitarsi a scegliere tra leader in competizione alle elezioni.

Dewey agreed with much of Lippmann's diagnosis, but not with his solution. | Dewey condivideva gran parte della diagnosi di Lippmann, ma non la sua soluzione.
He began by asking what a public is. | Cominciò chiedendosi che cosa sia un pubblico.
When two people make an agreement that affects only themselves, the matter is private. | Quando due persone fanno un accordo che riguarda solo loro, la questione è privata.
But when their actions have consequences for many other people who did not take part in the decision, a public is born: all those who are affected have a common interest in controlling those consequences. | Ma quando le loro azioni hanno conseguenze per molte altre persone che non hanno partecipato alla decisione, nasce un pubblico: tutti quelli che ne subiscono gli effetti hanno un interesse comune a controllare quelle conseguenze.
The state, in this view, is the organization of the public through officials whose job is to protect these shared interests. | Lo Stato, in questa prospettiva, è l'organizzazione del pubblico attraverso funzionari il cui compito è proteggere questi interessi comuni.

The problem of modern society, Dewey argued, is that technology, industry, and global trade have created consequences so vast and complex that the public cannot recognize itself. | Il problema della società moderna, sosteneva Dewey, è che la tecnologia, l'industria e il commercio globale hanno creato conseguenze così vaste e complesse che il pubblico non riesce a riconoscersi.
People feel that their lives are shaped by distant forces they do not understand, and they withdraw from politics. | Le persone sentono che la loro vita è decisa da forze lontane che non capiscono, e si ritirano dalla politica.
Dewey called this situation the eclipse of the public. | Dewey chiamò questa situazione l'eclissi del pubblico.

His answer was not less democracy, but better communication. | La sua risposta non era meno democrazia, ma una comunicazione migliore.
Experts are necessary, he admitted, but a class of experts cut off from the people inevitably ends up serving its own interests, because the person who wears the shoe knows best where it pinches. | Gli esperti sono necessari, ammetteva, ma una classe di esperti separata dal popolo finisce inevitabilmente per servire i propri interessi, perché chi porta la scarpa sa meglio di tutti dove fa male.
The real task is to improve the methods of debate, discussion, and persuasion, through education, free inquiry, and a press that informs rather than manipulates. | Il vero compito è migliorare i metodi del dibattito, della discussione e della persuasione, attraverso l'educazione, la libera ricerca e una stampa che informi invece di manipolare.
Above all, democracy must begin at home, in local communities where people can meet face to face. | Soprattutto, la democrazia deve cominciare dal basso, nelle comunità locali dove le persone possono incontrarsi faccia a faccia.
This debate between Dewey and Lippmann is still alive today, in discussions about experts, social media, and the future of democracy. | Questo dibattito tra Dewey e Lippmann è ancora vivo oggi, nelle discussioni sugli esperti, sui social media e sul futuro della democrazia.
`,
      glossary: `
The Public and Its Problems=Il pubblico e i suoi problemi (1927), in italiano Comunità e potere; Dewey's most important book=il libro più importante di Dewey; political philosophy=filosofia politica; the journalist Walter Lippmann=il giornalista Walter Lippmann; two influential books=due libri influenti; ordinary citizens=cittadini comuni; no longer have the time=non hanno più il tempo; modern politics=la politica moderna; should be left to experts=andrebbero lasciate agli esperti; choose between competing leaders=scegliere tra leader in competizione; at elections=alle elezioni
agreed with much of=condivideva gran parte di; Lippmann's diagnosis=la diagnosi di Lippmann; began by asking=cominciò chiedendosi; what a public is=che cosa sia un pubblico; make an agreement=fanno un accordo; affects only themselves=riguarda solo loro; the matter is private=la questione è privata; did not take part in the decision=non hanno partecipato alla decisione; a public is born=nasce un pubblico; all those who are affected=tutti quelli che ne subiscono gli effetti; a common interest=un interesse comune; in this view=in questa prospettiva; whose job is=il cui compito è; shared interests=interessi comuni
global trade=commercio globale; so vast and complex=così vaste e complesse; cannot recognize itself=non riesce a riconoscersi; distant forces=forze lontane; withdraw from politics=si ritirano dalla politica; the eclipse of the public=l'eclissi del pubblico
not less democracy=non meno democrazia; better communication=una comunicazione migliore; cut off from the people=separata dal popolo; inevitably ends up serving=finisce inevitabilmente per servire; its own interests=i propri interessi; the person who wears the shoe=chi porta la scarpa; knows best where it pinches=sa meglio di tutti dove fa male; the real task=il vero compito; the methods of debate=i metodi del dibattito; free inquiry=la libera ricerca; informs rather than manipulates=informi invece di manipolare; above all=soprattutto; begin at home=cominciare dal basso (letteralmente: a casa); local communities=comunità locali; meet face to face=incontrarsi faccia a faccia; is still alive today=è ancora vivo oggi; social media=social media
`,
    },
  ]),
};
