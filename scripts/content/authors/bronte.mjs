// Charlotte Brontë: vita, famiglia e spiegazione delle opere principali, tutti testi scritti da noi
// (livello B2), con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Charlotte=Charlotte (nome); Brontë=Brontë (cognome); Brontës=le Brontë (la famiglia); Charlotte's=di Charlotte
Acton=Acton (pseudonimo di Anne); Adèle=Adèle (nome); Agnes=Agnes (nome); Angria=Angria (regno immaginario); Anne=Anne (nome); Arthur=Arthur (nome); Atlantic=Atlantico; Beck=Beck (cognome); Belgium=Belgio; Bell=Bell (cognome, pseudonimo); Bertha=Bertha (nome); Bertha's=di Bertha; Branwell=Branwell (nome); Brocklehurst=Brocklehurst (cognome); Brontë's=di Brontë; Brussels=Bruxelles; Burns=Burns (cognome); Constantin=Constantin (nome); Currer=Currer (pseudonimo di Charlotte); Eliot=Eliot (George Eliot: pseudonimo); Elizabeth=Elizabeth (nome); Ellis=Ellis (pseudonimo di Emily); Emanuel=Emanuel (cognome); Emily=Emily (nome); Eyre=Eyre (cognome); Gaskell=Gaskell (cognome); George=George (nome); Grey=Grey (cognome); Hall=Hall (casa signorile); Haworth=Haworth (paese dello Yorkshire); Heights=alture (Wuthering Heights: Cime tempestose); Helen=Helen (nome); Héger=Héger (cognome); India=India; Indies=Indie; Ireland=Irlanda; Jamaica=Giamaica; Jane=Jane (nome); Jane's=di Jane; Jean=Jean (nome); John=John (nome); Lowood=Lowood (la scuola del romanzo); Lucy=Lucy (nome); Lucy's=di Lucy; Madame=Madame (signora, in francese); Maria=Maria (nome); Mason=Mason (cognome); Nicholls=Nicholls (cognome); Patrick=Patrick (nome); Paul=Paul (nome); Paul's=di Paul; Reed=Reed (cognome); Rhys=Rhys (cognome); Rivers=Rivers (cognome); Rochester=Rochester (cognome); Rochester's=di Rochester; Sargasso=dei Sargassi (mare); Shirley=Shirley (romanzo, 1849); Snowe=Snowe (cognome); St=St. (Saint, santo; qui nome proprio); Tenant=inquilina (The Tenant of Wildfell Hall); thirty-eight=trentotto; thirty-one=trentuno; Thornfield=Thornfield (la casa di Rochester); Thornton=Thornton (villaggio dello Yorkshire); Villette=Villette (cittadina immaginaria); Wildfell=Wildfell (nome della casa); Wuthering=tempestoso (dialetto dello Yorkshire); Yorkshire=Yorkshire (contea inglese)
`;

export default {
  author: {
    slug: 'bronte',
    name: 'Charlotte Brontë',
    born: 1816,
    died: 1855,
    country: 'Inghilterra',
    summary: "Romanziera vittoriana: con Jane Eyre diede voce a una donna povera e indipendente che rivendica di valere quanto un uomo.",
    voice: 'en-GB-Wavenet-C',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Charlotte Brontë',
      titleIt: 'La vita di Charlotte Brontë',
      body: `
Charlotte Brontë was born on April 21, 1816, in Thornton, a village in Yorkshire, in the north of England. | Charlotte Brontë nacque il 21 aprile 1816 a Thornton, un villaggio dello Yorkshire, nel nord dell'Inghilterra.
Her father, Patrick, was a clergyman from a poor family in Ireland, and in 1820 he became the minister of Haworth, a small town on the edge of the wild moors. | Il padre, Patrick, era un ecclesiastico di famiglia povera irlandese, e nel 1820 diventò pastore di Haworth, una cittadina ai margini delle brughiere selvagge.
The next year her mother died of cancer, leaving six young children. | L'anno seguente la madre morì di cancro, lasciando sei figli piccoli.

