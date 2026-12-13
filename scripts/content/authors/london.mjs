// Jack London: vita e spiegazione delle opere principali, tutti testi scritti da noi (livello B2).
// Lo slug è «jacklondon» per non confonderlo con la città nei nomi dei file.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Jack=Jack (nome); London=London (cognome; anche Londra); London's=di London
Alaska=Alaska; Beaver=castoro (Grey Beaver: Castoro Grigio); Bering=Bering; Bernard=Bernardo (St. Bernard: San Bernardo); Buck=Buck (il cane protagonista); California=California; Canada=Canada; Chaney=Chaney (cognome); Darwin=Darwin; Eden=Eden (cognome); Fang=Zanna (White Fang: Zanna Bianca); Fang's=di Zanna (Bianca); Flora=Flora (nome); Francisco=Francisco (San Francisco); Griffith=Griffith (secondo nome); Herbert=Herbert (nome); Japan=Giappone; John=John (nome); Klondike=Klondike (regione del Canada); Martin=Martin (nome); Morse=Morse (cognome); Naples=Napoli; Oakland=Oakland (città della California); Pacific=Pacifico; Ruth=Ruth (nome); Ruth's=di Ruth; San=San (San Francisco); Scott=Scott (cognome); Scott's=di Scott; Smith=Smith (cognome); Spencer=Spencer (filosofo inglese); Spitz=Spitz (il cane rivale); St=San (St. Bernard: San Bernardo); Thornton=Thornton (cognome); Weedon=Weedon (nome); Wellman=Wellman (cognome); Yukon=Yukon (territorio del Canada)
`;

export default {
  author: {
    slug: 'jacklondon',
    name: 'Jack London',
    born: 1876,
    died: 1916,
    country: 'Stati Uniti',
    summary: "Avventuriero e scrittore: dai ghiacci del Klondike trasse racconti sulla lotta per la sopravvivenza, come Il richiamo della foresta e Zanna Bianca.",
    voice: 'en-US-Neural2-J',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Jack London',
      titleIt: 'La vita di Jack London',
      body: `
Jack London was born John Griffith Chaney in San Francisco on January 12, 1876. | Jack London nacque a San Francisco il 12 gennaio 1876 con il nome di John Griffith Chaney.
His mother, Flora Wellman, was abandoned by his biological father before he was born, and later she married John London, a kind but poor man whose name Jack took. | La madre, Flora Wellman, fu abbandonata dal padre biologico prima che lui nascesse, e più tardi sposò John London, un uomo buono ma povero di cui Jack prese il cognome.
The family moved often around the San Francisco Bay, and Jack grew up in poverty in Oakland. | La famiglia si spostò spesso intorno alla baia di San Francisco, e Jack crebbe in povertà a Oakland.

He left school early and worked for ten cents an hour in a canning factory, sometimes for more than twelve hours a day. | Lasciò presto la scuola e lavorò per dieci centesimi l'ora in una fabbrica di conserve, a volte per più di dodici ore al giorno.
At fifteen he borrowed money to buy a small boat and became an oyster pirate, stealing oysters from private beds in the bay at night. | A quindici anni si fece prestare dei soldi per comprare una piccola barca e diventò un pirata delle ostriche, rubando di notte le ostriche dai banchi privati della baia.
Later he sailed to Japan and the Bering Sea on a ship hunting seals, and in 1894 he crossed the country as a tramp, riding freight trains, and spent a month in prison for vagrancy. | Più tardi navigò fino al Giappone e al mare di Bering su una nave che cacciava le foche, e nel 1894 attraversò il paese come vagabondo, viaggiando di nascosto sui treni merci, e passò un mese in prigione per vagabondaggio.
What he saw among the poor and the unemployed made him a convinced socialist for the rest of his life. | Ciò che vide tra i poveri e i disoccupati fece di lui un socialista convinto per il resto della vita.

Back in Oakland, he went back to high school, studied day and night, and entered the University of California, but he left after one semester for lack of money. | Tornato a Oakland, riprese le scuole superiori, studiò giorno e notte ed entrò all'Università della California, ma la lasciò dopo un semestre per mancanza di soldi.
In 1897 he joined the Klondike Gold Rush in northern Canada. | Nel 1897 partecipò alla corsa all'oro del Klondike, nel nord del Canada.
He found no gold and came back sick with scurvy, but the frozen North gave him the material for his most famous stories. | Non trovò oro e tornò malato di scorbuto, ma il Nord ghiacciato gli diede il materiale per i suoi racconti più famosi.

