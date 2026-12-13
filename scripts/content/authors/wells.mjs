// H. G. Wells: vita, idee e spiegazione dei romanzi principali, tutti testi scritti da noi (livello B2).
// Wells è morto nel 1946: in Italia le sue opere sono di pubblico dominio dal 2017, ma per i nuovi autori
// niente estratti.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
H=H (iniziale di Herbert); G=G (iniziale di George); Wells=Wells (cognome); Wells's=di Wells; Herbert=Herbert (nome); George=George (secondo nome)
Bernard=Bernard (secondo nome); Darwin=Darwin; draper's=di tessuti (negozio); Edward=Edward (nome); Eloi=Eloi (popolo immaginario); Fabian=fabiana (Fabian Society); Franklin=Franklin (nome); Henry=Henry (nome); Hiroshima=Hiroshima; Huxley=Huxley (biologo inglese); Huxley's=di Huxley; Lenin=Lenin; Mars=Marte; Mary=Mary (nome); Moreau=Moreau (cognome); Morlocks=Morlock (popolo immaginario); Orson=Orson (nome); Outline=profilo, sintesi; Pacific=Pacifico; Polly=Polly (cognome); Prendick=Prendick (cognome); Rebecca=Rebecca (nome); Roosevelt=Roosevelt (presidente americano); seventy-nine=settantanove; Shaw=Shaw (drammaturgo irlandese); Shelley=Shelley (cognome); Stalin=Stalin; Tasmania=Tasmania; Thomas=Thomas (nome); Weena=Weena (nome); Welles=Welles (cognome)
`;

export default {
  author: {
    slug: 'wells',
    name: 'H. G. Wells',
    born: 1866,
    died: 1946,
    country: 'Inghilterra',
    summary: 'Padre della fantascienza moderna: con La macchina del tempo e La guerra dei mondi usò il futuro per parlare dei problemi del presente.',
    voice: 'en-GB-Wavenet-B',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of H. G. Wells',
      titleIt: 'La vita di H. G. Wells',
      body: `
Herbert George Wells was born on September 21, 1866, in Bromley, near London, into a family that was always short of money. | Herbert George Wells nacque il 21 settembre 1866 a Bromley, vicino a Londra, in una famiglia sempre a corto di soldi.
His father ran a small shop that sold china and played cricket professionally, while his mother had worked as a lady's maid. | Il padre gestiva un piccolo negozio di porcellane e giocava a cricket come professionista, mentre la madre aveva lavorato come cameriera personale di una signora.
When he was seven he broke his leg, and during the long weeks in bed he discovered the pleasure of reading, which changed his life. | A sette anni si ruppe una gamba, e durante le lunghe settimane a letto scoprì il piacere della lettura, che gli cambiò la vita.

At fourteen he was sent to work as an apprentice in a draper's shop, where he worked thirteen hours a day and was deeply unhappy. | A quattordici anni fu mandato a lavorare come apprendista in un negozio di tessuti, dove lavorava tredici ore al giorno ed era profondamente infelice.
He escaped by winning a scholarship to study science in London, where one of his teachers was the famous biologist Thomas Henry Huxley, a friend and defender of Darwin. | Ne uscì vincendo una borsa di studio per studiare scienze a Londra, dove uno dei suoi insegnanti fu il famoso biologo Thomas Henry Huxley, amico e difensore di Darwin.
Huxley's lessons on evolution gave Wells the scientific imagination that shaped all his later work. | Le lezioni di Huxley sull'evoluzione diedero a Wells l'immaginazione scientifica che segnò tutta la sua opera successiva.

After working as a science teacher and journalist, he published The Time Machine in 1895, and it made him famous almost at once. | Dopo aver lavorato come insegnante di scienze e giornalista, pubblicò La macchina del tempo nel 1895, che lo rese famoso quasi subito.
In the next few years he wrote, at an incredible speed, The Island of Doctor Moreau, The Invisible Man, The War of the Worlds, and The First Men in the Moon. | Negli anni seguenti scrisse, a una velocità incredibile, L'isola del dottor Moreau, L'uomo invisibile, La guerra dei mondi e I primi uomini sulla luna.
Later he also wrote realistic and comic novels about ordinary lower-middle-class people, such as Kipps and The History of Mr Polly, which drew on his own youth. | Più tardi scrisse anche romanzi realistici e comici sulla piccola borghesia, come Kipps e La storia del signor Polly, ispirati alla sua giovinezza.