In 1824 Charlotte and three of her sisters were sent to a cheap boarding school for the daughters of clergymen, where the food was bad and the discipline harsh. | Nel 1824 Charlotte e tre sorelle furono mandate in un collegio economico per le figlie degli ecclesiastici, dove il cibo era cattivo e la disciplina dura.
The two oldest girls, Maria and Elizabeth, fell ill with tuberculosis and died the following year, and Charlotte never forgot it. | Le due più grandi, Maria ed Elizabeth, si ammalarono di tubercolosi e morirono l'anno seguente, e Charlotte non lo dimenticò mai.
She later used that school as the model for Lowood, the terrible school in Jane Eyre. | Più tardi usò quella scuola come modello per Lowood, la terribile scuola di Jane Eyre.

As a young woman Charlotte worked as a teacher and as a governess in rich families, jobs she found lonely and humiliating. | Da giovane Charlotte lavorò come insegnante e come istitutrice in famiglie ricche, lavori che trovava solitari e umilianti.
In 1842 she went to Brussels with her sister Emily to study French, hoping to open a school of their own. | Nel 1842 andò a Bruxelles con la sorella Emily per studiare il francese, sperando di aprire una scuola tutta loro.
There she fell deeply in love with her teacher, Constantin Héger, a married man, and the painful experience later inspired two of her novels. | Lì si innamorò profondamente del suo insegnante, Constantin Héger, un uomo sposato, e quella dolorosa esperienza ispirò più tardi due dei suoi romanzi.

In 1847 Jane Eyre was published under the male name Currer Bell and became an immediate success. | Nel 1847 Jane Eyre fu pubblicato con il nome maschile di Currer Bell ed ebbe un successo immediato.
But her happiness did not last: within nine months, between 1848 and 1849, her brother Branwell and her sisters Emily and Anne all died. | Ma la sua felicità non durò: in nove mesi, tra il 1848 e il 1849, morirono il fratello Branwell e le sorelle Emily e Anne.
Charlotte was left alone with her old father, and she continued to write, publishing Shirley in 1849 and Villette in 1853. | Charlotte rimase sola con il vecchio padre, e continuò a scrivere, pubblicando Shirley nel 1849 e Villette nel 1853.
She became famous in London literary circles and a friend of the novelist Elizabeth Gaskell, who later wrote her biography. | Diventò famosa negli ambienti letterari di Londra e amica della romanziera Elizabeth Gaskell, che più tardi scrisse la sua biografia.
In 1854 she married her father's assistant, Arthur Bell Nicholls, but she fell ill during her pregnancy and died on March 31, 1855, at the age of thirty-eight. | Nel 1854 sposò l'assistente del padre, Arthur Bell Nicholls, ma si ammalò durante la gravidanza e morì il 31 marzo 1855, a trentotto anni.
`,
      glossary: `
last=durare
the life of Charlotte Brontë=la vita di Charlotte Brontë; on April 21, 1816=il 21 aprile 1816; a village in Yorkshire=un villaggio dello Yorkshire; in the north of England=nel nord dell'Inghilterra; a clergyman from a poor family=un ecclesiastico di famiglia povera; became the minister=diventò pastore; on the edge of the wild moors=ai margini delle brughiere selvagge; the next year=l'anno seguente; died of cancer=morì di cancro; six young children=sei figli piccoli
three of her sisters=tre sorelle; a cheap boarding school=un collegio economico; the daughters of clergymen=le figlie degli ecclesiastici; the discipline harsh=la disciplina dura; the two oldest girls=le due più grandi; fell ill with tuberculosis=si ammalarono di tubercolosi; the following year=l'anno seguente; never forgot it=non lo dimenticò mai; as the model for=come modello per; Jane Eyre=Jane Eyre (romanzo, 1847)
as a young woman=da giovane; as a governess=come istitutrice; lonely and humiliating=solitari e umilianti; her sister Emily=la sorella Emily; to study French=per studiare il francese; a school of their own=una scuola tutta loro; fell deeply in love with=si innamorò profondamente di; Constantin Héger=Constantin Héger (insegnante belga); a married man=un uomo sposato; the painful experience=quella dolorosa esperienza
under the male name Currer Bell=con il nome maschile di Currer Bell; an immediate success=un successo immediato; did not last=non durò; within nine months=in nove mesi; her brother Branwell=il fratello Branwell; was left alone=rimase sola; her old father=il vecchio padre; London literary circles=gli ambienti letterari di Londra; the novelist Elizabeth Gaskell=la romanziera Elizabeth Gaskell; her biography=la sua biografia; her father's assistant=l'assistente del padre; Arthur Bell Nicholls=Arthur Bell Nicholls (marito di Charlotte); during her pregnancy=durante la gravidanza; on March 31, 1855=il 31 marzo 1855; at the age of thirty-eight=a trentotto anni
`,
    },
    {
      slug: 'family',
      level: 'B2',
      title: 'The Brontë Family',
      titleIt: 'La famiglia Brontë',
      body: `