He decided to become a professional writer, and he forced himself to write at least a thousand words every day. | Decise di diventare uno scrittore di professione, e si impose di scrivere almeno mille parole al giorno.
After years of rejections, The Call of the Wild made him famous in 1903, and he soon became one of the best-paid writers in America. | Dopo anni di rifiuti, Il richiamo della foresta lo rese famoso nel 1903, e presto diventò uno degli scrittori più pagati d'America.
He wrote more than fifty books in less than twenty years, sailed across the Pacific on his own boat, and bought a large ranch in California, where he experimented with modern farming. | Scrisse più di cinquanta libri in meno di vent'anni, attraversò il Pacifico sulla sua barca e comprò un grande ranch in California, dove sperimentò l'agricoltura moderna.
But he spent money faster than he earned it, drank heavily, and suffered from kidney disease. | Ma spendeva i soldi più in fretta di quanto li guadagnasse, beveva molto e soffriva di una malattia ai reni.
He died at his ranch on November 22, 1916, at the age of only forty. | Morì nel suo ranch il 22 novembre 1916, a soli quarant'anni.
`,
      glossary: `
lack=mancanza
the life of Jack London=la vita di Jack London; John Griffith Chaney=John Griffith Chaney (nome di nascita); San Francisco=San Francisco; on January 12, 1876=il 12 gennaio 1876; Flora Wellman=Flora Wellman (madre di Jack); his biological father=il padre biologico; before he was born=prima che lui nascesse; a kind but poor man=un uomo buono ma povero; whose name Jack took=di cui Jack prese il cognome; moved often=si spostò spesso; the San Francisco Bay=la baia di San Francisco; grew up in poverty=crebbe in povertà; Oakland=Oakland (città della California)
left school early=lasciò presto la scuola; for ten cents an hour=per dieci centesimi l'ora; a canning factory=una fabbrica di conserve; more than twelve hours a day=più di dodici ore al giorno; at fifteen=a quindici anni; borrowed money=si fece prestare dei soldi; a small boat=una piccola barca; an oyster pirate=un pirata delle ostriche; private beds=banchi privati; at night=di notte; sailed to Japan=navigò fino al Giappone; the Bering Sea=il mare di Bering; a ship hunting seals=una nave che cacciava le foche; crossed the country=attraversò il paese; as a tramp=come vagabondo; riding freight trains=viaggiando sui treni merci; a month in prison=un mese in prigione; for vagrancy=per vagabondaggio; the poor and the unemployed=i poveri e i disoccupati; a convinced socialist=un socialista convinto; for the rest of his life=per il resto della vita
back in Oakland=tornato a Oakland; went back to high school=riprese le scuole superiori; day and night=giorno e notte; the University of California=l'Università della California; after one semester=dopo un semestre; for lack of money=per mancanza di soldi; the Klondike Gold Rush=la corsa all'oro del Klondike; northern Canada=il nord del Canada; found no gold=non trovò oro; sick with scurvy=malato di scorbuto; the frozen North=il Nord ghiacciato; the material for=il materiale per
a professional writer=uno scrittore di professione; forced himself=si impose; at least a thousand words=almeno mille parole; years of rejections=anni di rifiuti; The Call of the Wild=Il richiamo della foresta (1903); the best-paid writers=gli scrittori più pagati; more than fifty books=più di cinquanta libri; in less than twenty years=in meno di vent'anni; on his own boat=sulla sua barca; a large ranch=un grande ranch; modern farming=l'agricoltura moderna; faster than he earned it=più in fretta di quanto li guadagnasse; drank heavily=beveva molto; kidney disease=malattia ai reni; on November 22, 1916=il 22 novembre 1916; at the age of only forty=a soli quarant'anni
`,
    },
    {
      slug: 'call-of-the-wild',
      level: 'B2',
      work: true,
      title: 'The Call of the Wild',
      titleIt: 'Il richiamo della foresta',
      body: `
The Call of the Wild, published in 1903, is a short novel told almost entirely from the point of view of a dog. | Il richiamo della foresta, pubblicato nel 1903, è un romanzo breve raccontato quasi interamente dal punto di vista di un cane.
Its hero, Buck, is a large and powerful dog, half St. Bernard and half Scotch shepherd, who lives a comfortable life on the estate of a rich judge in sunny California. | Il protagonista, Buck, è un cane grande e forte, metà San Bernardo e metà pastore scozzese, che vive una vita comoda nella tenuta di un ricco giudice nella soleggiata California.