Wells married twice and had many love affairs, including one with the young writer Rebecca West, with whom he had a son. | Wells si sposò due volte ed ebbe molte relazioni amorose, tra cui una con la giovane scrittrice Rebecca West, da cui ebbe un figlio.
He became one of the most famous public intellectuals in the world, writing more than a hundred books and meeting leaders such as Lenin, Stalin, and Franklin Roosevelt. | Diventò uno degli intellettuali pubblici più famosi del mondo, scrivendo più di cento libri e incontrando leader come Lenin, Stalin e Franklin Roosevelt.
He lived through the bombing of London in the Second World War, refusing to leave his house, and he died there on August 13, 1946, at the age of seventy-nine. | Visse a Londra i bombardamenti della Seconda guerra mondiale, rifiutandosi di lasciare la sua casa, e lì morì il 13 agosto 1946, a settantanove anni.
`,
      glossary: `
drew=attinse (drew on: si ispirò a)
the life of H. G. Wells=la vita di H. G. Wells; on September 21, 1866=il 21 settembre 1866; Bromley=Bromley (cittadina vicino a Londra); always short of money=sempre a corto di soldi; ran a small shop=gestiva un piccolo negozio; sold china=vendeva porcellane; played cricket professionally=giocava a cricket come professionista; a lady's maid=una cameriera personale di una signora; broke his leg=si ruppe una gamba; the long weeks in bed=le lunghe settimane a letto; the pleasure of reading=il piacere della lettura; changed his life=gli cambiò la vita
at fourteen=a quattordici anni; as an apprentice=come apprendista; a draper's shop=un negozio di tessuti; thirteen hours a day=tredici ore al giorno; deeply unhappy=profondamente infelice; winning a scholarship=vincendo una borsa di studio; to study science=per studiare scienze; the famous biologist=il famoso biologo; Thomas Henry Huxley=Thomas Henry Huxley (biologo inglese); a friend and defender of Darwin=amico e difensore di Darwin; Huxley's lessons on evolution=le lezioni di Huxley sull'evoluzione; the scientific imagination=l'immaginazione scientifica; his later work=la sua opera successiva
a science teacher=un insegnante di scienze; The Time Machine=La macchina del tempo (1895); almost at once=quasi subito; in the next few years=negli anni seguenti; at an incredible speed=a una velocità incredibile; The Island of Doctor Moreau=L'isola del dottor Moreau (1896); The Invisible Man=L'uomo invisibile (1897); The War of the Worlds=La guerra dei mondi (1898); The First Men in the Moon=I primi uomini sulla luna (1901); realistic and comic novels=romanzi realistici e comici; lower-middle-class people=la piccola borghesia; Kipps=Kipps (romanzo, 1905); The History of Mr Polly=La storia del signor Polly (1910); drew on his own youth=ispirati alla sua giovinezza
married twice=si sposò due volte; many love affairs=molte relazioni amorose; Rebecca West=Rebecca West (scrittrice inglese); with whom he had a son=da cui ebbe un figlio; public intellectuals=intellettuali pubblici; more than a hundred books=più di cento libri; Franklin Roosevelt=Franklin Roosevelt (presidente americano); lived through the bombing of London=visse i bombardamenti di Londra; the Second World War=la Seconda guerra mondiale; refusing to leave his house=rifiutandosi di lasciare la sua casa; on August 13, 1946=il 13 agosto 1946; at the age of seventy-nine=a settantanove anni
`,
    },
    {
      slug: 'time-machine',
      level: 'B2',
      work: true,
      title: 'The Time Machine',
      titleIt: 'La macchina del tempo',
      body: `
The Time Machine, published in 1895, was Wells's first novel and one of the first stories in which a character travels through time using a machine. | La macchina del tempo, pubblicato nel 1895, fu il primo romanzo di Wells e una delle prime storie in cui un personaggio viaggia nel tempo con una macchina.
The expression "time machine," which he made popular, is now part of everyday language. | L'espressione «macchina del tempo», che lui rese popolare, oggi fa parte del linguaggio quotidiano.