The Brontës are one of the most extraordinary families in the history of literature. | I Brontë sono una delle famiglie più straordinarie della storia della letteratura.
In a small house in a remote Yorkshire village, three sisters wrote novels that are still read all over the world. | In una piccola casa di un villaggio isolato dello Yorkshire, tre sorelle scrissero romanzi che si leggono ancora in tutto il mondo.
Charlotte wrote Jane Eyre, Emily wrote Wuthering Heights, and Anne, the youngest, wrote Agnes Grey and The Tenant of Wildfell Hall. | Charlotte scrisse Jane Eyre, Emily scrisse Cime tempestose e Anne, la più giovane, scrisse Agnes Grey e La signora di Wildfell Hall.

Their house, the parsonage of Haworth, stood next to a church and a crowded graveyard, with the open moors behind it. | La loro casa, la canonica di Haworth, sorgeva accanto a una chiesa e a un cimitero affollato, con le brughiere aperte alle spalle.
The children had few friends and spent much of their time reading, walking on the moors, and inventing stories. | I bambini avevano pochi amici e passavano gran parte del tempo a leggere, a camminare nella brughiera e a inventare storie.
In 1826 their father brought home a box of twelve wooden toy soldiers for their brother Branwell, and the children gave each soldier a name and a personality. | Nel 1826 il padre portò a casa una scatola di dodici soldatini di legno per il fratello Branwell, e i bambini diedero a ogni soldato un nome e una personalità.
From this game grew imaginary kingdoms with their own history, politics, and wars. | Da questo gioco nacquero regni immaginari con la loro storia, la loro politica e le loro guerre.
Charlotte and Branwell created the kingdom of Angria, while Emily and Anne created Gondal, and they wrote hundreds of pages about them in tiny books, with handwriting so small that it can hardly be read without a magnifying glass. | Charlotte e Branwell crearono il regno di Angria, mentre Emily e Anne crearono Gondal, e scrissero centinaia di pagine su di essi in libretti minuscoli, con una calligrafia così piccola da potersi leggere a fatica senza una lente d'ingrandimento.

Branwell was considered the genius of the family, but he failed as a painter and as a poet, became addicted to alcohol and opium, and died at thirty-one. | Branwell era considerato il genio della famiglia, ma fallì come pittore e come poeta, diventò dipendente dall'alcol e dall'oppio, e morì a trentun anni.
In 1846 the three sisters published a book of poems under the names Currer, Ellis, and Acton Bell, which kept their initials but hid the fact that they were women. | Nel 1846 le tre sorelle pubblicarono un libro di poesie con i nomi di Currer, Ellis e Acton Bell, che mantenevano le loro iniziali ma nascondevano il fatto che fossero donne.
Charlotte later explained that they did not want to be judged differently because of their sex. | Charlotte spiegò più tardi che non volevano essere giudicate in modo diverso a causa del loro sesso.
The book sold only two copies, but the next year all three sisters published their first novels. | Il libro vendette solo due copie, ma l'anno seguente tutte e tre le sorelle pubblicarono i loro primi romanzi.

Today the parsonage is a museum, visited by thousands of people every year, and the moors around it are still known as Brontë Country. | Oggi la canonica è un museo, visitato ogni anno da migliaia di persone, e le brughiere che la circondano sono ancora conosciute come la terra delle Brontë.
`,
      glossary: `