In 1897, when gold is discovered in the Klondike, strong dogs suddenly become very valuable, because they are needed to pull sleds across the snow. | Nel 1897, quando si scopre l'oro nel Klondike, i cani robusti diventano all'improvviso preziosissimi, perché servono a tirare le slitte sulla neve.
One night a gardener who needs money to pay his gambling debts steals Buck and sells him. | Una notte un giardiniere che ha bisogno di soldi per pagare i debiti di gioco ruba Buck e lo vende.
Buck is beaten by a man with a club, put in a cage, and sent north to Alaska, where he learns the first law of his new life: the law of club and fang. | Buck viene picchiato da un uomo con un bastone, messo in una gabbia e spedito al nord, in Alaska, dove impara la prima legge della sua nuova vita: la legge del bastone e della zanna.

As a sled dog, Buck learns quickly. | Come cane da slitta Buck impara in fretta.
He learns to sleep in a hole in the snow, to steal food when he is hungry, and to fight. | Impara a dormire in una buca nella neve, a rubare il cibo quando ha fame e a combattere.
He develops a bitter rivalry with Spitz, the cruel lead dog of the team, and after a terrible fight he kills him and takes his place as leader. | Sviluppa un'aspra rivalità con Spitz, il crudele cane capo della muta, e dopo una lotta terribile lo uccide e prende il suo posto come capo.
He then passes through the hands of several owners, including three inexperienced travelers who overload the sled, starve the dogs, and finally die when they cross a frozen river that is too thin. | Passa poi per le mani di diversi padroni, tra cui tre viaggiatori inesperti che sovraccaricano la slitta, affamano i cani e alla fine muoiono attraversando un fiume ghiacciato troppo sottile.

Buck is saved just in time by John Thornton, a kind gold miner who treats his dogs like his own children. | Buck viene salvato appena in tempo da John Thornton, un cercatore d'oro gentile che tratta i suoi cani come figli.
For the first time, Buck feels real love, and he shows his devotion by saving Thornton from a river and by pulling a sled with a load of a thousand pounds to win a bet for him. | Per la prima volta Buck prova un amore vero, e mostra la sua devozione salvando Thornton da un fiume e tirando una slitta con un carico di mille libbre per fargli vincere una scommessa.
Yet in the forest he hears more and more often a mysterious call, and he begins to run with a wild wolf. | Eppure nella foresta sente sempre più spesso un richiamo misterioso, e comincia a correre con un lupo selvatico.
When he returns to the camp one day and finds that Thornton has been killed by a group of Native Americans, the last tie that held him to the human world is broken. | Quando un giorno torna all'accampamento e scopre che Thornton è stato ucciso da un gruppo di nativi americani, l'ultimo legame che lo teneva al mondo umano si spezza.
Buck joins a wolf pack and becomes its leader, and every summer he returns alone to the place where Thornton died. | Buck si unisce a un branco di lupi e ne diventa il capo, e ogni estate torna da solo nel luogo in cui morì Thornton.

The novel reflects the ideas of Darwin and of the philosophy of naturalism, which London had read with passion. | Il romanzo riflette le idee di Darwin e della filosofia del naturalismo, che London aveva letto con passione.
Civilization, it suggests, is only a thin layer, and under pressure the ancient instincts of the struggle for survival come back to the surface. | La civiltà, suggerisce, è solo uno strato sottile, e sotto pressione gli antichi istinti della lotta per la sopravvivenza tornano in superficie.
`,
      glossary: `