The story begins at a dinner party in the house of a scientist known only as the Time Traveller. | La storia comincia durante una cena a casa di uno scienziato conosciuto solo come il Viaggiatore del Tempo.
He explains to his guests that time is simply a fourth dimension, like length, width, and height, and that it should be possible to move through it. | Spiega ai suoi ospiti che il tempo è semplicemente una quarta dimensione, come la lunghezza, la larghezza e l'altezza, e che dovrebbe essere possibile muoversi al suo interno.
A week later he arrives late to another dinner, dirty and exhausted, and tells the guests what has happened to him. | Una settimana dopo arriva in ritardo a un'altra cena, sporco e stremato, e racconta agli ospiti che cosa gli è successo.

He has traveled to the year 802,701, where he has found a world that at first looks like a paradise. | È arrivato nell'anno 802'701, dove ha trovato un mondo che all'inizio sembra un paradiso.
The people he meets, called the Eloi, are small, beautiful, and gentle, and they spend their days playing and eating fruit, but they are also lazy, weak, and as simple as children. | Le persone che incontra, chiamate Eloi, sono piccole, belle e miti, e passano le giornate a giocare e a mangiare frutta, ma sono anche pigre, deboli e ingenue come bambini.
Soon he discovers that his machine has disappeared, and that another species lives underground: the Morlocks, pale, ape-like creatures who are afraid of light. | Presto scopre che la sua macchina è sparita, e che un'altra specie vive sottoterra: i Morlock, creature pallide simili a scimmie che hanno paura della luce.
The Morlocks still operate the machines that keep the world running, and at night they come up to the surface to hunt and eat the Eloi. | I Morlock fanno ancora funzionare le macchine che mandano avanti il mondo, e di notte salgono in superficie a cacciare e mangiare gli Eloi.

The Time Traveller makes friends with an Eloi woman named Weena, who dies during a battle with the Morlocks in a forest. | Il Viaggiatore del Tempo fa amicizia con una donna Eloi di nome Weena, che muore durante uno scontro con i Morlock in una foresta.
He recovers his machine and travels millions of years further, to a dying Earth under a huge red sun, where only giant crabs and strange creatures move on a silent beach. | Recupera la macchina e viaggia milioni di anni più avanti, verso una Terra morente sotto un enorme sole rosso, dove sulla spiaggia silenziosa si muovono solo granchi giganti e creature strane.
Back in his own time, he finishes his story, and a few days later he leaves again with a camera, but he never returns. | Tornato nel suo tempo finisce il racconto, e pochi giorni dopo riparte con una macchina fotografica, ma non torna più.

The novel is not only an adventure but a warning about the society of Wells's time. | Il romanzo non è solo un'avventura ma un avvertimento sulla società dei tempi di Wells.
The Eloi are the descendants of the idle rich, who no longer need to work, and the Morlocks are the descendants of the workers, forced to live underground in factories. | Gli Eloi discendono dai ricchi oziosi, che non hanno più bisogno di lavorare, e i Morlock discendono dagli operai, costretti a vivere sottoterra nelle fabbriche.
Over hundreds of thousands of years, the division between social classes has turned into a division between two species. | Nel corso di centinaia di migliaia di anni, la divisione tra le classi sociali si è trasformata in una divisione tra due specie.
Wells, who had studied evolution, wanted to show that progress is not guaranteed, and that comfort without effort can make human beings degenerate. | Wells, che aveva studiato l'evoluzione, voleva mostrare che il progresso non è garantito, e che il benessere senza fatica può far degenerare gli esseri umani.
`,
      glossary: `