the Brontë family=la famiglia Brontë; the most extraordinary families=le famiglie più straordinarie; the history of literature=la storia della letteratura; a remote Yorkshire village=un villaggio isolato dello Yorkshire; all over the world=in tutto il mondo; Jane Eyre=Jane Eyre (romanzo, 1847); Wuthering Heights=Cime tempestose (romanzo di Emily, 1847); the youngest=la più giovane; Agnes Grey=Agnes Grey (romanzo di Anne, 1847); The Tenant of Wildfell Hall=La signora di Wildfell Hall (romanzo di Anne, 1848)
the parsonage of Haworth=la canonica di Haworth; stood next to=sorgeva accanto a; a crowded graveyard=un cimitero affollato; the open moors=le brughiere aperte; behind it=alle spalle; few friends=pochi amici; much of their time=gran parte del tempo; inventing stories=inventare storie; brought home=portò a casa; a box of twelve wooden toy soldiers=una scatola di dodici soldatini di legno; gave each soldier a name=diedero a ogni soldato un nome; from this game grew=da questo gioco nacquero; imaginary kingdoms=regni immaginari; their own history=la loro storia; the kingdom of Angria=il regno di Angria; Gondal=Gondal (regno immaginario); hundreds of pages=centinaia di pagine; tiny books=libretti minuscoli; handwriting so small=una calligrafia così piccola; can hardly be read=si può leggere a fatica; a magnifying glass=una lente d'ingrandimento
the genius of the family=il genio della famiglia; failed as a painter=fallì come pittore; became addicted to=diventò dipendente da; alcohol and opium=l'alcol e l'oppio; at thirty-one=a trentun anni; a book of poems=un libro di poesie; Currer, Ellis, and Acton Bell=Currer, Ellis e Acton Bell (pseudonimi); kept their initials=mantenevano le loro iniziali; hid the fact=nascondevano il fatto; be judged differently=essere giudicate in modo diverso; because of their sex=a causa del loro sesso; sold only two copies=vendette solo due copie; the next year=l'anno seguente; all three sisters=tutte e tre le sorelle; their first novels=i loro primi romanzi
is a museum=è un museo; thousands of people=migliaia di persone; every year=ogni anno; are still known as=sono ancora conosciute come; Brontë Country=la terra delle Brontë
`,
    },
    {
      slug: 'jane-eyre-story',
      level: 'B2',
      work: true,
      title: 'Jane Eyre: The Story',
      titleIt: 'Jane Eyre: la storia',
      body: `
Jane Eyre, published in October 1847, is told in the first person by its heroine, a poor and plain orphan girl. | Jane Eyre, pubblicato nell'ottobre 1847, è raccontato in prima persona dalla sua eroina, un'orfana povera e senza bellezza.
At the beginning, ten-year-old Jane lives with her rich aunt, Mrs. Reed, who dislikes her, and with three cousins who bully her. | All'inizio Jane, che ha dieci anni, vive con la zia ricca, la signora Reed, che non la sopporta, e con tre cugini che la tormentano.
After she fights back, she is locked in the frightening red room, where her uncle died, and she faints from terror. | Dopo che lei si ribella, viene chiusa nella spaventosa stanza rossa, dove era morto lo zio, e sviene dal terrore.

Mrs. Reed then sends her to Lowood, a charity school run by a cruel and hypocritical clergyman, Mr. Brocklehurst. | La signora Reed la manda poi a Lowood, una scuola di carità diretta da un ecclesiastico crudele e ipocrita, il signor Brocklehurst.
The girls are cold and hungry, many of them die in an epidemic, and Jane's best friend, the gentle and religious Helen Burns, dies of tuberculosis in her arms. | Le ragazze patiscono il freddo e la fame, molte muoiono durante un'epidemia, e la migliore amica di Jane, la mite e religiosa Helen Burns, muore di tubercolosi tra le sue braccia.
Jane stays at Lowood for eight years, first as a pupil and then as a teacher. | Jane resta a Lowood otto anni, prima come allieva e poi come insegnante.

At eighteen she becomes the governess of a little French girl, Adèle, at Thornfield Hall, a large house owned by Mr. Rochester. | A diciotto anni diventa l'istitutrice di una bambina francese, Adèle, a Thornfield Hall, una grande casa di proprietà del signor Rochester.
Rochester is moody, sarcastic, and much older than Jane, but they enjoy long conversations and slowly fall in love. | Rochester è lunatico, sarcastico e molto più vecchio di Jane, ma i due amano fare lunghe conversazioni e a poco a poco si innamorano.
Strange things happen in the house: Jane hears a mysterious laugh at night, and one night she saves Rochester from a fire in his bedroom. | In casa accadono cose strane: Jane sente di notte una risata misteriosa, e una notte salva Rochester da un incendio nella sua camera.
Rochester asks her to marry him, but during the wedding a stranger reveals that Rochester already has a wife, Bertha Mason, who is mentally ill and has been locked in the attic for years. | Rochester le chiede di sposarlo, ma durante le nozze uno sconosciuto rivela che Rochester ha già una moglie, Bertha Mason, malata di mente e chiusa da anni nella soffitta.

