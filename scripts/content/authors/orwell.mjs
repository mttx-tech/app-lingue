// George Orwell: vita, pensiero e spiegazione delle opere, tutti testi scritti da noi (livello B2).
// Niente estratti: Orwell è morto nel 1950, quindi in Italia è di pubblico dominio dal 2021, ma negli Stati
// Uniti La fattoria degli animali (1945) e 1984 (1949) sono protetti fino al 2041 e al 2044. Solo i brevi
// slogan dei romanzi, citati dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
George=George (nome); Orwell=Orwell (pseudonimo); Orwell's=di Orwell; Eric=Eric (nome); Arthur=Arthur (secondo nome); Blair=Blair (cognome); Orwellian=orwelliano
Motihari=Motihari (città dell'India); India=India; Eton=Eton (scuola privata inglese); Burma=Birmania; Suffolk=Suffolk (contea inglese); Eileen=Eileen (nome); O'Shaughnessy=O'Shaughnessy (cognome); Franco=Franco (dittatore spagnolo); Moscow=Mosca; BBC=BBC (radiotelevisione britannica); Richard=Richard (nome); Jura=Jura (isola scozzese); forty-six=quarantasei; thirty-nine=trentanove; Hitler=Hitler; Hitler's=di Hitler; Stalin=Stalin; Stalin's=di Stalin; Marx=Marx; Lenin=Lenin; Trotsky=Trotsky
Wigan=Wigan (città mineraria inglese); Pier=molo; dishwasher=lavapiatti; tramps=vagabondi; coal=carbone; mining=minerario; miners=minatori; disagreeing=prendendo le distanze, in disaccordo
Homage=omaggio; Catalonia=Catalogna; Barcelona=Barcellona; Aragon=Aragona; POUM=POUM (partito operaio marxista spagnolo); Marxist=marxista; militia=milizia; comrade=compagno; comrades=compagni; anarchists=anarchici; communists=comunisti; lice=pidocchi; sniper=cecchino
Manor=padronale (Manor Farm: nome della fattoria); Mr=signor; Jones=Jones (cognome); Major=Major (nome del maiale; letteralmente: maggiore); pig=maiale; pigs=maiali; neglects=trascura; rename=ribattezzano; commandment=comandamento; commandments=comandamenti; Boxer=Boxer (nome del cavallo; letteralmente: pugile); motto=motto; windmill=mulino a vento; whisky=whisky; slaughterhouse=macello; subtitled=diede il sottotitolo
tsar=zar; unpatriotic=antipatriottico; Faber=Faber (casa editrice di Londra); T=T (iniziale di Thomas); S=S (iniziale di Stearns); Eliot=Eliot (cognome); 1930s=anni Trenta
nineteen=diciannove (Nineteen Eighty-Four: 1984); eighty-four=ottantaquattro; Oceania=Oceania (superstato del romanzo); superstates=superstati; Party=Partito; Party's=del Partito; telescreen=teleschermo; Winston=Winston (nome); Smith=Smith (cognome); ministry=ministero; ministries=ministeri; Julia=Julia (nome); antique=antiquariato; O'Brien=O'Brien (cognome); Brotherhood=Confraternita; novel's=del romanzo
doublethink=bipensiero; Newspeak=neolingua; pacification=pacificazione; indefensible=indifendibile; barbarous=barbaro; newsrooms=redazioni
`;

export default {
  author: {
    slug: 'orwell',
    name: 'George Orwell',
    born: 1903,
    died: 1950,
    country: 'Inghilterra',
    summary: 'Giornalista e romanziere, nemico di ogni dittatura: con La fattoria degli animali e 1984 ha mostrato come il potere usa la paura e le menzogne.',
    voice: 'en-GB-Neural2-B',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of George Orwell',
      titleIt: 'La vita di George Orwell',
      body: `
George Orwell was the pen name of Eric Arthur Blair, who was born on June 25, 1903, in Motihari, in British India, where his father worked for the colonial government. | George Orwell era lo pseudonimo di Eric Arthur Blair, nato il 25 giugno 1903 a Motihari, nell'India britannica, dove il padre lavorava per il governo coloniale.
When he was still a baby, his mother took him back to England, and at the age of thirteen he won a scholarship to Eton, the most famous private school in the country. | Quando era ancora un bambino piccolo, la madre lo riportò in Inghilterra, e a tredici anni vinse una borsa di studio per Eton, la scuola privata più famosa del paese.
Instead of going to university, he joined the Imperial Police in Burma, where he served for five years. | Invece di andare all'università, entrò nella polizia imperiale in Birmania, dove prestò servizio per cinque anni.
He came to hate the British Empire, and in 1927 he resigned, determined to become a writer. | Arrivò a odiare l'Impero britannico e nel 1927 diede le dimissioni, deciso a diventare scrittore.

For several years he lived in poverty, working as a dishwasher in Paris and sleeping in cheap hostels with homeless people in London. | Per diversi anni visse in povertà, lavorando come lavapiatti a Parigi e dormendo in dormitori economici insieme ai senzatetto a Londra.
His first book, published in 1933, described these experiences, and it was the first to appear under the name George Orwell, taken from a river in Suffolk. | Il suo primo libro, pubblicato nel 1933, raccontava queste esperienze, e fu il primo a uscire con il nome George Orwell, preso da un fiume del Suffolk.
In 1936 he married Eileen O'Shaughnessy, and a few months later he went to Spain to fight against Franco in the Civil War. | Nel 1936 sposò Eileen O'Shaughnessy, e pochi mesi dopo andò in Spagna a combattere contro Franco nella guerra civile.
He was shot in the throat by a sniper and survived almost by miracle, but he also saw the Spanish communists, controlled by Moscow, persecute their own allies on the left. | Fu colpito alla gola da un cecchino e sopravvisse quasi per miracolo, ma vide anche i comunisti spagnoli, controllati da Mosca, perseguitare i loro stessi alleati di sinistra.
That experience shaped the rest of his life. | Quell'esperienza segnò tutto il resto della sua vita.

During the Second World War he worked for the BBC and then as the literary editor of a socialist weekly, writing hundreds of essays and reviews. | Durante la Seconda guerra mondiale lavorò per la BBC e poi come responsabile delle pagine letterarie di un settimanale socialista, scrivendo centinaia di saggi e recensioni.
In 1945 Animal Farm finally made him famous, but in the same year Eileen died suddenly during an operation, leaving him alone with their adopted son, Richard. | Nel 1945 La fattoria degli animali lo rese finalmente famoso, ma nello stesso anno Eileen morì all'improvviso durante un'operazione, lasciandolo solo con il loro figlio adottivo, Richard.
He moved to Jura, a remote Scottish island, and wrote Nineteen Eighty-Four there while he was already seriously ill with tuberculosis. | Si trasferì a Jura, un'isola scozzese isolata, e lì scrisse 1984 mentre era già gravemente malato di tubercolosi.
The novel was published in June 1949, and he died in a London hospital on January 21, 1950, at the age of forty-six. | Il romanzo fu pubblicato nel giugno 1949, e lui morì in un ospedale di Londra il 21 gennaio 1950, a quarantasei anni.
`,
      glossary: `
the life of George Orwell=la vita di George Orwell; pen name=pseudonimo; was born on=nacque il; June 25, 1903=25 giugno 1903; British India=India britannica; colonial government=governo coloniale; still a baby=ancora un bambino piccolo; took him back=lo riportò; at the age of thirteen=a tredici anni; won a scholarship=vinse una borsa di studio; private school=scuola privata; instead of going to university=invece di andare all'università; joined the Imperial Police=entrò nella polizia imperiale; served for five years=prestò servizio per cinque anni; came to hate=arrivò a odiare; British Empire=Impero britannico; determined to become a writer=deciso a diventare scrittore
lived in poverty=visse in povertà; cheap hostels=dormitori economici; homeless people=senzatetto; first book=primo libro; under the name=con il nome; taken from a river=preso da un fiume; a few months later=pochi mesi dopo; to fight against Franco=a combattere contro Franco; Civil War=guerra civile; was shot in the throat=fu colpito alla gola; survived almost by miracle=sopravvisse quasi per miracolo; their own allies=i loro stessi alleati; on the left=di sinistra; shaped the rest of his life=segnò tutto il resto della sua vita
during the Second World War=durante la Seconda guerra mondiale; literary editor=responsabile delle pagine letterarie; socialist weekly=settimanale socialista; hundreds of=centinaia di; Animal Farm=La fattoria degli animali; made him famous=lo rese famoso; in the same year=nello stesso anno; died suddenly=morì all'improvviso; adopted son=figlio adottivo; remote Scottish island=isola scozzese isolata; Nineteen Eighty-Four=1984 (il romanzo); seriously ill with tuberculosis=gravemente malato di tubercolosi; on January 21, 1950=il 21 gennaio 1950; at the age of forty-six=a quarantasei anni
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: 'Why Orwell Wrote',
      titleIt: 'Perché Orwell scriveva',
      body: `
In a famous essay called Why I Write, published in 1946, Orwell explained that every serious line he had written since 1936 had been written against totalitarianism and in favor of democratic socialism. | In un saggio famoso intitolato Perché scrivo, pubblicato nel 1946, Orwell spiegò che ogni riga seria che aveva scritto dal 1936 era stata scritta contro il totalitarismo e a favore del socialismo democratico.
Totalitarianism, for him, meant a state that controls not only what people do, but also what they say, read, remember, and even think. | Il totalitarismo, per lui, era uno Stato che controlla non solo quello che le persone fanno, ma anche quello che dicono, leggono, ricordano e perfino pensano.
He had seen it in Hitler's Germany and in Stalin's Soviet Union, and he believed that the two systems, although they claimed to be enemies, worked in very similar ways. | Lo aveva visto nella Germania di Hitler e nell'Unione Sovietica di Stalin, e pensava che i due sistemi, anche se dicevano di essere nemici, funzionassero in modi molto simili.

At the same time, Orwell remained a socialist all his life. | Allo stesso tempo, Orwell restò socialista per tutta la vita.
He had seen the misery of the poor in Paris, London, and the mining towns of northern England, and he thought that a fairer society was both possible and necessary. | Aveva visto la miseria dei poveri a Parigi, a Londra e nelle città minerarie del nord dell'Inghilterra, e pensava che una società più giusta fosse possibile e necessaria.
What made him unusual was that he criticized the left as much as the right, especially intellectuals who defended Stalin's crimes because they admired the Soviet Union. | Quello che lo rendeva insolito era che criticava la sinistra quanto la destra, soprattutto gli intellettuali che difendevano i crimini di Stalin perché ammiravano l'Unione Sovietica.
For this reason, many people on both sides found him uncomfortable. | Per questo molti, da entrambe le parti, lo trovavano scomodo.

At the center of his thought is the idea of truth. | Al centro del suo pensiero c'è l'idea di verità.
Orwell believed that facts exist independently of what governments or parties say about them, and that a free society depends on the right to state them. | Orwell credeva che i fatti esistano indipendentemente da ciò che governi o partiti ne dicono, e che una società libera dipenda dal diritto di affermarli.
He feared a world in which the past could be rewritten every day, so that nobody could prove that the rulers had ever been wrong. | Temeva un mondo in cui il passato potesse essere riscritto ogni giorno, in modo che nessuno potesse dimostrare che chi comandava avesse mai sbagliato.
He also valued what he called common decency: honesty, kindness, and a sense of fairness that he found more often among ordinary people than among politicians. | Dava valore anche a quella che chiamava decenza comune: onestà, gentilezza e un senso di giustizia che trovava più spesso tra la gente comune che tra i politici.
Today the adjective Orwellian is used all over the world to describe surveillance, propaganda, and the manipulation of language. | Oggi l'aggettivo orwelliano si usa in tutto il mondo per descrivere la sorveglianza, la propaganda e la manipolazione del linguaggio.
`,
      glossary: `
why Orwell wrote=perché Orwell scriveva; Why I Write=Perché scrivo (saggio, 1946); every serious line=ogni riga seria; in favor of=a favore di; democratic socialism=socialismo democratico; not only=non solo; even think=perfino pensano; Hitler's Germany=la Germania di Hitler; Stalin's Soviet Union=l'Unione Sovietica di Stalin; Soviet Union=Unione Sovietica; claimed to be enemies=dicevano di essere nemici; in very similar ways=in modi molto simili
at the same time=allo stesso tempo; all his life=per tutta la vita; mining towns=città minerarie; northern England=il nord dell'Inghilterra; a fairer society=una società più giusta; what made him unusual=quello che lo rendeva insolito; as much as=quanto; Stalin's crimes=i crimini di Stalin; for this reason=per questo; on both sides=da entrambe le parti; found him uncomfortable=lo trovavano scomodo
at the center of=al centro di; independently of=indipendentemente da; free society=società libera; depends on=dipende da; the right to state them=il diritto di affermarli; could be rewritten=potesse essere riscritto; so that=in modo che; had ever been wrong=avessero mai sbagliato; common decency=decenza comune; a sense of fairness=un senso di giustizia; ordinary people=gente comune; all over the world=in tutto il mondo
`,
    },
    {
      slug: 'down-and-out',
      level: 'B2',
      work: true,
      title: 'Down and Out and The Road to Wigan Pier',
      titleIt: 'Senza un soldo a Parigi e Londra e La strada di Wigan Pier',
      body: `
Orwell's first two books of reportage show his method clearly: he lived among the poor and described their lives from the inside. | I primi due libri di reportage di Orwell mostrano chiaramente il suo metodo: visse in mezzo ai poveri e ne descrisse la vita dall'interno.
Down and Out in Paris and London, published in 1933, is divided into two parts. | Senza un soldo a Parigi e Londra, pubblicato nel 1933, è diviso in due parti.
In the first, the narrator runs out of money in Paris and finds work as a dishwasher in the kitchen of a luxury hotel. | Nella prima il narratore resta senza soldi a Parigi e trova lavoro come lavapiatti nella cucina di un albergo di lusso.
He works up to seventeen hours a day in heat and dirt, while the rich guests upstairs have no idea how their meals are prepared. | Lavora fino a diciassette ore al giorno tra il caldo e lo sporco, mentre i clienti ricchi al piano di sopra non hanno idea di come vengano preparati i loro pasti.
In the second part, back in London, he joins the tramps who walk from one shelter to another, because the law does not allow them to stay more than one night in the same place. | Nella seconda parte, tornato a Londra, si unisce ai vagabondi che camminano da un dormitorio all'altro, perché la legge non permette loro di restare più di una notte nello stesso posto.

The book is often funny, but its message is serious: poverty is not a moral failure, and the system that produces it is absurd and cruel. | Il libro è spesso divertente, ma il messaggio è serio: la povertà non è una colpa morale, e il sistema che la produce è assurdo e crudele.
Orwell also shows how poverty destroys people slowly, through boredom, hunger, and the loss of dignity. | Orwell mostra anche come la povertà distrugga le persone lentamente, attraverso la noia, la fame e la perdita della dignità.

In 1936 a left-wing publisher asked him to report on unemployment in the industrial north of England. | Nel 1936 un editore di sinistra gli chiese un reportage sulla disoccupazione nel nord industriale dell'Inghilterra.
The result was The Road to Wigan Pier, published in 1937. | Il risultato fu La strada di Wigan Pier, pubblicato nel 1937.
In the first half, he describes the crowded houses of working families and goes down into a coal mine, where the miners work bent double in the dark. | Nella prima metà descrive le case sovraffollate delle famiglie operaie e scende in una miniera di carbone, dove i minatori lavorano piegati in due al buio.
In the second half, he surprised his readers by attacking middle-class socialists, who, in his opinion, loved theories but did not really understand or like the workers. | Nella seconda metà sorprese i lettori attaccando i socialisti borghesi, che secondo lui amavano le teorie ma non capivano davvero gli operai, né li trovavano simpatici.
The publisher was so embarrassed that he added a preface disagreeing with his own author. | L'editore fu così imbarazzato che aggiunse una prefazione in cui prendeva le distanze dal suo stesso autore.
Together, these two books taught Orwell the clear, concrete style that he later used in his novels. | Insieme, questi due libri insegnarono a Orwell lo stile chiaro e concreto che usò poi nei romanzi.
`,
      glossary: `
mine=miniera
Down and Out in Paris and London=Senza un soldo a Parigi e Londra (1933); Down and Out=Senza un soldo (titolo abbreviato); The Road to Wigan Pier=La strada di Wigan Pier (1937); Wigan Pier=Wigan Pier (molo di Wigan, città mineraria); first two books=primi due libri; from the inside=dall'interno; is divided into two parts=è diviso in due parti; runs out of money=resta senza soldi; finds work as a dishwasher=trova lavoro come lavapiatti; luxury hotel=albergo di lusso; up to seventeen hours a day=fino a diciassette ore al giorno; have no idea=non hanno idea; back in London=tornato a Londra; from one shelter to another=da un dormitorio all'altro; more than one night=più di una notte
moral failure=colpa morale; loss of dignity=perdita della dignità; left-wing publisher=editore di sinistra; to report on unemployment=un reportage sulla disoccupazione; in the first half=nella prima metà; working families=famiglie operaie; goes down into a coal mine=scende in una miniera di carbone; bent double=piegati in due; in the dark=al buio; in the second half=nella seconda metà; middle-class socialists=socialisti borghesi; in his opinion=secondo lui; added a preface=aggiunse una prefazione; disagreeing with his own author=prendendo le distanze dal suo stesso autore
`,
    },
    {
      slug: 'catalonia',
      level: 'B2',
      work: true,
      title: 'Homage to Catalonia',
      titleIt: 'Omaggio alla Catalogna',
      body: `
Homage to Catalonia, published in 1938, is Orwell's personal account of the Spanish Civil War, and many critics consider it his best work of non-fiction. | Omaggio alla Catalogna, pubblicato nel 1938, è il racconto personale di Orwell della guerra civile spagnola, e molti critici lo considerano la sua opera migliore di non-fiction.
When he arrived in Barcelona in December 1936, the city seemed to be in the middle of a revolution. | Quando arrivò a Barcellona nel dicembre 1936, la città sembrava nel mezzo di una rivoluzione.
Workers controlled the factories, waiters refused tips, and everyone called each other comrade. | Gli operai controllavano le fabbriche, i camerieri rifiutavano le mance e tutti si chiamavano compagno.
Orwell was moved: for the first time he felt that he was living in a society where people were truly equal. | Orwell ne fu commosso: per la prima volta sentiva di vivere in una società in cui le persone erano davvero uguali.

He joined the militia of a small Marxist party called the POUM and was sent to the front in Aragon. | Si arruolò nella milizia di un piccolo partito marxista chiamato POUM e fu mandato al fronte in Aragona.
There he found very little heroism: the soldiers had old rifles, the trenches were full of rats and lice, and the main enemies were cold and boredom. | Lì trovò ben poco eroismo: i soldati avevano fucili vecchi, le trincee erano piene di topi e pidocchi, e i nemici principali erano il freddo e la noia.
When he returned to Barcelona on leave in May 1937, the atmosphere had changed completely. | Quando tornò in licenza a Barcellona nel maggio 1937, l'atmosfera era cambiata completamente.
Fighting broke out in the streets between the anarchists and the POUM on one side and the government forces, supported by the communists, on the other. | Scoppiarono combattimenti per le strade tra gli anarchici e il POUM da una parte e le forze del governo, appoggiate dai comunisti, dall'altra.

Back at the front, Orwell was shot in the throat, and while he was recovering, the POUM was declared illegal and accused of working secretly for Franco. | Tornato al fronte, Orwell fu colpito alla gola, e mentre si riprendeva il POUM fu dichiarato illegale e accusato di lavorare segretamente per Franco.
Many of his comrades were arrested, and some disappeared in secret prisons. | Molti dei suoi compagni furono arrestati, e alcuni sparirono in prigioni segrete.
Orwell and his wife had to hide and escaped to France just in time. | Orwell e la moglie dovettero nascondersi e fuggirono in Francia appena in tempo.

The most important lesson of the book is about lies. | La lezione più importante del libro riguarda le menzogne.
Orwell saw newspapers in Britain report events that had never happened and accuse honest men of treason, and he realized that history itself could be written by those who controlled the press. | Orwell vide giornali in Gran Bretagna riportare fatti mai accaduti e accusare di tradimento uomini onesti, e capì che la storia stessa poteva essere scritta da chi controllava la stampa.
The book sold very few copies at first, but this lesson became the foundation of Nineteen Eighty-Four. | Il libro all'inizio vendette pochissime copie, ma questa lezione diventò la base di 1984.
`,
      glossary: `
Homage to Catalonia=Omaggio alla Catalogna (1938); personal account=racconto personale; Spanish Civil War=guerra civile spagnola; best work of non-fiction=opera migliore di non-fiction (libri che raccontano fatti veri); in the middle of a revolution=nel mezzo di una rivoluzione; refused tips=rifiutavano le mance; called each other comrade=si chiamavano compagno; for the first time=per la prima volta
joined the militia=si arruolò nella milizia; Marxist party=partito marxista; was sent to the front=fu mandato al fronte; very little heroism=ben poco eroismo; old rifles=fucili vecchi; full of rats and lice=pieni di topi e pidocchi; on leave=in licenza; had changed completely=era cambiata completamente; fighting broke out=scoppiarono combattimenti; in the streets=per le strade; on one side=da una parte; on the other=dall'altra; government forces=forze del governo
back at the front=tornato al fronte; while he was recovering=mentre si riprendeva; was declared illegal=fu dichiarato illegale; accused of working secretly for Franco=accusato di lavorare segretamente per Franco; secret prisons=prigioni segrete; had to hide=dovettero nascondersi; just in time=appena in tempo; is about lies=riguarda le menzogne; report events that had never happened=riportare fatti mai accaduti; accuse honest men of treason=accusare di tradimento uomini onesti; history itself=la storia stessa; controlled the press=controllava la stampa; very few copies=pochissime copie; at first=all'inizio
`,
    },
    {
      slug: 'animal-farm-story',
      level: 'B2',
      work: true,
      title: 'Animal Farm: The Story',
      titleIt: 'La fattoria degli animali: la storia',
      body: `
Animal Farm, published in August 1945, is a short novel that Orwell subtitled "a fairy story." | La fattoria degli animali, pubblicato nell'agosto 1945, è un romanzo breve a cui Orwell diede il sottotitolo «una favola».
It takes place on Manor Farm, an English farm owned by Mr. Jones, a lazy farmer who drinks too much and neglects his animals. | È ambientato a Manor Farm, una fattoria inglese di proprietà del signor Jones, un contadino pigro che beve troppo e trascura i suoi animali.
One night, an old pig called Major tells the other animals about a dream: a world without humans, in which animals would be free and keep the fruits of their own work. | Una notte un vecchio maiale chiamato Major racconta agli altri animali un sogno: un mondo senza esseri umani, in cui gli animali sarebbero liberi e terrebbero i frutti del proprio lavoro.
Major dies a few days later, but his words inspire a rebellion, and the animals chase Mr. Jones off the farm. | Major muore pochi giorni dopo, ma le sue parole ispirano una ribellione, e gli animali cacciano il signor Jones dalla fattoria.

The pigs, who are the most intelligent animals, take charge. | I maiali, che sono gli animali più intelligenti, prendono il comando.
They rename the place Animal Farm and paint Seven Commandments on the wall of the barn, the last of which says that all animals are equal. | Ribattezzano il posto Fattoria degli animali e dipingono sette comandamenti sul muro del granaio, l'ultimo dei quali dice che tutti gli animali sono uguali.
At first the farm is happy and productive, and the strong horse Boxer works harder than anyone, repeating his motto, "I will work harder." | All'inizio la fattoria è felice e produttiva, e il robusto cavallo Boxer lavora più di chiunque altro, ripetendo il suo motto: «Lavorerò di più».
Soon, however, two pigs compete for power: Snowball, who is clever and full of plans, and Napoleon, who is quiet and ruthless. | Presto però due maiali si contendono il potere: Palla di Neve, intelligente e pieno di progetti, e Napoleon, silenzioso e spietato.
When Snowball proposes building a windmill to produce electricity, Napoleon sends nine fierce dogs, which he has secretly raised, to chase him away. | Quando Palla di Neve propone di costruire un mulino a vento per produrre elettricità, Napoleon gli scatena contro nove cani feroci, che ha allevato in segreto, e lo fa scappare.

From then on, Napoleon rules alone. | Da quel momento Napoleon governa da solo.
Snowball is blamed for every problem, animals who confess to imaginary crimes are killed, and a pig called Squealer explains every decision with clever speeches. | Palla di Neve viene accusato di ogni problema, gli animali che confessano crimini immaginari vengono uccisi, e un maiale chiamato Clarinetto giustifica ogni decisione con discorsi abili.
The pigs move into the farmhouse, sleep in beds, and drink whisky, and each time they break a rule, the commandment on the wall is quietly changed. | I maiali si trasferiscono nella casa, dormono nei letti e bevono whisky, e ogni volta che infrangono una regola il comandamento sul muro viene cambiato di nascosto.
When Boxer becomes too old to work, he is sold to a slaughterhouse, while the animals are told that he died peacefully in a hospital. | Quando Boxer diventa troppo vecchio per lavorare, viene venduto a un macello, mentre agli animali si racconta che è morto serenamente in ospedale.
In the end, only one commandment remains: all animals are equal, but some animals are more equal than others. | Alla fine resta un solo comandamento: tutti gli animali sono uguali, ma alcuni sono più uguali degli altri.
In the last scene, the pigs walk on two legs and play cards with human farmers, and the animals outside the window can no longer tell which is which. | Nell'ultima scena i maiali camminano su due zampe e giocano a carte con i contadini, e gli animali fuori dalla finestra non riescono più a distinguere gli uni dagli altri.
`,
      glossary: `
Animal Farm=La fattoria degli animali (1945), Fattoria degli animali; the story=la storia; in August 1945=nell'agosto 1945; short novel=romanzo breve; a fairy story=una favola; takes place on=è ambientato in; Manor Farm=Manor Farm (fattoria padronale); owned by=di proprietà di; Mr. Jones=il signor Jones; drinks too much=beve troppo; one night=una notte; the fruits of their own work=i frutti del proprio lavoro; a few days later=pochi giorni dopo; chase Mr. Jones off the farm=cacciano il signor Jones dalla fattoria
take charge=prendono il comando; rename the place=ribattezzano il posto; Seven Commandments=sette comandamenti; the last of which=l'ultimo dei quali; all animals are equal=tutti gli animali sono uguali; at first=all'inizio; works harder than anyone=lavora più di chiunque altro; I will work harder=lavorerò di più; compete for power=si contendono il potere; full of plans=pieno di progetti; Snowball=Palla di Neve (nome del maiale); Napoleon=Napoleon (nome del maiale); proposes building a windmill=propone di costruire un mulino a vento; nine fierce dogs=nove cani feroci; secretly raised=allevato in segreto; to chase him away=per cacciarlo via
from then on=da quel momento; rules alone=governa da solo; is blamed for every problem=viene accusato di ogni problema; confess to imaginary crimes=confessano crimini immaginari; Squealer=Clarinetto (nome del maiale; letteralmente: chi strilla); clever speeches=discorsi abili; move into the farmhouse=si trasferiscono nella casa; each time=ogni volta che; break a rule=infrangono una regola; is quietly changed=viene cambiato di nascosto; too old to work=troppo vecchio per lavorare; is sold to a slaughterhouse=viene venduto a un macello; died peacefully=è morto serenamente; in the end=alla fine; more equal than others=più uguali degli altri; in the last scene=nell'ultima scena; walk on two legs=camminano su due zampe; play cards=giocano a carte; can no longer tell which is which=non riescono più a distinguere gli uni dagli altri
`,
    },
    {
      slug: 'animal-farm-meaning',
      level: 'B2',
      work: true,
      title: 'Animal Farm: What It Means',
      titleIt: 'La fattoria degli animali: che cosa significa',
      body: `
Animal Farm can be read as a simple fable, but it is also a precise allegory of the Russian Revolution and of the Soviet Union under Stalin. | La fattoria degli animali si può leggere come una semplice favola, ma è anche un'allegoria precisa della Rivoluzione russa e dell'Unione Sovietica sotto Stalin.
Old Major represents Marx and Lenin, whose ideas started the revolution, while Mr. Jones is the last Russian tsar. | Il vecchio Major rappresenta Marx e Lenin, le cui idee diedero inizio alla rivoluzione, mentre il signor Jones è l'ultimo zar di Russia.
Napoleon is Stalin, and Snowball is Trotsky, the brilliant revolutionary who was exiled and later blamed for everything that went wrong. | Napoleon è Stalin, e Palla di Neve è Trotsky, il brillante rivoluzionario che fu esiliato e poi accusato di tutto ciò che andava storto.
The dogs are the secret police, the false confessions recall Stalin's show trials of the 1930s, and Squealer is the official propaganda. | I cani sono la polizia segreta, le false confessioni ricordano i processi farsa di Stalin degli anni Trenta, e Clarinetto è la propaganda ufficiale.
Boxer, finally, stands for the working class: loyal, hard-working, and betrayed by the leaders he trusts. | Boxer, infine, rappresenta la classe operaia: fedele, instancabile e tradita dai capi di cui si fida.

When Orwell finished the book in 1944, Britain and the Soviet Union were allies against Hitler, and criticizing Stalin was considered almost unpatriotic. | Quando Orwell finì il libro, nel 1944, la Gran Bretagna e l'Unione Sovietica erano alleate contro Hitler, e criticare Stalin era considerato quasi antipatriottico.
At least four publishers rejected it, including Faber, where the poet T. S. Eliot was a director. | Almeno quattro editori lo rifiutarono, tra cui Faber, di cui il poeta T. S. Eliot era uno dei dirigenti.
It was published only after the war in Europe was over, and it was an immediate success. | Fu pubblicato solo quando la guerra in Europa era finita, ed ebbe un successo immediato.

However, the book is not only about Russia. | Tuttavia il libro non parla solo della Russia.
Its deeper subject is how revolutions are betrayed, and how power corrupts those who win it. | Il suo tema più profondo è come le rivoluzioni vengano tradite, e come il potere corrompa chi lo conquista.
Orwell also shows the role of language: the animals lose their freedom not only because of the dogs, but because they cannot read well, forget the past, and accept whatever Squealer tells them. | Orwell mostra anche il ruolo del linguaggio: gli animali perdono la libertà non solo a causa dei cani, ma perché non sanno leggere bene, dimenticano il passato e accettano qualunque cosa Clarinetto dica loro.
In a preface that was not published during his lifetime, he wrote that liberty means the right to tell people what they do not want to hear. | In una prefazione che non fu pubblicata finché era in vita, scrisse che la libertà è il diritto di dire alla gente ciò che non vuole sentirsi dire.
This is why the story still feels relevant wherever a government asks its citizens to believe slogans rather than their own eyes. | Per questo la storia sembra ancora attuale ovunque un governo chieda ai cittadini di credere agli slogan anziché ai propri occhi.
`,
      glossary: `
Animal Farm=La fattoria degli animali (1945); what it means=che cosa significa; can be read as=si può leggere come; simple fable=semplice favola; precise allegory=allegoria precisa; Russian Revolution=Rivoluzione russa; under Stalin=sotto Stalin; old Major=il vecchio Major; whose ideas=le cui idee; Mr. Jones=il signor Jones; the last Russian tsar=l'ultimo zar di Russia; Snowball=Palla di Neve (nome del maiale); Napoleon=Napoleon (nome del maiale); was exiled=fu esiliato; went wrong=andava storto; secret police=polizia segreta; false confessions=false confessioni; show trials=processi farsa; of the 1930s=degli anni Trenta; Squealer=Clarinetto (nome del maiale); official propaganda=propaganda ufficiale; stands for=rappresenta; working class=classe operaia; the leaders he trusts=i capi di cui si fida
were allies against Hitler=erano alleate contro Hitler; at least four publishers=almeno quattro editori; T. S. Eliot=T. S. Eliot (poeta anglo-americano); was over=era finita; an immediate success=un successo immediato
is not only about Russia=non parla solo della Russia; deeper subject=tema più profondo; power corrupts=il potere corrompe; those who win it=chi lo conquista; the role of language=il ruolo del linguaggio; lose their freedom=perdono la libertà; because of=a causa di; cannot read well=non sanno leggere bene; during his lifetime=finché era in vita; the right to tell people=il diritto di dire alla gente; what they do not want to hear=ciò che non vuole sentirsi dire; still feels relevant=sembra ancora attuale; rather than=anziché; their own eyes=i propri occhi
`,
    },
    {
      slug: 'nineteen-eighty-four-story',
      level: 'B2',
      work: true,
      title: 'Nineteen Eighty-Four: The Story',
      titleIt: '1984: la storia',
      body: `
Nineteen Eighty-Four, published in 1949, describes a future Britain that has become a province of Oceania, one of three superstates that are always at war. | 1984, pubblicato nel 1949, descrive una Gran Bretagna del futuro diventata una provincia dell'Oceania, uno dei tre superstati che sono sempre in guerra.
Oceania is ruled by the Party, whose leader, Big Brother, looks down from posters everywhere with the words "Big Brother is watching you." | L'Oceania è governata dal Partito, il cui capo, il Grande Fratello, guarda dall'alto da manifesti appesi ovunque, con la scritta «Il Grande Fratello ti guarda».
In every home and office there is a telescreen, a television that cannot be switched off and that also watches and listens. | In ogni casa e in ogni ufficio c'è un teleschermo, un televisore che non si può spegnere e che a sua volta osserva e ascolta.

The hero, Winston Smith, is thirty-nine years old and works at the Ministry of Truth, where his job is to rewrite old newspapers so that the past always agrees with what the Party says today. | Il protagonista, Winston Smith, ha trentanove anni e lavora al Ministero della Verità, dove il suo compito è riscrivere i vecchi giornali in modo che il passato sia sempre d'accordo con ciò che il Partito dice oggi.
Secretly, Winston hates the Party, and he begins to commit a dangerous crime: he keeps a diary. | In segreto Winston odia il Partito e comincia a commettere un crimine pericoloso: tiene un diario.
Then he falls in love with Julia, a young woman who works in the same ministry, and they meet in a small room above an antique shop, where they believe nobody can see them. | Poi si innamora di Julia, una giovane che lavora nello stesso ministero, e i due si incontrano in una stanzetta sopra un negozio di antiquariato, dove credono che nessuno possa vederli.

Winston is convinced that O'Brien, an important member of the Party, is part of a secret resistance called the Brotherhood. | Winston è convinto che O'Brien, un membro importante del Partito, faccia parte di una resistenza segreta chiamata la Confraternita.
O'Brien invites the couple to his apartment and gives them a forbidden book that explains how the Party keeps its power. | O'Brien invita la coppia nel suo appartamento e le dà un libro proibito che spiega come il Partito conserva il potere.
But it is a trap: the shop owner works for the Thought Police, a picture on the wall of their room hides a telescreen, and Winston and Julia are arrested. | Ma è una trappola: il proprietario del negozio lavora per la Psicopolizia, un quadro sul muro della loro stanza nasconde un teleschermo, e Winston e Julia vengono arrestati.

In the Ministry of Love, O'Brien himself tortures Winston for months, until he is ready to believe that two plus two makes five if the Party says so. | Nel Ministero dell'Amore è O'Brien in persona a torturare Winston per mesi, finché lui è pronto a credere che due più due fa cinque, se il Partito lo dice.
Finally he is taken to Room 101, where every prisoner faces his worst fear, and terrified of rats, Winston begs them to do it to Julia instead. | Infine viene portato nella stanza 101, dove ogni prigioniero affronta la sua paura più grande, e terrorizzato dai topi Winston li supplica di farlo a Julia al posto suo.
He is released, a broken man, and when he meets Julia again they have nothing left to say to each other. | Viene rilasciato, ormai un uomo distrutto, e quando rivede Julia non hanno più niente da dirsi.
In the last lines of the novel, Winston looks at the face of Big Brother and realizes, with tears in his eyes, that he loves him. | Nelle ultime righe del romanzo Winston guarda il volto del Grande Fratello e capisce, con le lacrime agli occhi, di amarlo.
`,
      glossary: `
Nineteen Eighty-Four=1984 (il romanzo); the story=la storia; a future Britain=una Gran Bretagna del futuro; a province of Oceania=una provincia dell'Oceania; three superstates=tre superstati; always at war=sempre in guerra; is ruled by=è governata da; the Party=il Partito; Big Brother=il Grande Fratello; looks down=guarda dall'alto; Big Brother is watching you=il Grande Fratello ti guarda; cannot be switched off=non si può spegnere
the hero=il protagonista; Winston Smith=Winston Smith (il protagonista); is thirty-nine years old=ha trentanove anni; the Ministry of Truth=il Ministero della Verità; so that=in modo che; agrees with=sia d'accordo con; commit a dangerous crime=commettere un crimine pericoloso; keeps a diary=tiene un diario; falls in love with=si innamora di; antique shop=negozio di antiquariato
is convinced that=è convinto che; is part of=fa parte di; secret resistance=resistenza segreta; the Brotherhood=la Confraternita; forbidden book=libro proibito; keeps its power=conserva il potere; it is a trap=è una trappola; shop owner=proprietario del negozio; the Thought Police=la Psicopolizia
the Ministry of Love=il Ministero dell'Amore; O'Brien himself=O'Brien in persona; for months=per mesi; two plus two makes five=due più due fa cinque; if the Party says so=se il Partito lo dice; Room 101=la stanza 101; worst fear=paura più grande; terrified of rats=terrorizzato dai topi; begs them=li supplica; instead=al posto suo; a broken man=un uomo distrutto; meets Julia again=rivede Julia; nothing left to say to each other=più niente da dirsi; in the last lines=nelle ultime righe; with tears in his eyes=con le lacrime agli occhi
`,
    },
    {
      slug: 'nineteen-eighty-four-meaning',
      level: 'B2',
      work: true,
      title: 'Nineteen Eighty-Four: What It Means',
      titleIt: '1984: che cosa significa',
      body: `
Nineteen Eighty-Four is not a prediction of the future so much as a warning about the present. | 1984 non è tanto una previsione del futuro quanto un avvertimento sul presente.
Orwell wanted to show where the logic of totalitarianism leads if nobody stops it, and he insisted that it could happen anywhere, including in Britain. | Orwell voleva mostrare dove porta la logica del totalitarismo se nessuno la ferma, e insisteva che poteva succedere ovunque, anche in Gran Bretagna.

The novel's most original idea is that a perfect dictatorship controls reality itself. | L'idea più originale del romanzo è che una dittatura perfetta controlla la realtà stessa.
The Party's slogans, "War is peace, freedom is slavery, ignorance is strength," are absurd on purpose, because the citizens must learn to accept contradictions without noticing them. | Gli slogan del Partito, «La guerra è pace, la libertà è schiavitù, l'ignoranza è forza», sono assurdi di proposito, perché i cittadini devono imparare ad accettare le contraddizioni senza accorgersene.
Orwell calls this ability doublethink: holding two opposite beliefs at the same time and believing both. | Orwell chiama questa capacità bipensiero: tenere in mente due convinzioni opposte allo stesso tempo e crederle entrambe.
Even the names of the ministries are lies: the Ministry of Peace organizes war, and the Ministry of Love is a prison where people are tortured. | Perfino i nomi dei ministeri sono menzogne: il Ministero della Pace organizza la guerra, e il Ministero dell'Amore è una prigione in cui si tortura.

Language is another weapon. | Il linguaggio è un'altra arma.
The Party is creating Newspeak, a new form of English with fewer words every year, so that rebellious thoughts will become literally impossible to express. | Il Partito sta creando la neolingua, una nuova forma di inglese con meno parole ogni anno, in modo che i pensieri ribelli diventino letteralmente impossibili da esprimere.
In this world, the only free space is the inside of a person's head, and the purpose of the torture is to conquer that space too. | In questo mondo l'unico spazio libero è l'interno della testa di una persona, e lo scopo della tortura è conquistare anche quello.
O'Brien explains that the Party does not want power to make people happy, but simply for its own sake. | O'Brien spiega che il Partito non vuole il potere per rendere felici le persone, ma semplicemente per il potere stesso.

The book is dark, but some readers find a small sign of hope in its appendix, which describes Newspeak in the past tense, as if the regime had ended. | Il libro è cupo, ma alcuni lettori trovano un piccolo segno di speranza nell'appendice, che descrive la neolingua al passato, come se il regime fosse finito.
Words from the novel, such as Big Brother, thought police, and doublethink, have entered everyday language. | Parole del romanzo come Grande Fratello, psicopolizia e bipensiero sono entrate nel linguaggio di tutti i giorni.
Whenever governments spy on citizens or rewrite history, people still reach for this book to explain what is happening. | Ogni volta che i governi spiano i cittadini o riscrivono la storia, si torna ancora a questo libro per spiegare quello che sta succedendo.
`,
      glossary: `
Nineteen Eighty-Four=1984 (il romanzo); what it means=che cosa significa; not a prediction of the future so much as a warning about the present=non tanto una previsione del futuro quanto un avvertimento sul presente; the logic of totalitarianism=la logica del totalitarismo; including in Britain=anche in Gran Bretagna
the novel's most original idea=l'idea più originale del romanzo; reality itself=la realtà stessa; the Party's slogans=gli slogan del Partito; war is peace=la guerra è pace; freedom is slavery=la libertà è schiavitù; ignorance is strength=l'ignoranza è forza; on purpose=di proposito; without noticing them=senza accorgersene; at the same time=allo stesso tempo; even the names of the ministries=perfino i nomi dei ministeri; the Ministry of Peace=il Ministero della Pace; the Ministry of Love=il Ministero dell'Amore; doublethink=bipensiero
another weapon=un'altra arma; Newspeak=neolingua; a new form of English=una nuova forma di inglese; fewer words every year=meno parole ogni anno; rebellious thoughts=pensieri ribelli; impossible to express=impossibili da esprimere; the only free space=l'unico spazio libero; a person's head=la testa di una persona; the purpose of the torture=lo scopo della tortura; for its own sake=per il potere stesso (fine a se stesso)
a small sign of hope=un piccolo segno di speranza; in the past tense=al passato; as if the regime had ended=come se il regime fosse finito; Big Brother=il Grande Fratello; thought police=psicopolizia; have entered everyday language=sono entrate nel linguaggio di tutti i giorni; spy on citizens=spiano i cittadini; rewrite history=riscrivono la storia; reach for this book=si torna a questo libro; what is happening=quello che sta succedendo
`,
    },
    {
      slug: 'politics-language',
      level: 'B2',
      work: true,
      title: 'Politics and the English Language',
      titleIt: 'La politica e la lingua inglese',
      body: `
Politics and the English Language, published in 1946, is Orwell's most famous essay and is still read in schools and newsrooms all over the world. | La politica e la lingua inglese, pubblicato nel 1946, è il saggio più famoso di Orwell e si legge ancora nelle scuole e nelle redazioni di tutto il mondo.
Its starting point is simple: most political writing in English, he says, is bad, full of tired phrases, vague words, and long sentences that sound important but mean very little. | Il punto di partenza è semplice: secondo lui la maggior parte della scrittura politica in inglese è brutta, piena di frasi fatte, parole vaghe e frasi lunghe che sembrano importanti ma significano pochissimo.

Orwell argues that this is not just a question of style. | Orwell sostiene che non è solo una questione di stile.
Bad language and bad politics feed each other: careless writing makes foolish thoughts easier, and foolish thoughts produce even worse writing. | Il linguaggio scadente e la politica scadente si alimentano a vicenda: una scrittura trascurata rende più facili i pensieri sciocchi, e i pensieri sciocchi producono una scrittura ancora peggiore.
Above all, vague language is useful to anyone who needs to defend the indefensible. | Soprattutto, il linguaggio vago è utile a chiunque debba difendere l'indifendibile.
If villages are bombed and their inhabitants driven out, it is easier to call it "pacification" than to describe what really happens. | Se dei villaggi vengono bombardati e gli abitanti cacciati, è più facile chiamarlo «pacificazione» che descrivere ciò che succede davvero.
Abstract words create a kind of fog that hides the suffering of real people. | Le parole astratte creano una specie di nebbia che nasconde la sofferenza delle persone reali.

At the end of the essay, Orwell offers six practical rules for writers. | Alla fine del saggio Orwell propone sei regole pratiche per chi scrive.
Never use a metaphor that you are used to seeing in print, and never use a long word where a short one will do. | Non usare mai una metafora che sei abituato a vedere stampata, e non usare mai una parola lunga quando ne basta una corta.
If it is possible to cut a word out, always cut it out, and never use the passive when you can use the active. | Se è possibile eliminare una parola, eliminala sempre, e non usare mai il passivo quando puoi usare l'attivo.
Avoid foreign phrases and technical jargon if there is an everyday English equivalent. | Evita le espressioni straniere e il gergo tecnico se esiste un equivalente nell'inglese di tutti i giorni.
The last rule is the wisest: break any of these rules sooner than say anything outright barbarous. | L'ultima regola è la più saggia: infrangi una qualsiasi di queste regole piuttosto che dire qualcosa di decisamente barbaro.

For Orwell, clear writing was a moral duty, because it forces us to know what we really think and makes lies harder to hide. | Per Orwell scrivere in modo chiaro era un dovere morale, perché ci costringe a sapere che cosa pensiamo davvero e rende più difficile nascondere le menzogne.
`,
      glossary: `
Politics and the English Language=La politica e la lingua inglese (saggio, 1946); English Language=lingua inglese; Orwell's most famous essay=il saggio più famoso di Orwell; all over the world=in tutto il mondo; starting point=punto di partenza; political writing=scrittura politica; tired phrases=frasi fatte; vague words=parole vaghe; sound important=sembrano importanti; mean very little=significano pochissimo
not just a question of style=non solo una questione di stile; feed each other=si alimentano a vicenda; careless writing=scrittura trascurata; foolish thoughts=pensieri sciocchi; even worse=ancora peggiore; above all=soprattutto; defend the indefensible=difendere l'indifendibile; driven out=cacciati; what really happens=ciò che succede davvero; abstract words=parole astratte; a kind of fog=una specie di nebbia; real people=persone reali
at the end of the essay=alla fine del saggio; six practical rules=sei regole pratiche; you are used to seeing=sei abituato a vedere; in print=stampata; a short one will do=ne basta una corta; cut a word out=eliminare una parola; cut it out=eliminala; foreign phrases=espressioni straniere; technical jargon=gergo tecnico; everyday English equivalent=equivalente nell'inglese di tutti i giorni; break any of these rules=infrangi una qualsiasi di queste regole; sooner than=piuttosto che; outright barbarous=decisamente barbaro
clear writing=scrivere in modo chiaro; moral duty=dovere morale; forces us=ci costringe; what we really think=che cosa pensiamo davvero; harder to hide=più difficile nascondere
`,
    },
  ]),
};