late=tardi, in ritardo
The Time Machine=La macchina del tempo (1895); Wells's first novel=il primo romanzo di Wells; travels through time=viaggia nel tempo; using a machine=con una macchina; time machine=macchina del tempo; made popular=rese popolare; part of everyday language=parte del linguaggio quotidiano
a dinner party=una cena con ospiti; known only as=conosciuto solo come; the Time Traveller=il Viaggiatore del Tempo (grafia britannica); his guests=i suoi ospiti; a fourth dimension=una quarta dimensione; length, width, and height=la lunghezza, la larghezza e l'altezza; move through it=muoversi al suo interno; a week later=una settimana dopo; arrives late=arriva in ritardo; dirty and exhausted=sporco e stremato; what has happened to him=che cosa gli è successo
802,701=802'701; at first=all'inizio; looks like a paradise=sembra un paradiso; the Eloi=gli Eloi (gli abitanti della superficie); small, beautiful, and gentle=piccole, belle e miti; spend their days=passano le giornate; eating fruit=mangiare frutta; lazy, weak=pigre, deboli; as simple as children=ingenue come bambini; another species=un'altra specie; lives underground=vive sottoterra; the Morlocks=i Morlock (gli abitanti del sottosuolo); ape-like creatures=creature simili a scimmie; afraid of light=hanno paura della luce; keep the world running=mandano avanti il mondo; come up to the surface=salgono in superficie; to hunt and eat=a cacciare e mangiare
makes friends with=fa amicizia con; an Eloi woman named Weena=una donna Eloi di nome Weena; during a battle=durante uno scontro; recovers his machine=recupera la macchina; millions of years further=milioni di anni più avanti; a dying Earth=una Terra morente; a huge red sun=un enorme sole rosso; giant crabs=granchi giganti; a silent beach=una spiaggia silenziosa; back in his own time=tornato nel suo tempo; a few days later=pochi giorni dopo; leaves again=riparte; with a camera=con una macchina fotografica; never returns=non torna più
not only an adventure=non solo un'avventura; the society of Wells's time=la società dei tempi di Wells; the descendants of=discendono da; the idle rich=i ricchi oziosi; no longer need to work=non hanno più bisogno di lavorare; forced to live underground=costretti a vivere sottoterra; over hundreds of thousands of years=nel corso di centinaia di migliaia di anni; social classes=classi sociali; has turned into=si è trasformata in; is not guaranteed=non è garantito; comfort without effort=il benessere senza fatica; make human beings degenerate=far degenerare gli esseri umani
`,
    },
    {
      slug: 'war-of-the-worlds',
      level: 'B2',
      work: true,
      title: 'The War of the Worlds',
      titleIt: 'La guerra dei mondi',
      body: `
The War of the Worlds, published in 1898, is the most famous alien invasion story ever written, and it created many of the images that science fiction still uses. | La guerra dei mondi, pubblicato nel 1898, è la storia di invasione aliena più famosa mai scritta, e ha creato molte delle immagini che la fantascienza usa ancora.
It is told by an unnamed narrator, a writer who lives in Woking, a quiet town south-west of London. | È raccontato da un narratore senza nome, uno scrittore che vive a Woking, una tranquilla cittadina a sud-ovest di Londra.

One night a strange object falls from the sky onto a common near his home. | Una notte uno strano oggetto cade dal cielo su un prato pubblico vicino a casa sua.
Curious crowds gather around it, and when it slowly opens, they see that it is a metal cylinder sent from Mars. | Una folla curiosa si raduna intorno, e quando si apre lentamente si vede che è un cilindro di metallo mandato da Marte.
The Martians who come out are large, grey, and tentacled, and when a small group of people approaches them with a white flag, they burn them instantly with an invisible heat-ray. | I marziani che ne escono sono grandi, grigi e con tentacoli, e quando un piccolo gruppo di persone si avvicina con una bandiera bianca, li bruciano all'istante con un raggio di calore invisibile.
More cylinders land, and soon the Martians move across the countryside in enormous three-legged fighting machines, as tall as buildings. | Atterrano altri cilindri, e presto i marziani attraversano la campagna su enormi macchine da guerra a tre gambe, alte come palazzi.
They destroy towns, defeat the British army, and poison the air with a deadly black smoke. | Distruggono le città, sconfiggono l'esercito britannico e avvelenano l'aria con un fumo nero mortale.