Although she still loves him, Jane refuses to become his mistress and leaves Thornfield secretly, with almost no money. | Anche se lo ama ancora, Jane rifiuta di diventare la sua amante e lascia Thornfield di nascosto, quasi senza soldi.
After days of hunger, she is taken in by a clergyman, St. John Rivers, and his two sisters, who turn out to be her cousins, and she inherits a fortune from an uncle. | Dopo giorni di fame viene accolta da un ecclesiastico, St. John Rivers, e dalle sue due sorelle, che si rivelano sue cugine, ed eredita una fortuna da uno zio.
St. John asks her to marry him and go with him to India as a missionary, but Jane knows that he does not love her. | St. John le chiede di sposarlo e di andare con lui in India come missionaria, ma Jane sa che lui non la ama.
One night she seems to hear Rochester's voice calling her name, and she returns to Thornfield. | Una notte le sembra di sentire la voce di Rochester che la chiama per nome, e torna a Thornfield.
She finds the house burned down: Bertha set it on fire and died, and Rochester lost his sight and one hand trying to save her. | Trova la casa distrutta da un incendio: Bertha le ha dato fuoco ed è morta, e Rochester ha perso la vista e una mano cercando di salvarla.
The last chapter opens with one of the most famous sentences in English literature: "Reader, I married him." | L'ultimo capitolo si apre con una delle frasi più famose della letteratura inglese: «Lettore, l'ho sposato».
`,
      glossary: `
run=diretta; turn=rivelarsi; turn out=si rivelano; plain=senza bellezza
Jane Eyre=Jane Eyre (romanzo, 1847); the story=la storia; in October 1847=nell'ottobre 1847; in the first person=in prima persona; its heroine=la sua eroina; a poor and plain orphan girl=un'orfana povera e senza bellezza; at the beginning=all'inizio; ten-year-old Jane=Jane, che ha dieci anni; her rich aunt=la zia ricca; Mrs. Reed=la signora Reed; dislikes her=non la sopporta; three cousins=tre cugini; bully her=la tormentano; fights back=si ribella; is locked in=viene chiusa in; the red room=la stanza rossa; her uncle=lo zio; faints from terror=sviene dal terrore
a charity school=una scuola di carità; run by=diretta da; cruel and hypocritical=crudele e ipocrita; Mr. Brocklehurst=il signor Brocklehurst; cold and hungry=patiscono il freddo e la fame; dies of tuberculosis in her arms=muore di tubercolosi tra le sue braccia; in an epidemic=durante un'epidemia; Jane's best friend=la migliore amica di Jane; Helen Burns=Helen Burns (amica di Jane); for eight years=otto anni; first as a pupil=prima come allieva
at eighteen=a diciotto anni; the governess=l'istitutrice; a little French girl=una bambina francese; Thornfield Hall=Thornfield Hall (la casa di Rochester); owned by=di proprietà di; Mr. Rochester=il signor Rochester; moody=lunatico; sarcastic=sarcastico; much older than Jane=molto più vecchio di Jane; fall in love=si innamorano; strange things happen=accadono cose strane; a mysterious laugh=una risata misteriosa; one night=una notte; a fire in his bedroom=un incendio nella sua camera; asks her to marry him=le chiede di sposarlo; during the wedding=durante le nozze; a stranger reveals=uno sconosciuto rivela; Bertha Mason=Bertha Mason (moglie di Rochester); mentally ill=malata di mente; in the attic=nella soffitta; for years=da anni
his mistress=la sua amante; with almost no money=quasi senza soldi; after days of hunger=dopo giorni di fame; is taken in by=viene accolta da; St. John Rivers=St. John Rivers (pastore, cugino di Jane); turn out to be=si rivelano; inherits a fortune=eredita una fortuna; as a missionary=come missionaria; Rochester's voice=la voce di Rochester; calling her name=che la chiama per nome; burned down=distrutta da un incendio; set it on fire=le ha dato fuoco; lost his sight=ha perso la vista; one hand=una mano; the last chapter=l'ultimo capitolo; the most famous sentences=le frasi più famose; Reader, I married him=Lettore, l'ho sposato
`,
    },
    {
      slug: 'jane-eyre-meaning',
      level: 'B2',
      work: true,
      title: 'Jane Eyre: What It Means',
      titleIt: 'Jane Eyre: che cosa significa',
      body: `