lead=capo (lead dog: cane capo)
The Call of the Wild=Il richiamo della foresta (1903); a short novel=un romanzo breve; almost entirely=quasi interamente; from the point of view of a dog=dal punto di vista di un cane; its hero=il protagonista; large and powerful=grande e forte; half St. Bernard=metà San Bernardo; half Scotch shepherd=metà pastore scozzese; a comfortable life=una vita comoda; the estate of a rich judge=la tenuta di un ricco giudice; sunny California=la soleggiata California
gold is discovered=si scopre l'oro; the Klondike=il Klondike (regione del Canada nord-occidentale); very valuable=preziosissimi; pull sleds across the snow=tirare le slitte sulla neve; one night=una notte; a gardener=un giardiniere; gambling debts=debiti di gioco; steals Buck=ruba Buck; a man with a club=un uomo con un bastone; put in a cage=messo in una gabbia; sent north to Alaska=spedito al nord, in Alaska; the first law=la prima legge; his new life=la sua nuova vita; the law of club and fang=la legge del bastone e della zanna
as a sled dog=come cane da slitta; learns quickly=impara in fretta; a hole in the snow=una buca nella neve; steal food=rubare il cibo; a bitter rivalry=un'aspra rivalità; the lead dog of the team=il cane capo della muta; takes his place=prende il suo posto; as leader=come capo; passes through the hands of=passa per le mani di; several owners=diversi padroni; three inexperienced travelers=tre viaggiatori inesperti; overload the sled=sovraccaricano la slitta; starve the dogs=affamano i cani; a frozen river=un fiume ghiacciato; too thin=troppo sottile
just in time=appena in tempo; John Thornton=John Thornton (cercatore d'oro); a kind gold miner=un cercatore d'oro gentile; like his own children=come figli; for the first time=per la prima volta; real love=un amore vero; shows his devotion=mostra la sua devozione; a load of a thousand pounds=un carico di mille libbre (circa 450 kg); to win a bet=per vincere una scommessa; more and more often=sempre più spesso; a mysterious call=un richiamo misterioso; a wild wolf=un lupo selvatico; the camp=l'accampamento; one day=un giorno; Native Americans=nativi americani; the last tie=l'ultimo legame; held him to=lo teneva a; the human world=il mondo umano; is broken=si spezza; a wolf pack=un branco di lupi; every summer=ogni estate
reflects the ideas=riflette le idee; the philosophy of naturalism=la filosofia del naturalismo; with passion=con passione; only a thin layer=solo uno strato sottile; under pressure=sotto pressione; the ancient instincts=gli antichi istinti; the struggle for survival=la lotta per la sopravvivenza; come back to the surface=tornano in superficie
`,
    },
    {
      slug: 'white-fang',
      level: 'B2',
      work: true,
      title: 'White Fang',
      titleIt: 'Zanna Bianca',
      body: `
White Fang, published in 1906, is a companion to The Call of the Wild, but it tells the opposite story. | Zanna Bianca, pubblicato nel 1906, è un romanzo gemello del Richiamo della foresta, ma racconta la storia opposta.
Instead of a tame dog who becomes wild, it follows a wild animal who slowly becomes tame. | Invece di un cane domestico che diventa selvaggio, segue un animale selvaggio che a poco a poco si addomestica.

The novel begins in the frozen wilderness of the Yukon, where two men are transporting a coffin on a sled, while a pack of starving wolves follows them for days. | Il romanzo comincia nelle terre selvagge e ghiacciate dello Yukon, dove due uomini trasportano una bara su una slitta, mentre un branco di lupi affamati li segue per giorni.
One of the wolves is Kiche, a female who is half dog. | Uno dei lupi è Kiche, una femmina per metà cane.
She later gives birth to a litter of cubs, and only one survives the hunger of the first winter: a grey cub who is three quarters wolf and one quarter dog. | Più tardi partorisce una cucciolata, e solo uno sopravvive alla fame del primo inverno: un cucciolo grigio che è per tre quarti lupo e per un quarto cane.

The cub learns the law of the wild: eat or be eaten. | Il cucciolo impara la legge della natura selvaggia: mangiare o essere mangiati.
When he and his mother come to a Native American camp, a man called Grey Beaver recognizes Kiche as a dog that once belonged to his brother, and he gives the cub the name White Fang. | Quando lui e la madre arrivano a un accampamento di nativi americani, un uomo chiamato Castoro Grigio riconosce Kiche come una cagna che un tempo apparteneva a suo fratello, e dà al cucciolo il nome di Zanna Bianca.
Hated and attacked by the other dogs, White Fang grows up lonely, fierce, and dangerous, respecting humans only because they are stronger. | Odiato e attaccato dagli altri cani, Zanna Bianca cresce solitario, feroce e pericoloso, e rispetta gli esseri umani solo perché sono più forti.

Things become even worse when Grey Beaver, who has started drinking, sells him for a bottle of whisky to a cruel man known as Beauty Smith. | Le cose peggiorano ancora quando Castoro Grigio, che ha cominciato a bere, lo vende per una bottiglia di whisky a un uomo crudele soprannominato Beauty Smith.
Beauty Smith keeps him in a cage, beats him, and makes him fight other dogs for money, until White Fang becomes a killing machine. | Beauty Smith lo tiene in gabbia, lo picchia e lo fa combattere con altri cani per soldi, finché Zanna Bianca diventa una macchina per uccidere.
During one fight a bulldog grips his throat and is about to kill him, but a young mining engineer named Weedon Scott stops the fight and buys him. | Durante un combattimento un bulldog lo afferra alla gola e sta per ucciderlo, ma un giovane ingegnere minerario di nome Weedon Scott interrompe la lotta e lo compra.

With patience and kindness, Scott slowly wins White Fang's trust. | Con pazienza e gentilezza, Scott conquista a poco a poco la fiducia di Zanna Bianca.
For the first time, the animal learns what love is, and he becomes so attached to his master that he follows him to California. | Per la prima volta l'animale impara che cosa sia l'amore, e si affeziona tanto al padrone da seguirlo in California.
There he must learn a new set of rules, such as not killing chickens, and at the end he saves Scott's father, a judge, from an escaped prisoner, almost dying in the fight. | Lì deve imparare un nuovo insieme di regole, come non uccidere le galline, e alla fine salva il padre di Scott, un giudice, da un prigioniero evaso, rischiando di morire nella lotta.
The family calls him the Blessed Wolf, and he ends his life in peace. | La famiglia lo chiama il Lupo Benedetto, e lui conclude la vita in pace.
The message of the book is that character is shaped by environment: cruelty produces cruelty, and love can transform even a wild heart. | Il messaggio del libro è che il carattere è formato dall'ambiente: la crudeltà produce crudeltà, e l'amore può trasformare anche un cuore selvaggio.
`,
      glossary: `
set=insieme
White Fang=Zanna Bianca (1906); White Fang's trust=la fiducia di Zanna Bianca; a companion to=un romanzo gemello di; The Call of the Wild=Il richiamo della foresta (1903); the opposite story=la storia opposta; a tame dog=un cane domestico; becomes wild=diventa selvaggio; a wild animal=un animale selvaggio; becomes tame=si addomestica
the frozen wilderness of the Yukon=le terre selvagge e ghiacciate dello Yukon; transporting a coffin=trasportano una bara; on a sled=su una slitta; a pack of starving wolves=un branco di lupi affamati; for days=per giorni; Kiche=Kiche (la madre di Zanna Bianca); a female who is half dog=una femmina per metà cane; gives birth to a litter of cubs=partorisce una cucciolata; the hunger of the first winter=la fame del primo inverno; a grey cub=un cucciolo grigio; three quarters wolf=per tre quarti lupo; one quarter dog=per un quarto cane
the law of the wild=la legge della natura selvaggia; eat or be eaten=mangiare o essere mangiati; a Native American camp=un accampamento di nativi americani; Grey Beaver=Castoro Grigio; once belonged to his brother=un tempo apparteneva a suo fratello; hated and attacked=odiato e attaccato; grows up lonely=cresce solitario; fierce, and dangerous=feroce e pericoloso; respecting humans=rispetta gli esseri umani
things become even worse=le cose peggiorano ancora; has started drinking=ha cominciato a bere; for a bottle of whisky=per una bottiglia di whisky; known as=soprannominato; Beauty Smith=Beauty Smith (letteralmente: Smith il Bello, soprannome ironico); keeps him in a cage=lo tiene in gabbia; for money=per soldi; a killing machine=una macchina per uccidere; during one fight=durante un combattimento; a bulldog=un bulldog; grips his throat=lo afferra alla gola; is about to kill him=sta per ucciderlo; a young mining engineer=un giovane ingegnere minerario; Weedon Scott=Weedon Scott (il nuovo padrone)
with patience and kindness=con pazienza e gentilezza; wins White Fang's trust=conquista la fiducia di Zanna Bianca; for the first time=per la prima volta; what love is=che cosa sia l'amore; so attached to his master=tanto affezionato al padrone; a new set of rules=un nuovo insieme di regole; not killing chickens=non uccidere le galline; at the end=alla fine; Scott's father=il padre di Scott; an escaped prisoner=un prigioniero evaso; almost dying=rischiando di morire; the Blessed Wolf=il Lupo Benedetto; ends his life in peace=conclude la vita in pace; is shaped by environment=è formato dall'ambiente; cruelty produces cruelty=la crudeltà produce crudeltà; a wild heart=un cuore selvaggio
`,
    },
    {
      slug: 'to-build-a-fire',
      level: 'B2',
      work: true,
      title: 'To Build a Fire',
      titleIt: 'Accendere un fuoco',
      body: `
To Build a Fire, published in its final version in 1908, is Jack London's most famous short story and one of the most admired in American literature. | Accendere un fuoco, pubblicato nella versione definitiva nel 1908, è il racconto più famoso di Jack London e uno dei più ammirati della letteratura americana.
It is extremely simple: a man walks alone through the Yukon on a very cold day, and he tries to survive. | È estremamente semplice: un uomo cammina da solo nello Yukon in una giornata gelida, e cerca di sopravvivere.

The man, who is never given a name, is a newcomer to the North. | L'uomo, a cui non viene mai dato un nome, è appena arrivato nel Nord.
He is walking along a frozen creek to reach a camp where his friends are waiting for him, and his only companion is a large husky dog. | Cammina lungo un torrente ghiacciato per raggiungere un accampamento dove lo aspettano gli amici, e la sua unica compagnia è un grosso cane husky.
The temperature is seventy-five degrees below zero, which is about sixty degrees below zero in Celsius, so cold that his spit freezes with a crackle before it hits the snow. | La temperatura è di settantacinque gradi Fahrenheit sotto zero, cioè circa sessanta gradi Celsius sotto zero, così freddo che lo sputo gela con uno scricchiolio prima di toccare la neve.
An old-timer had warned him that no man should travel alone in the Klondike when it is colder than fifty below, but the man had laughed at the advice. | Un vecchio del posto lo aveva avvertito che nessuno dovrebbe viaggiare da solo nel Klondike quando fa più freddo di cinquanta sotto zero, ma l'uomo aveva riso del consiglio.
London writes that the man was quick and alert, but without imagination: he understood the number on the thermometer, but not its meaning. | London scrive che l'uomo era sveglio e attento, ma senza immaginazione: capiva il numero sul termometro, ma non il suo significato.

Then he breaks through the thin ice over a hidden spring and gets his feet wet up to the knees. | Poi sfonda il ghiaccio sottile sopra una sorgente nascosta e si bagna i piedi fino alle ginocchia.
At such temperatures this is deadly, and he must build a fire immediately to dry his feet. | A quelle temperature è mortale, e deve accendere subito un fuoco per asciugarsi i piedi.
He succeeds, but he has made a small mistake: he has built the fire under a spruce tree, and the heat makes the snow on its branches fall and put the fire out. | Ci riesce, ma ha commesso un piccolo errore: ha acceso il fuoco sotto un abete, e il calore fa cadere la neve dai rami, che spegne il fuoco.
His fingers are now too frozen to light another match, and when he finally lights the whole bunch at once, burning his hands, the fire fails again. | Le sue dita ormai sono troppo congelate per accendere un altro fiammifero, e quando finalmente accende l'intero mazzetto in una volta, bruciandosi le mani, il fuoco si spegne di nuovo.
In desperation, he even thinks of killing the dog to warm his hands inside its body, but he can no longer hold a knife. | Disperato, pensa perfino di uccidere il cane per scaldarsi le mani dentro il suo corpo, ma non riesce più a tenere in mano un coltello.
He tries to run, falls, and finally accepts death calmly, falling asleep in the snow. | Cerca di correre, cade, e alla fine accetta la morte con calma, addormentandosi nella neve.
The dog waits for a while, then smells death and trots away toward the camp, where other men will give it food and fire. | Il cane aspetta per un po', poi sente l'odore della morte e se ne va al trotto verso l'accampamento, dove altri uomini gli daranno cibo e fuoco.

The story shows the indifference of nature, which does not care about human pride. | Il racconto mostra l'indifferenza della natura, a cui non importa niente dell'orgoglio umano.
The dog survives because it trusts its instinct, while the man dies because he trusts only his own judgment. | Il cane sopravvive perché si fida del suo istinto, mentre l'uomo muore perché si fida solo del proprio giudizio.
`,
      glossary: `
light=accendere; walks=cammina
To Build a Fire=Accendere un fuoco (racconto, 1908); in its final version=nella versione definitiva; Jack London's most famous short story=il racconto più famoso di Jack London; American literature=letteratura americana; extremely simple=estremamente semplice; walks alone=cammina da solo; the Yukon=lo Yukon (territorio del Canada nord-occidentale); a very cold day=una giornata gelida
is never given a name=non viene mai dato un nome; a newcomer to the North=appena arrivato nel Nord; a frozen creek=un torrente ghiacciato; to reach a camp=per raggiungere un accampamento; are waiting for him=lo aspettano; his only companion=la sua unica compagnia; a large husky dog=un grosso cane husky; seventy-five degrees below zero=settantacinque gradi sotto zero; sixty degrees below zero in Celsius=sessanta gradi Celsius sotto zero; his spit freezes=lo sputo gela; with a crackle=con uno scricchiolio; hits the snow=tocca la neve; an old-timer=un vecchio del posto; had warned him=lo aveva avvertito; travel alone=viaggiare da solo; colder than fifty below=più freddo di cinquanta sotto zero; had laughed at the advice=aveva riso del consiglio; quick and alert=sveglio e attento; without imagination=senza immaginazione; the number on the thermometer=il numero sul termometro
breaks through the thin ice=sfonda il ghiaccio sottile; a hidden spring=una sorgente nascosta; gets his feet wet=si bagna i piedi; up to the knees=fino alle ginocchia; at such temperatures=a quelle temperature; build a fire=accendere un fuoco; to dry his feet=per asciugarsi i piedi; a small mistake=un piccolo errore; a spruce tree=un abete; on its branches=sui suoi rami; put the fire out=spegne il fuoco; too frozen=troppo congelate; light another match=accendere un altro fiammifero; the whole bunch at once=l'intero mazzetto in una volta; burning his hands=bruciandosi le mani; fails again=si spegne di nuovo; in desperation=disperato; warm his hands=scaldarsi le mani; hold a knife=tenere in mano un coltello; accepts death calmly=accetta la morte con calma; falling asleep=addormentandosi; for a while=per un po'; smells death=sente l'odore della morte; trots away=se ne va al trotto; food and fire=cibo e fuoco
the indifference of nature=l'indifferenza della natura; does not care about=non le importa niente di; human pride=l'orgoglio umano; trusts its instinct=si fida del suo istinto; his own judgment=il proprio giudizio
`,
    },
    {
      slug: 'martin-eden',
      level: 'B2',
      work: true,
      title: 'Martin Eden',
      titleIt: 'Martin Eden',
      body: `
Martin Eden, published in 1909, is Jack London's most personal novel, and in recent years it has become very popular in Italy, partly thanks to a film adaptation set in Naples. | Martin Eden, pubblicato nel 1909, è il romanzo più personale di Jack London, e negli ultimi anni è diventato molto popolare in Italia, anche grazie a un film ambientato a Napoli.
Like its author, the hero is a young sailor from Oakland who decides to become a writer. | Come il suo autore, il protagonista è un giovane marinaio di Oakland che decide di diventare scrittore.

At the beginning, Martin, a rough and uneducated young man, saves a rich student from a fight, and the student invites him to dinner with his family. | All'inizio Martin, un giovane rozzo e senza istruzione, salva uno studente ricco da una rissa, e lo studente lo invita a cena con la sua famiglia.
There Martin meets the student's sister, Ruth Morse, a delicate and cultured university student, and falls in love with her immediately. | Lì Martin conosce la sorella dello studente, Ruth Morse, una studentessa universitaria delicata e colta, e se ne innamora subito.
To be worthy of her, he decides to educate himself. | Per essere degno di lei, decide di istruirsi da solo.
He reads everything he can find, studies grammar to correct his way of speaking, and discovers the philosophy of Herbert Spencer, which seems to him to explain the whole universe. | Legge tutto quello che trova, studia la grammatica per correggere il suo modo di parlare, e scopre la filosofia di Herbert Spencer, che gli sembra spiegare l'intero universo.

He starts writing stories, poems, and essays, and sends them to magazines, but for a long time they all come back rejected. | Comincia a scrivere racconti, poesie e saggi, e li manda alle riviste, ma per molto tempo tornano tutti indietro rifiutati.
He lives in extreme poverty, sleeping only five hours a night and often going hungry. | Vive in estrema povertà, dormendo solo cinque ore per notte e spesso patendo la fame.
Ruth's family considers him a failure, and when a newspaper falsely describes him as a dangerous socialist, Ruth breaks off their engagement. | La famiglia di Ruth lo considera un fallito, e quando un giornale lo descrive falsamente come un pericoloso socialista, Ruth rompe il fidanzamento.
His only true friend, a poet named Brissenden, kills himself. | Il suo unico vero amico, un poeta di nome Brissenden, si toglie la vita.

Then, suddenly, everything changes: one of his books is accepted and becomes a huge success, and the magazines that had rejected him now publish all his old works and pay him a fortune. | Poi, all'improvviso, tutto cambia: uno dei suoi libri viene accettato e diventa un enorme successo, e le riviste che lo avevano rifiutato ora pubblicano tutte le sue vecchie opere e lo pagano una fortuna.
The same rich people who once despised him now invite him to dinner, and Ruth comes back to him, ready to marry him. | Le stesse persone ricche che un tempo lo disprezzavano ora lo invitano a cena, e Ruth torna da lui, pronta a sposarlo.
But Martin cannot forgive them, because the work was already done when they ignored him: they love his fame and money, not him. | Ma Martin non riesce a perdonarli, perché il lavoro era già fatto quando lo ignoravano: amano la sua fama e il suo denaro, non lui.
Empty and disillusioned, he sails for the South Seas and, during the journey, he slips through a porthole into the sea and lets himself drown. | Vuoto e disilluso, si imbarca per i mari del Sud e, durante il viaggio, scivola da un oblò in mare e si lascia annegare.

Many readers took the novel as a celebration of individual success, but London explained that it was the opposite: an attack on extreme individualism. | Molti lettori presero il romanzo come una celebrazione del successo individuale, ma London spiegò che era il contrario: un attacco all'individualismo estremo.
Martin dies, he said, because he lives only for himself and has no faith in a cause larger than himself, such as socialism. | Martin muore, disse, perché vive solo per sé e non ha fede in una causa più grande di lui, come il socialismo.
`,
      glossary: `
works=opere; set=ambientato
Martin Eden=Martin Eden (romanzo, 1909); Jack London's most personal novel=il romanzo più personale di Jack London; in recent years=negli ultimi anni; very popular in Italy=molto popolare in Italia; partly thanks to=anche grazie a; a film adaptation=un film tratto dal libro; set in Naples=ambientato a Napoli; like its author=come il suo autore; a young sailor=un giovane marinaio; to become a writer=diventare scrittore
at the beginning=all'inizio; rough and uneducated=rozzo e senza istruzione; saves a rich student=salva uno studente ricco; from a fight=da una rissa; invites him to dinner=lo invita a cena; the student's sister=la sorella dello studente; Ruth Morse=Ruth Morse (la ragazza amata da Martin); delicate and cultured=delicata e colta; a university student=una studentessa universitaria; falls in love with her=se ne innamora; to be worthy of her=per essere degno di lei; educate himself=istruirsi da solo; everything he can find=tutto quello che trova; his way of speaking=il suo modo di parlare; Herbert Spencer=Herbert Spencer (filosofo inglese); the whole universe=l'intero universo
come back rejected=tornano indietro rifiutati; extreme poverty=estrema povertà; five hours a night=cinque ore per notte; going hungry=patendo la fame; Ruth's family=la famiglia di Ruth; considers him a failure=lo considera un fallito; falsely describes him=lo descrive falsamente; a dangerous socialist=un pericoloso socialista; breaks off their engagement=rompe il fidanzamento; his only true friend=il suo unico vero amico; Brissenden=Brissenden (poeta, amico di Martin); kills himself=si toglie la vita
everything changes=tutto cambia; a huge success=un enorme successo; had rejected him=lo avevano rifiutato; his old works=le sue vecchie opere; pay him a fortune=lo pagano una fortuna; the same rich people=le stesse persone ricche; once despised him=un tempo lo disprezzavano; comes back to him=torna da lui; ready to marry him=pronta a sposarlo; cannot forgive them=non riesce a perdonarli; was already done=era già fatto; his fame and money=la sua fama e il suo denaro; empty and disillusioned=vuoto e disilluso; sails for the South Seas=si imbarca per i mari del Sud; during the journey=durante il viaggio; slips through a porthole=scivola da un oblò; lets himself drown=si lascia annegare
took the novel as=presero il romanzo come; a celebration of individual success=una celebrazione del successo individuale; the opposite=il contrario; extreme individualism=l'individualismo estremo; lives only for himself=vive solo per sé; has no faith in=non ha fede in; a cause larger than himself=una causa più grande di lui
`,
    },
  ]),
};