The narrator tries to reach his wife while millions of people flee London in panic. | Il narratore cerca di raggiungere la moglie mentre milioni di persone fuggono da Londra in preda al panico.
He hides for days in a ruined house with a clergyman who is losing his mind, and he sees the Martians feeding on human blood. | Si nasconde per giorni in una casa in rovina con un ecclesiastico che sta perdendo la ragione, e vede i marziani nutrirsi di sangue umano.
When he finally comes out, he finds London empty and silent. | Quando finalmente esce, trova Londra vuota e silenziosa.
Then he discovers that the Martians are dead: they have been killed not by human weapons but by the bacteria of the Earth, against which they had no defenses. | Poi scopre che i marziani sono morti: non li hanno uccisi le armi umane ma i batteri della Terra, contro i quali non avevano difese.
In the end, he finds his wife alive. | Alla fine ritrova la moglie viva.

The novel is also a powerful criticism of colonialism. | Il romanzo è anche una potente critica del colonialismo.
At the time, the British Empire was the largest in the world, and Wells asked his readers to imagine how it felt to be invaded by a technologically superior people. | All'epoca l'Impero britannico era il più grande del mondo, e Wells chiedeva ai lettori di immaginare che cosa si provasse a essere invasi da un popolo tecnologicamente superiore.
He even reminds them that the British had almost completely destroyed the native people of Tasmania, and asks whether they have the right to complain if the Martians treat them in the same way. | Ricorda loro perfino che i britannici avevano quasi completamente sterminato il popolo nativo della Tasmania, e chiede se abbiano il diritto di lamentarsi se i marziani li trattano allo stesso modo.
In 1938 a radio version by Orson Welles, presented as a series of news reports, frightened some listeners in the United States, although the panic was later greatly exaggerated by newspapers. | Nel 1938 una versione radiofonica di Orson Welles, presentata come una serie di notiziari, spaventò alcuni ascoltatori negli Stati Uniti, anche se in seguito il panico fu molto esagerato dai giornali.
`,
      glossary: `
common=prato pubblico
The War of the Worlds=La guerra dei mondi (1898); alien invasion story=storia di invasione aliena; ever written=mai scritta; science fiction=fantascienza; an unnamed narrator=un narratore senza nome; Woking=Woking (cittadina del Surrey); south-west of London=a sud-ovest di Londra
one night=una notte; a strange object=uno strano oggetto; falls from the sky=cade dal cielo; onto a common=su un prato pubblico; curious crowds gather=una folla curiosa si raduna; a metal cylinder=un cilindro di metallo; sent from Mars=mandato da Marte; large, grey, and tentacled=grandi, grigi e con tentacoli; a small group of people=un piccolo gruppo di persone; a white flag=una bandiera bianca; burn them instantly=li bruciano all'istante; heat-ray=raggio di calore; more cylinders land=atterrano altri cilindri; across the countryside=attraverso la campagna; three-legged fighting machines=macchine da guerra a tre gambe; as tall as buildings=alte come palazzi; defeat the British army=sconfiggono l'esercito britannico; poison the air=avvelenano l'aria; a deadly black smoke=un fumo nero mortale
tries to reach his wife=cerca di raggiungere la moglie; in panic=in preda al panico; for days=per giorni; a ruined house=una casa in rovina; losing his mind=perdendo la ragione; feeding on human blood=nutrirsi di sangue umano; comes out=esce; empty and silent=vuota e silenziosa; human weapons=armi umane; the bacteria of the Earth=i batteri della Terra; had no defenses=non avevano difese; in the end=alla fine; finds his wife alive=ritrova la moglie viva
a powerful criticism of colonialism=una potente critica del colonialismo; at the time=all'epoca; the British Empire=l'Impero britannico; the largest in the world=il più grande del mondo; how it felt=che cosa si provasse; to be invaded=essere invasi; technologically superior=tecnologicamente superiore; the native people of Tasmania=il popolo nativo della Tasmania; the right to complain=il diritto di lamentarsi; in the same way=allo stesso modo; a radio version=una versione radiofonica; Orson Welles=Orson Welles (regista e attore americano); a series of news reports=una serie di notiziari; some listeners=alcuni ascoltatori; greatly exaggerated=molto esagerato
`,
    },
    {
      slug: 'invisible-man',
      level: 'B2',
      work: true,
      title: 'The Island of Doctor Moreau and The Invisible Man',
      titleIt: "L'isola del dottor Moreau e L'uomo invisibile",
      body: `