When Jane Eyre appeared, readers were amazed by the power of its voice. | Quando uscì Jane Eyre, i lettori rimasero colpiti dalla forza della sua voce.
Victorian novels usually told the stories of beautiful, rich heroines, but Jane is poor, plain, and small, and she speaks to the reader with a passion and honesty that were new in English fiction. | I romanzi vittoriani raccontavano di solito le storie di eroine belle e ricche, ma Jane è povera, senza bellezza e piccola, e parla al lettore con una passione e una sincerità nuove nella narrativa inglese.
The subtitle of the book, An Autobiography, made many people believe that it was a true story. | Il sottotitolo del libro, Un'autobiografia, fece credere a molti che fosse una storia vera.

The central theme of the novel is independence. | Il tema centrale del romanzo è l'indipendenza.
Throughout her life, Jane must resist people who want to control her: Mrs. Reed, Mr. Brocklehurst, Rochester, and finally St. John. | Per tutta la vita Jane deve resistere a persone che vogliono controllarla: la signora Reed, il signor Brocklehurst, Rochester e infine St. John.
In a famous scene, she tells Rochester that she is not a bird and that no net can trap her, because she is a free human being with an independent will. | In una scena famosa dice a Rochester di non essere un uccello e che nessuna rete può intrappolarla, perché è un essere umano libero con una volontà indipendente.
She also tells him that, although she is poor and plain, her soul is equal to his. | Gli dice anche che, pur essendo povera e senza bellezza, la sua anima vale quanto la sua.
In another passage, she complains that women feel just as men feel and need to use their talents, but are expected to limit themselves to making puddings and knitting stockings. | In un altro passo si lamenta che le donne sentono esattamente come gli uomini e hanno bisogno di usare i loro talenti, ma ci si aspetta che si limitino a preparare dolci e a lavorare a maglia.
For this reason, the novel has often been read as an early feminist work. | Per questo il romanzo è stato spesso letto come un'opera femminista ante litteram.

Jane is also torn between passion and principle. | Jane è anche divisa tra la passione e i principi.
She loves Rochester deeply, but she leaves him because staying would mean losing her self-respect. | Ama profondamente Rochester, ma lo lascia perché restare significherebbe perdere il rispetto di sé.
On the other hand, she refuses St. John because a marriage based only on duty would destroy her heart. | D'altra parte rifiuta St. John perché un matrimonio basato solo sul dovere le distruggerebbe il cuore.
She returns to Rochester only when they can meet as equals: she is now independent and rich, and he has been humbled by suffering. | Torna da Rochester solo quando possono incontrarsi alla pari: lei ora è indipendente e ricca, e lui è stato reso umile dalla sofferenza.

Modern readers have also paid attention to Bertha, the woman in the attic, who is described almost as an animal. | I lettori moderni hanno prestato attenzione anche a Bertha, la donna nella soffitta, descritta quasi come un animale.
In 1966 the Caribbean writer Jean Rhys published Wide Sargasso Sea, which tells Bertha's story from her point of view, as a woman from Jamaica who was married for her money and slowly destroyed. | Nel 1966 la scrittrice caraibica Jean Rhys pubblicò Il grande mare dei sargassi, che racconta la storia di Bertha dal suo punto di vista, come una donna giamaicana sposata per i suoi soldi e distrutta a poco a poco.
For many critics, Bertha represents the anger that Victorian society forced women to hide. | Per molti critici Bertha rappresenta la rabbia che la società vittoriana costringeva le donne a nascondere.
`,
      glossary: `