In two short novels written in the 1890s, Wells explored a question that has become even more urgent today: what happens when science is separated from ethics? | In due brevi romanzi scritti negli anni Novanta dell'Ottocento, Wells esplorò una domanda diventata oggi ancora più urgente: che cosa succede quando la scienza si separa dall'etica?

In The Island of Doctor Moreau, published in 1896, a young Englishman named Edward Prendick survives a shipwreck and is left on a remote island in the Pacific. | In L'isola del dottor Moreau, pubblicato nel 1896, un giovane inglese di nome Edward Prendick sopravvive a un naufragio e viene lasciato su una remota isola del Pacifico.
There he finds Doctor Moreau, a famous scientist who was forced to leave London after a scandal about his cruel experiments on animals. | Lì trova il dottor Moreau, un famoso scienziato costretto a lasciare Londra dopo uno scandalo sui suoi esperimenti crudeli sugli animali.
On the island, Moreau uses painful surgery to transform animals into creatures that look almost human, that walk upright and can speak. | Sull'isola Moreau usa operazioni chirurgiche dolorose per trasformare gli animali in creature quasi umane, che camminano erette e sanno parlare.
These Beast Folk live in a village and obey a set of laws, which they repeat like a prayer: not to walk on all fours, not to eat meat, and not to hunt other creatures. | Questo Popolo delle Bestie vive in un villaggio e obbedisce a un insieme di leggi, che ripete come una preghiera: non camminare a quattro zampe, non mangiare carne e non cacciare altre creature.
But their animal nature slowly returns, and after Moreau is killed by one of his creations, the community falls into violence. | Ma la loro natura animale ritorna lentamente, e dopo che Moreau è ucciso da una delle sue creazioni, la comunità precipita nella violenza.
Prendick finally escapes, but back in London he cannot stop seeing the beast inside the people around him. | Prendick alla fine fugge, ma tornato a Londra non riesce a smettere di vedere la bestia dentro le persone che lo circondano.

The Invisible Man, published in 1897, begins in a village inn on a snowy winter day. | L'uomo invisibile, pubblicato nel 1897, comincia in una locanda di paese in una nevosa giornata d'inverno.
A mysterious stranger arrives, with his face completely wrapped in bandages, dark glasses, and gloves, and he locks himself in his room with bottles of chemicals. | Arriva uno sconosciuto misterioso, con il viso completamente avvolto da bende, occhiali scuri e guanti, e si chiude nella sua stanza con bottiglie di sostanze chimiche.
He is Griffin, a brilliant young scientist who has discovered how to make his body invisible but cannot find a way to become visible again. | È Griffin, un brillante giovane scienziato che ha scoperto come rendere invisibile il proprio corpo ma non riesce a trovare il modo di tornare visibile.
At first invisibility seems to promise unlimited power, but in reality it brings only problems: Griffin is cold and hungry, he cannot eat in public, and everyone fears him. | All'inizio l'invisibilità sembra promettere un potere illimitato, ma in realtà porta solo problemi: Griffin ha freddo e fame, non può mangiare in pubblico, e tutti lo temono.
Isolated and angry, he decides to start a reign of terror, but in the end he is chased by a crowd and beaten to death, and his body slowly becomes visible again on the ground. | Isolato e arrabbiato, decide di instaurare un regno del terrore, ma alla fine viene inseguito dalla folla e picchiato a morte, e il suo corpo ridiventa lentamente visibile a terra.

Both books show scientists who are intelligent but lack any sense of responsibility toward others. | Entrambi i libri mostrano scienziati intelligenti ma privi di qualsiasi senso di responsabilità verso gli altri.
Moreau treats living beings as material for his experiments, and Griffin uses his discovery only for himself. | Moreau tratta gli esseri viventi come materiale per i suoi esperimenti, e Griffin usa la sua scoperta solo per sé.
Like Mary Shelley before him, Wells suggested that knowledge without moral limits can turn its creator into a monster. | Come Mary Shelley prima di lui, Wells suggeriva che la conoscenza senza limiti morali può trasformare il suo creatore in un mostro.
`,
      glossary: `
set=insieme
The Island of Doctor Moreau=L'isola del dottor Moreau (1896); The Invisible Man=L'uomo invisibile (1897); in the 1890s=negli anni Novanta dell'Ottocento; explored a question=esplorò una domanda; even more urgent today=oggi ancora più urgente; is separated from ethics=si separa dall'etica
a young Englishman named Edward Prendick=un giovane inglese di nome Edward Prendick; survives a shipwreck=sopravvive a un naufragio; is left on a remote island=viene lasciato su una remota isola; in the Pacific=nel Pacifico; Doctor Moreau=il dottor Moreau; was forced to leave London=costretto a lasciare Londra; a scandal about=uno scandalo su; cruel experiments on animals=esperimenti crudeli sugli animali; painful surgery=operazioni chirurgiche dolorose; look almost human=sembrano quasi umane; walk upright=camminano erette; the Beast Folk=il Popolo delle Bestie; a set of laws=un insieme di leggi; like a prayer=come una preghiera; walk on all fours=camminare a quattro zampe; eat meat=mangiare carne; their animal nature=la loro natura animale; one of his creations=una delle sue creazioni; falls into violence=precipita nella violenza; back in London=tornato a Londra; the beast inside=la bestia dentro; the people around him=le persone che lo circondano
a village inn=una locanda di paese; a snowy winter day=una nevosa giornata d'inverno; a mysterious stranger=uno sconosciuto misterioso; completely wrapped in bandages=completamente avvolto da bende; dark glasses=occhiali scuri; gloves=guanti; locks himself in his room=si chiude nella sua stanza; bottles of chemicals=bottiglie di sostanze chimiche; Griffin=Griffin (lo scienziato invisibile); become visible again=tornare visibile; at first=all'inizio; unlimited power=un potere illimitato; in reality=in realtà; cold and hungry=ha freddo e fame; in public=in pubblico; isolated and angry=isolato e arrabbiato; a reign of terror=un regno del terrore; in the end=alla fine; is chased by a crowd=viene inseguito dalla folla; beaten to death=picchiato a morte; on the ground=a terra
both books=entrambi i libri; lack any sense of responsibility=privi di qualsiasi senso di responsabilità; toward others=verso gli altri; living beings=esseri viventi; material for his experiments=materiale per i suoi esperimenti; only for himself=solo per sé; Mary Shelley=Mary Shelley (scrittrice inglese); before him=prima di lui; without moral limits=senza limiti morali; turn its creator into a monster=trasformare il suo creatore in un mostro
`,
    },
    {
      slug: 'prophet',
      level: 'B2',
      title: 'Wells the Prophet',
      titleIt: 'Wells profeta',
      body: `
After 1900 Wells wrote fewer scientific romances and devoted more and more of his energy to ideas about the future of humanity. | Dopo il 1900 Wells scrisse meno romanzi scientifici e dedicò sempre più energie alle idee sul futuro dell'umanità.
He was a socialist, but not a Marxist: he believed that the world should be organized rationally by scientists, engineers, and educated experts rather than by kings, generals, or business interests. | Era socialista, ma non marxista: pensava che il mondo dovesse essere organizzato in modo razionale da scienziati, ingegneri ed esperti istruiti più che da re, generali o interessi economici.
For a few years he was a member of the Fabian Society, a group of British socialists, but he quarreled with its leaders, including the playwright George Bernard Shaw. | Per qualche anno fu membro della Fabian Society, un gruppo di socialisti britannici, ma litigò con i suoi capi, tra cui il drammaturgo George Bernard Shaw.

Some of his predictions were remarkably accurate. | Alcune sue previsioni furono sorprendentemente precise.
He imagined tanks in a story of 1903, more than ten years before they appeared in the First World War, and he described aerial bombing of cities. | Immaginò i carri armati in un racconto del 1903, più di dieci anni prima che comparissero nella Prima guerra mondiale, e descrisse i bombardamenti aerei sulle città.
In The World Set Free, published in 1914, he invented the term "atomic bombs" and imagined weapons that could destroy whole cities, three decades before Hiroshima. | In La liberazione del mondo, pubblicato nel 1914, inventò l'espressione «bombe atomiche» e immaginò armi capaci di distruggere intere città, tre decenni prima di Hiroshima.
He also described something like a global library in which all human knowledge would be available to everyone, an idea that some people see as an early vision of the internet. | Descrisse anche qualcosa di simile a una biblioteca mondiale in cui tutto il sapere umano sarebbe stato disponibile per tutti, un'idea che alcuni considerano una prima visione di internet.