plain=senza bellezza; will=volontà
Jane Eyre=Jane Eyre (romanzo, 1847); what it means=che cosa significa; were amazed by=rimasero colpiti da; the power of its voice=la forza della sua voce; Victorian novels=i romanzi vittoriani; beautiful, rich heroines=eroine belle e ricche; poor, plain, and small=povera, senza bellezza e piccola; a passion and honesty=una passione e una sincerità; English fiction=narrativa inglese; the subtitle of the book=il sottotitolo del libro; An Autobiography=Un'autobiografia; a true story=una storia vera
the central theme=il tema centrale; throughout her life=per tutta la vita; resist people=resistere a persone; Mrs. Reed=la signora Reed; Mr. Brocklehurst=il signor Brocklehurst; St. John=St. John (cugino di Jane); in a famous scene=in una scena famosa; she is not a bird=non è un uccello; no net can trap her=nessuna rete può intrappolarla; a free human being=un essere umano libero; an independent will=una volontà indipendente; is equal to his=vale quanto la sua; in another passage=in un altro passo; just as men feel=esattamente come gli uomini; use their talents=usare i loro talenti; are expected to=ci si aspetta che; limit themselves to=si limitino a; making puddings=preparare dolci; knitting stockings=lavorare a maglia (letteralmente: fare calze); for this reason=per questo; an early feminist work=un'opera femminista ante litteram
is torn between=è divisa tra; passion and principle=la passione e i principi; would mean losing=significherebbe perdere; her self-respect=il rispetto di sé; on the other hand=d'altra parte; based only on duty=basato solo sul dovere; would destroy her heart=le distruggerebbe il cuore; meet as equals=incontrarsi alla pari; has been humbled by suffering=è stato reso umile dalla sofferenza
modern readers=i lettori moderni; paid attention to=prestato attenzione a; the woman in the attic=la donna nella soffitta; almost as an animal=quasi come un animale; the Caribbean writer Jean Rhys=la scrittrice caraibica Jean Rhys; Wide Sargasso Sea=Il grande mare dei sargassi (romanzo, 1966); Bertha's story=la storia di Bertha; from her point of view=dal suo punto di vista; a woman from Jamaica=una donna giamaicana; was married for her money=sposata per i suoi soldi; slowly destroyed=distrutta a poco a poco; Victorian society=la società vittoriana; forced women to hide=costringeva le donne a nascondere
`,
    },
    {
      slug: 'villette',
      level: 'B2',
      work: true,
      title: 'Villette',
      titleIt: 'Villette',
      body: `
Villette, published in 1853, was Charlotte Brontë's last completed novel, and many critics consider it her masterpiece. | Villette, pubblicato nel 1853, fu l'ultimo romanzo completato di Charlotte Brontë, e molti critici lo considerano il suo capolavoro.
It is based on her own experience in Brussels, and it is darker and more complex than Jane Eyre. | Si basa sulla sua esperienza a Bruxelles, ed è più cupo e più complesso di Jane Eyre.
The novelist George Eliot, who admired it greatly, wrote that it was a still more wonderful book than Jane Eyre. | La scrittrice George Eliot, che lo ammirava molto, scrisse che era un libro ancora più straordinario di Jane Eyre.

The narrator, Lucy Snowe, is a quiet young Englishwoman who has lost her family and has no money and no protector. | La narratrice, Lucy Snowe, è una giovane inglese riservata che ha perso la famiglia e non ha né soldi né protettori.
Almost by chance, she travels to Villette, the capital of an imaginary European kingdom based on Belgium, and finds work at a girls' boarding school run by Madame Beck. | Quasi per caso si reca a Villette, la capitale di un regno europeo immaginario ispirato al Belgio, e trova lavoro in un collegio femminile diretto da Madame Beck.
Madame Beck is intelligent and efficient, but she spies on everyone, secretly searching her teachers' drawers and reading their letters. | Madame Beck è intelligente ed efficiente, ma spia tutti, frugando di nascosto nei cassetti delle insegnanti e leggendo le loro lettere.

Lucy starts as a nursery governess, but she soon becomes a teacher of English. | Lucy comincia come bambinaia, ma presto diventa insegnante di inglese.
She falls silently in love with a handsome English doctor, Dr. John, who treats her kindly but sees her only as a friend, and who later marries a sweet young girl from Lucy's past. | Si innamora in silenzio di un bel medico inglese, il dottor John, che la tratta con gentilezza ma la vede solo come un'amica, e che più tardi sposa una dolce ragazza del passato di Lucy.
Meanwhile, she is visited by what seems to be the ghost of a nun, which appears in the garden and the attic of the school. | Intanto le appare quello che sembra il fantasma di una suora, che si mostra nel giardino e nella soffitta della scuola.
During a long summer vacation, alone in the empty school, Lucy suffers a terrible depression and, although she is Protestant, she goes to confession in a Catholic church just to speak to someone. | Durante una lunga vacanza estiva, sola nella scuola vuota, Lucy cade in una terribile depressione e, pur essendo protestante, va a confessarsi in una chiesa cattolica solo per parlare con qualcuno.