After the horrors of the First World War, Wells became convinced that humanity faced a race between education and catastrophe. | Dopo gli orrori della Prima guerra mondiale Wells si convinse che l'umanità affrontava una gara tra l'educazione e la catastrofe.
To help education win, he wrote The Outline of History, a history of the whole world from the beginning of life on Earth, which sold millions of copies. | Per aiutare l'educazione a vincere scrisse The Outline of History (Profilo della storia), una storia del mondo intero dalla nascita della vita sulla Terra, che vendette milioni di copie.
He argued that nations should give up their sovereignty and form a single world government, which alone could prevent future wars. | Sosteneva che le nazioni dovessero rinunciare alla loro sovranità e formare un unico governo mondiale, l'unico in grado di impedire guerre future.
In 1940 he wrote a declaration of the rights of man, which influenced the Universal Declaration of Human Rights adopted by the United Nations in 1948. | Nel 1940 scrisse una dichiarazione dei diritti dell'uomo, che influenzò la Dichiarazione universale dei diritti umani adottata dalle Nazioni Unite nel 1948.

In his last years, after a second world war, Wells became deeply pessimistic about the human race. | Negli ultimi anni, dopo una seconda guerra mondiale, Wells diventò profondamente pessimista sul genere umano.
He once suggested, half joking, that his epitaph should be: "I told you so. You damned fools." | Una volta suggerì, mezzo scherzando, che il suo epitaffio dovesse essere: «Ve l'avevo detto. Maledetti sciocchi».
`,
      glossary: `
race=gara, corsa
Wells the prophet=Wells profeta; scientific romances=romanzi scientifici; devoted more and more of his energy=dedicò sempre più energie; the future of humanity=il futuro dell'umanità; not a Marxist=non marxista; organized rationally=organizzato in modo razionale; educated experts=esperti istruiti; kings, generals, or business interests=re, generali o interessi economici; for a few years=per qualche anno; the Fabian Society=la Fabian Society (associazione socialista britannica); quarreled with its leaders=litigò con i suoi capi; the playwright George Bernard Shaw=il drammaturgo George Bernard Shaw
some of his predictions=alcune sue previsioni; remarkably accurate=sorprendentemente precise; imagined tanks=immaginò i carri armati; more than ten years before=più di dieci anni prima; the First World War=la Prima guerra mondiale; aerial bombing=bombardamenti aerei; The World Set Free=La liberazione del mondo (1914); invented the term=inventò l'espressione; atomic bombs=bombe atomiche; destroy whole cities=distruggere intere città; three decades before Hiroshima=tre decenni prima di Hiroshima; something like=qualcosa di simile a; a global library=una biblioteca mondiale; all human knowledge=tutto il sapere umano; available to everyone=disponibile per tutti; an early vision of the internet=una prima visione di internet
the horrors of=gli orrori di; became convinced=si convinse; faced a race=affrontava una gara; between education and catastrophe=tra l'educazione e la catastrofe; to help education win=per aiutare l'educazione a vincere; The Outline of History=Profilo della storia (1920); the whole world=il mondo intero; the beginning of life on Earth=la nascita della vita sulla Terra; millions of copies=milioni di copie; give up their sovereignty=rinunciare alla loro sovranità; a single world government=un unico governo mondiale; prevent future wars=impedire guerre future; a declaration of the rights of man=una dichiarazione dei diritti dell'uomo; the Universal Declaration of Human Rights=la Dichiarazione universale dei diritti umani; the United Nations=le Nazioni Unite
in his last years=negli ultimi anni; a second world war=una seconda guerra mondiale; deeply pessimistic=profondamente pessimista; the human race=il genere umano; half joking=mezzo scherzando; his epitaph=il suo epitaffio; I told you so=ve l'avevo detto; you damned fools=maledetti sciocchi
`,
    },
  ]),
};