Slowly, a different love grows between Lucy and Paul Emanuel, a short, bad-tempered, and passionate professor who at first seems to be her enemy. | A poco a poco nasce un amore diverso tra Lucy e Paul Emanuel, un professore basso, irascibile e appassionato che all'inizio sembra suo nemico.
Before leaving on a three-year business trip to the West Indies, Paul secretly prepares a small house where Lucy can open her own school. | Prima di partire per un viaggio d'affari di tre anni nelle Indie Occidentali, Paul prepara in segreto una casetta dove Lucy possa aprire una scuola tutta sua.
These three years, Lucy says, were the happiest of her life. | Questi tre anni, dice Lucy, furono i più felici della sua vita.
The ending is ambiguous: a violent storm hits the Atlantic when Paul's ship is due to return, and Lucy invites readers who prefer a happy ending to imagine one. | Il finale è ambiguo: una violenta tempesta si abbatte sull'Atlantico quando la nave di Paul dovrebbe tornare, e Lucy invita i lettori che preferiscono un lieto fine a immaginarne uno.
Charlotte's father had asked her for a happy ending, and this was her way of refusing without saying no. | Il padre di Charlotte le aveva chiesto un lieto fine, e questo fu il suo modo di rifiutare senza dire di no.
`,
      glossary: `
run=diretto
Villette=Villette (romanzo, 1853; in francese: cittadina); Charlotte Brontë's last completed novel=l'ultimo romanzo completato di Charlotte Brontë; her masterpiece=il suo capolavoro; is based on=si basa su; her own experience=la sua esperienza; darker and more complex=più cupo e più complesso; Jane Eyre=Jane Eyre (romanzo, 1847); the novelist George Eliot=la scrittrice George Eliot (pseudonimo di Mary Ann Evans); admired it greatly=lo ammirava molto; a still more wonderful book=un libro ancora più straordinario
the narrator=la narratrice; Lucy Snowe=Lucy Snowe (la narratrice); a quiet young Englishwoman=una giovane inglese riservata; has lost her family=ha perso la famiglia; no protector=nessun protettore; almost by chance=quasi per caso; an imaginary European kingdom=un regno europeo immaginario; based on Belgium=ispirato al Belgio; a girls' boarding school=un collegio femminile; run by=diretto da; Madame Beck=Madame Beck (direttrice della scuola); intelligent and efficient=intelligente ed efficiente; spies on everyone=spia tutti; her teachers' drawers=i cassetti delle insegnanti
a nursery governess=una bambinaia; a teacher of English=un'insegnante di inglese; falls silently in love=si innamora in silenzio; a handsome English doctor=un bel medico inglese; Dr. John=il dottor John; treats her kindly=la tratta con gentilezza; only as a friend=solo come un'amica; a sweet young girl=una dolce ragazza; from Lucy's past=del passato di Lucy; meanwhile=intanto; the ghost of a nun=il fantasma di una suora; a long summer vacation=una lunga vacanza estiva; the empty school=la scuola vuota; a terrible depression=una terribile depressione; she is Protestant=è protestante; goes to confession=va a confessarsi; a Catholic church=una chiesa cattolica; just to speak to someone=solo per parlare con qualcuno
a different love=un amore diverso; Paul Emanuel=Paul Emanuel (professore della scuola); short, bad-tempered, and passionate=basso, irascibile e appassionato; at first=all'inizio; her enemy=suo nemico; a three-year business trip=un viaggio d'affari di tre anni; the West Indies=le Indie Occidentali (i Caraibi); her own school=una scuola tutta sua; the happiest of her life=i più felici della sua vita; the ending is ambiguous=il finale è ambiguo; a violent storm hits the Atlantic=una violenta tempesta si abbatte sull'Atlantico; Paul's ship=la nave di Paul; is due to return=dovrebbe tornare; a happy ending=un lieto fine; imagine one=immaginarne uno; Charlotte's father=il padre di Charlotte; her way of refusing=il suo modo di rifiutare; without saying no=senza dire di no
`,
    },
  ]),
};
