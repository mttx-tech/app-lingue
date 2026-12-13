// Mary Wollstonecraft, approfondimento (2026-12-13): la Rivoluzione francese e la spiegazione delle opere
// principali (i due Vindication, le Lettere dalla Scandinavia, Maria). Testi scritti da noi (B2).
import { withGlossaries } from '../glossary.mjs';

const WORDS = `
Wollstonecraft=Wollstonecraft (cognome); Wollstonecraft's=di Wollstonecraft; Mary=Mary (nome)
antoinette=Antonietta; burke=Burke (cognome); burke's=di Burke; copenhagen=Copenaghen; darnford=Darnford (cognome); denmark=Danimarca; edmund=Edmund (nome); fanny=Fanny (nome); george=George (nome); gilbert=Gilbert (nome); girondins=girondini; godwin=Godwin (cognome); havre=Havre (Le Havre, porto francese); le=Le (Le Havre); henry=Henry (nome); imlay=Imlay (cognome); jemima's=di Jemima; maria's=di Maria; marie=Maria (Maria Antonietta); norway=Norvegia; norwegian=norvegese; paine's=di Paine; sweden=Svezia; thames=Tamigi; thomas=Thomas (nome); venables=Venables (cognome); william=William (nome); notes=appunti; clean=pulire (clean their feathers: lisciarsi le piume); wear=portassero (abiti); volume=volume; existing=esistenti; target=bersaglio; national=statale, nazionale; guard=guardiana; trial=processo; ladies=signore (young ladies: signorine); hare=lepre; captain=capitano; boys=ragazzi
thrown=gettato
southey=Southey (cognome)
`;

export default withGlossaries(WORDS, [
  {
    slug: 'revolution',
    level: 'B2',
    title: 'A Witness of the French Revolution',
    titleIt: 'Testimone della Rivoluzione francese',
    body: `
In December 1792, Mary Wollstonecraft traveled alone to Paris, because she wanted to see with her own eyes the revolution she had defended. | Nel dicembre del 1792 Mary Wollstonecraft andò da sola a Parigi, perché voleva vedere con i propri occhi la rivoluzione che aveva difeso.
Shortly afterward, from her window, she watched King Louis XVI pass in a carriage on his way to his trial. | Poco dopo, dalla sua finestra, vide passare in carrozza il re Luigi XVI diretto al processo.
In a letter to her publisher, she wrote that she was surprised to find tears in her eyes, because the king showed more dignity than she had expected. | In una lettera al suo editore scrisse di essersi sorpresa con le lacrime agli occhi, perché il re mostrava più dignità di quanta se ne fosse aspettata.

Soon the revolution turned into the Terror. | Presto la rivoluzione si trasformò nel Terrore.
Many of her French friends, who belonged to the moderate group called the Girondins, were arrested and sent to the guillotine. | Molti dei suoi amici francesi, che appartenevano al gruppo moderato dei girondini, furono arrestati e mandati alla ghigliottina.
When France went to war with Britain, British citizens in Paris were in danger of being arrested too. | Quando la Francia entrò in guerra con la Gran Bretagna, anche i cittadini britannici a Parigi rischiavano di essere arrestati.
To protect her, her lover, the American businessman Gilbert Imlay, registered her at the American embassy as his wife, although they were not married. | Per proteggerla, il suo compagno, l'uomo d'affari americano Gilbert Imlay, la registrò all'ambasciata americana come sua moglie, anche se non erano sposati.
In May 1794, in the port of Le Havre, she gave birth to their daughter, Fanny. | Nel maggio del 1794, nel porto di Le Havre, diede alla luce la loro figlia, Fanny.

In the same year she published a book on the history of the revolution, in which she tried to understand how such noble ideals could lead to so much blood. | Nello stesso anno pubblicò un libro sulla storia della rivoluzione, in cui cercava di capire come ideali così nobili potessero portare a tanto sangue.
Her answer was that centuries of despotism had corrupted the French people, so that they were not yet ready for the freedom they had suddenly won. | La sua risposta era che secoli di dispotismo avevano corrotto il popolo francese, così che non era ancora pronto per la libertà conquistata all'improvviso.
Slaves who break their chains, she argued, often behave like their former masters, because they have never learned any other way. | Gli schiavi che spezzano le catene, sosteneva, si comportano spesso come i loro vecchi padroni, perché non hanno mai imparato un altro modo.
Yet she did not lose her faith in progress. | Eppure non perse la fiducia nel progresso.
She believed that, through education and reason, humanity would slowly become freer and better, even if the road was longer and more painful than she had hoped. | Credeva che, grazie all'educazione e alla ragione, l'umanità sarebbe diventata a poco a poco più libera e migliore, anche se la strada era più lunga e dolorosa di quanto avesse sperato.
`,
    glossary: `
a witness of=testimone di; the French Revolution=la Rivoluzione francese; traveled alone to Paris=andò da sola a Parigi; with her own eyes=con i propri occhi; she had defended=aveva difeso; a few weeks later=poche settimane dopo; King Louis XVI=il re Luigi XVI; Louis=Luigi; XVI=XVI (sedicesimo); on his way to his trial=diretto al processo; her publisher=il suo editore; find tears in her eyes=con le lacrime agli occhi; looked so dignified=appariva così dignitoso; in his misfortune=nella sua sventura
turned into the Terror=si trasformò nel Terrore; the Terror=il Terrore (1793-1794); moderate group=gruppo moderato; the Girondins=i girondini; sent to the guillotine=mandati alla ghigliottina; went to war with=entrò in guerra con; British citizens=i cittadini britannici; in danger of being arrested=rischiavano di essere arrestati; her lover=il suo compagno, il suo amante; businessman=uomo d'affari; Gilbert Imlay=Gilbert Imlay (uomo d'affari americano); registered her=la registrò; American embassy=ambasciata americana; as his wife=come sua moglie; although=anche se; Le Havre=Le Havre (porto francese); gave birth to=diede alla luce; Fanny=Fanny (nome)
in the same year=nello stesso anno; such noble ideals=ideali così nobili; lead to so much blood=portare a tanto sangue; centuries of despotism=secoli di dispotismo; not yet ready for=non ancora pronto per; suddenly won=conquistata all'improvviso; break their chains=spezzano le catene; former masters=vecchi padroni; never learned any other way=mai imparato un altro modo; faith in progress=fiducia nel progresso; through education and reason=grazie all'educazione e alla ragione; freer and better=più libera e migliore; even if=anche se; longer and more painful=più lunga e dolorosa; than she had hoped=di quanto avesse sperato
`,
  },
  {
    slug: 'rights-of-men',
    level: 'B2',
    work: true,
    title: 'A Vindication of the Rights of Men',
    titleIt: "La Rivendicazione dei diritti dell'uomo",
    body: `
In November 1790, the Irish politician Edmund Burke published Reflections on the Revolution in France, a passionate attack on the revolutionaries. | Nel novembre del 1790 il politico irlandese Edmund Burke pubblicò le Riflessioni sulla Rivoluzione in Francia, un appassionato attacco ai rivoluzionari.
Burke argued that society is like an old building that grows slowly over centuries, and that nobody has the right to destroy it in the name of abstract ideas. | Burke sosteneva che la società è come un vecchio edificio che cresce lentamente nel corso dei secoli, e che nessuno ha il diritto di distruggerla in nome di idee astratte.
His most famous page describes the young Queen Marie Antoinette, and mourns that the age of chivalry is gone, since no knights had rushed to defend her. | La sua pagina più famosa descrive la giovane regina Maria Antonietta e lamenta che l'età della cavalleria sia finita, perché nessun cavaliere era accorso a difenderla.

Wollstonecraft was so angry that she wrote her answer in less than a month. | Wollstonecraft era così arrabbiata che scrisse la sua risposta in meno di un mese.
A Vindication of the Rights of Men appeared at the end of November 1790, first without her name and then, a few weeks later, with it. | La Rivendicazione dei diritti dell'uomo uscì alla fine di novembre del 1790, prima senza il suo nome e poi, poche settimane dopo, con il nome.
It was one of the first replies to Burke, published months before Thomas Paine's famous Rights of Man. | Fu una delle prime risposte a Burke, pubblicata mesi prima del famoso I diritti dell'uomo di Thomas Paine.

Her main accusation is that Burke cries for a queen but has no tears for the poor. | La sua accusa principale è che Burke piange per una regina ma non ha lacrime per i poveri.
She reminds him of the sailors kidnapped from the streets to serve in the navy, of the poor punished for killing a hare on a rich man's land, and of the Africans sold as slaves to enrich British merchants. | Gli ricorda i marinai rapiti per strada per servire in marina, i poveri puniti per aver ucciso una lepre sulla terra di un ricco, e gli africani venduti come schiavi per arricchire i mercanti britannici.
For Burke, these are parts of a respectable tradition; for Wollstonecraft, an injustice does not become right simply because it is old. | Per Burke questi fanno parte di una tradizione rispettabile; per Wollstonecraft un'ingiustizia non diventa giusta solo perché è antica.
The only rights that deserve respect, she argues, are those that come from reason and that belong equally to every human being. | Gli unici diritti che meritano rispetto, sostiene, sono quelli che vengono dalla ragione e che appartengono in egual misura a ogni essere umano.

She also attacks Burke's ideas about beauty. | Attacca anche le idee di Burke sulla bellezza.
In an earlier book, Burke had written that women are beautiful precisely because they are small, delicate, and weak. | In un libro precedente Burke aveva scritto che le donne sono belle proprio perché sono piccole, delicate e deboli.
Wollstonecraft answered that this praise was really an insult, because it taught women to cultivate weakness instead of virtue. | Wollstonecraft rispose che questa lode era in realtà un insulto, perché insegnava alle donne a coltivare la debolezza invece della virtù.
This argument became the starting point of her next and greatest book. | Questo argomento diventò il punto di partenza del suo libro successivo, il più importante.
`,
    glossary: `
A Vindication of the Rights of Men=Rivendicazione dei diritti dell'uomo; vindication=rivendicazione, difesa; Irish politician=politico irlandese; Edmund Burke=Edmund Burke (politico e scrittore irlandese); Reflections on the Revolution in France=Riflessioni sulla Rivoluzione in Francia; passionate attack=appassionato attacco; revolutionaries=rivoluzionari; an old building=un vecchio edificio; over centuries=nel corso dei secoli; in the name of=in nome di; abstract ideas=idee astratte; Queen Marie Antoinette=la regina Maria Antonietta; Marie Antoinette=Maria Antonietta; mourns that=lamenta che; the age of chivalry is gone=l'età della cavalleria è finita; chivalry=cavalleria; knights=cavalieri; had rushed to defend her=era accorso a difenderla
so angry that=così arrabbiata che; in less than a month=in meno di un mese; at the end of=alla fine di; without her name=senza il suo nome; one of the first replies=una delle prime risposte; months before=mesi prima di; Thomas Paine's=di Thomas Paine; Rights of Man=I diritti dell'uomo (di Thomas Paine, 1791)
main accusation=accusa principale; cries for a queen=piange per una regina; has no tears for the poor=non ha lacrime per i poveri; reminds him of=gli ricorda; kidnapped from the streets=rapiti per strada; to serve in the navy=per servire in marina; killing a hare=aver ucciso una lepre; a rich man's land=la terra di un ricco; sold as slaves=venduti come schiavi; to enrich British merchants=per arricchire i mercanti britannici; respectable tradition=tradizione rispettabile; does not become right=non diventa giusta; simply because it is old=solo perché è antica; deserve respect=meritano rispetto; belong equally to=appartengono in egual misura a
Burke's ideas about beauty=le idee di Burke sulla bellezza; an earlier book=un libro precedente; precisely because=proprio perché; small, delicate, and weak=piccole, delicate e deboli; this praise=questa lode; really an insult=in realtà un insulto; to cultivate weakness=a coltivare la debolezza; instead of virtue=invece della virtù; the starting point=il punto di partenza; her next and greatest book=il suo libro successivo, il più importante
`,
  },
  {
    slug: 'rights-of-woman',
    level: 'B2',
    work: true,
    title: 'A Vindication of the Rights of Woman: The Book',
    titleIt: 'La Rivendicazione dei diritti della donna: il libro',
    body: `
Wollstonecraft dedicated A Vindication of the Rights of Woman, published in January 1792, to the French politician Talleyrand. | Wollstonecraft dedicò la Rivendicazione dei diritti della donna, pubblicata nel gennaio del 1792, al politico francese Talleyrand.
In a report on public education, Talleyrand had proposed schools for boys, while girls would mostly be educated at home. | In un rapporto sull'istruzione pubblica Talleyrand aveva proposto scuole per i ragazzi, mentre le ragazze sarebbero state educate soprattutto in casa.
Wollstonecraft asked him how a revolution that spoke of universal rights could leave out half of humanity. | Wollstonecraft gli chiese come una rivoluzione che parlava di diritti universali potesse lasciare fuori metà dell'umanità.

A large part of the book examines the writers who told women how to behave. | Una gran parte del libro esamina gli scrittori che dicevano alle donne come comportarsi.
Her main target is Rousseau, who in his novel Emile imagined a perfect wife, Sophie, educated only to please her husband and to obey him. | Il suo bersaglio principale è Rousseau, che nel romanzo Emilio aveva immaginato una moglie perfetta, Sofia, educata solo per piacere al marito e obbedirgli.
She also criticizes popular books of advice for young ladies, which taught girls to hide their intelligence and to appear weak, because men prefer women who need protection. | Critica anche i libri di consigli per signorine allora molto diffusi, che insegnavano alle ragazze a nascondere la propria intelligenza e a sembrare deboli, perché gli uomini preferiscono le donne che hanno bisogno di protezione.
Women educated in this way, she writes, are like birds confined in cages, with nothing to do but clean their feathers. | Le donne educate in questo modo, scrive, sono come uccelli chiusi in gabbia, che non hanno altro da fare che lisciarsi le piume.

Her proposals were bold for the time. | Le sue proposte erano audaci per l'epoca.
She wanted national day schools where boys and girls, rich and poor, would study together, wear similar clothes, and follow the same discipline. | Voleva scuole statali diurne dove ragazzi e ragazze, ricchi e poveri, studiassero insieme, portassero abiti simili e seguissero la stessa disciplina.
She argued that women should be able to earn their own living, for example as doctors, farmers, or shopkeepers, so that they would not be forced to marry for money. | Sosteneva che le donne dovessero poter guadagnarsi da vivere, per esempio come medici, agricoltrici o negozianti, così da non essere costrette a sposarsi per denaro.
She even suggested, knowing that many readers would laugh, that women should have representatives in government instead of being ruled without any voice. | Suggerì perfino, sapendo che molti lettori avrebbero riso, che le donne dovessero avere rappresentanti al governo invece di essere governate senza alcuna voce.

Wollstonecraft did not claim that women and men are identical, and she wrote within a Christian framework, believing that both sexes have the same soul before God. | Wollstonecraft non sosteneva che donne e uomini siano identici, e scriveva dentro una visione cristiana, convinta che entrambi i sessi abbiano la stessa anima davanti a Dio.
What she demanded was a revolution in female manners: women should be respected for their reason and their virtue, not for their beauty. | Ciò che chiedeva era una rivoluzione nei costumi femminili: le donne dovevano essere rispettate per la loro ragione e la loro virtù, non per la loro bellezza.
She announced a second volume, which she never wrote. | Annunciò un secondo volume, che non scrisse mai.
Even so, the first one was enough to make her the founding mother of modern feminism. | Anche così, il primo bastò a fare di lei la madre fondatrice del femminismo moderno.
`,
    glossary: `
A Vindication of the Rights of Woman=Rivendicazione dei diritti della donna; dedicated=dedicò; French politician=politico francese; Talleyrand=Talleyrand (politico francese); a report on public education=un rapporto sull'istruzione pubblica; would mostly be educated at home=sarebbero state educate soprattutto in casa; universal rights=diritti universali; leave out half of humanity=lasciare fuori metà dell'umanità
a large part of=una gran parte di; how to behave=come comportarsi; main target=bersaglio principale; Rousseau=Rousseau (filosofo ginevrino); Emile=Emilio (romanzo di Rousseau, 1762); a perfect wife=una moglie perfetta; Sophie=Sofia (personaggio); to please her husband=per piacere al marito; books of advice=libri di consigli; young ladies=signorine; to hide their intelligence=a nascondere la propria intelligenza; to appear weak=a sembrare deboli; need protection=hanno bisogno di protezione; in this way=in questo modo; confined in cages=chiusi in gabbia; with nothing to do but=senza altro da fare che; clean their feathers=lisciarsi le piume
bold for the time=audaci per l'epoca; national day schools=scuole statali diurne; rich and poor=ricchi e poveri; study together=studiassero insieme; similar clothes=abiti simili; the same discipline=la stessa disciplina; earn their own living=guadagnarsi da vivere; shopkeepers=negozianti; marry for money=sposarsi per denaro; would laugh=avrebbero riso; ruled without any voice=governate senza alcuna voce
did not claim that=non sosteneva che; within a Christian framework=dentro una visione cristiana; framework=quadro, visione; both sexes=entrambi i sessi; before God=davanti a Dio; a revolution in female manners=una rivoluzione nei costumi femminili; female manners=costumi femminili; respected for=rispettate per; announced a second volume=annunciò un secondo volume; even so=anche così; the founding mother=la madre fondatrice; modern feminism=femminismo moderno
`,
  },
  {
    slug: 'letters-scandinavia',
    level: 'B2',
    work: true,
    title: 'Letters Written in Sweden, Norway, and Denmark',
    titleIt: 'Le Lettere dalla Scandinavia',
    body: `
In the summer of 1795, Wollstonecraft set out on a strange business trip to Scandinavia. | Nell'estate del 1795 Wollstonecraft partì per uno strano viaggio d'affari in Scandinavia.
Imlay had lost a ship full of silver, probably stolen by its Norwegian captain, and she agreed to travel there to try to recover his money. | Imlay aveva perso una nave carica d'argento, probabilmente rubata dal suo capitano norvegese, e lei accettò di andare là per cercare di recuperare il denaro.
She took with her their one-year-old daughter, Fanny, and a French maid, and she traveled for more than three months through Sweden, Norway, and Denmark. | Portò con sé la loro figlia di un anno, Fanny, e una cameriera francese, e viaggiò per più di tre mesi attraverso la Svezia, la Norvegia e la Danimarca.

The book is made of twenty-five letters addressed to an unnamed lover, who is clearly Imlay. | Il libro è composto da venticinque lettere indirizzate a un amante senza nome, che è chiaramente Imlay.
Wollstonecraft describes rocky coasts, dark forests of pine trees, waterfalls, and the long summer evenings of the north, when the sun hardly sets. | Wollstonecraft descrive coste rocciose, boschi scuri di pini, cascate e le lunghe sere d'estate del nord, quando il sole quasi non tramonta.
She also observes the people she meets: the hospitality of poor farmers, the hard lives of women, the narrow minds of small-town merchants, and the ruins of Copenhagen after a great fire. | Osserva anche le persone che incontra: l'ospitalità dei contadini poveri, la vita dura delle donne, la mentalità ristretta dei mercanti di provincia e le rovine di Copenaghen dopo un grande incendio.
Her descriptions of nature are never simply pictures, because every landscape leads her to reflections on society, death, and her own loneliness. | Le sue descrizioni della natura non sono mai semplici quadri, perché ogni paesaggio la porta a riflettere sulla società, sulla morte e sulla propria solitudine.

Behind the journey there was a private tragedy. | Dietro il viaggio c'era una tragedia privata.
Imlay no longer loved her, and the letters are full of sadness, anger, and love for her little daughter. | Imlay non la amava più, e le lettere sono piene di tristezza, di rabbia e di amore per la sua bambina.
When she returned to London and discovered that he was living with another woman, she tried to kill herself by jumping into the Thames from a bridge on a rainy night. | Quando tornò a Londra e scoprì che lui viveva con un'altra donna, cercò di uccidersi gettandosi nel Tamigi da un ponte in una notte di pioggia.
Some boatmen pulled her out of the water, unconscious but alive. | Alcuni barcaioli la tirarono fuori dall'acqua, svenuta ma viva.

The book, published in 1796, was very well received. | Il libro, pubblicato nel 1796, fu accolto molto bene.
William Godwin wrote that if ever there was a book calculated to make a man in love with its author, this was the book, and a few months later the two became lovers. | William Godwin scrisse che se mai c'era stato un libro fatto apposta per far innamorare un uomo della sua autrice, era questo, e pochi mesi dopo i due diventarono amanti.
The Romantic poets Coleridge and Southey admired it, and today it is considered one of the first great works of modern travel writing. | I poeti romantici Coleridge e Southey lo ammirarono, e oggi è considerato una delle prime grandi opere della moderna letteratura di viaggio.
`,
    glossary: `
Letters Written in Sweden, Norway, and Denmark=Lettere scritte in Svezia, Norvegia e Danimarca; set out on=partì per; a strange business trip=uno strano viaggio d'affari; Scandinavia=Scandinavia; a ship full of silver=una nave carica d'argento; Norwegian captain=capitano norvegese; agreed to travel there=accettò di andare là; to try to recover=per cercare di recuperare; took with her=portò con sé; one-year-old daughter=figlia di un anno; French maid=cameriera francese; for more than three months=per più di tre mesi; Sweden, Norway, and Denmark=la Svezia, la Norvegia e la Danimarca
is made of=è composto da; twenty-five letters=venticinque lettere; addressed to=indirizzate a; an unnamed lover=un amante senza nome; rocky coasts=coste rocciose; dark forests of pine trees=boschi scuri di pini; waterfalls=cascate; the long summer evenings=le lunghe sere d'estate; the sun hardly sets=il sole quasi non tramonta; sets=tramonta; the people she meets=le persone che incontra; hospitality=ospitalità; poor farmers=contadini poveri; hard lives=vita dura; narrow minds=mentalità ristretta; small-town merchants=mercanti di provincia; the ruins of Copenhagen=le rovine di Copenaghen; a great fire=un grande incendio; simply pictures=semplici quadri; leads her to=la porta a; her own loneliness=la propria solitudine
private tragedy=tragedia privata; no longer loved her=non la amava più; full of sadness=piene di tristezza; her little daughter=la sua bambina; returned to London=tornò a Londra; was living with another woman=viveva con un'altra donna; tried to kill herself=cercò di uccidersi; jumping into the Thames=gettandosi nel Tamigi; the Thames=il Tamigi; from a bridge=da un ponte; on a rainy night=in una notte di pioggia; boatmen=barcaioli; pulled her out of the water=la tirarono fuori dall'acqua; unconscious but alive=svenuta ma viva
her greatest success=il suo successo più grande; William Godwin=William Godwin (filosofo inglese, poi suo marito); if ever there was=se mai c'era stato; calculated to=fatto apposta per; make a man in love with=far innamorare un uomo di; its author=la sua autrice; indeed=infatti; through these letters=attraverso queste lettere; fell in love with her=si innamorò di lei; Romantic poets=poeti romantici; Wordsworth=Wordsworth (poeta inglese); Coleridge=Coleridge (poeta inglese); travel writing=letteratura di viaggio
`,
  },
  {
    slug: 'wrongs-of-woman',
    level: 'B2',
    work: true,
    title: 'Maria, or The Wrongs of Woman',
    titleIt: 'Maria, ovvero I torti della donna',
    body: `
When Wollstonecraft died in 1797, she left an unfinished novel, which Godwin published the following year with the title The Wrongs of Woman, or Maria. | Quando Wollstonecraft morì, nel 1797, lasciò un romanzo incompiuto, che Godwin pubblicò l'anno seguente con il titolo I torti della donna, ovvero Maria.
In the preface, she explained her purpose: to show the misery and oppression peculiar to women, which come from the unjust laws and customs of society. | Nella prefazione aveva spiegato il suo scopo: mostrare la miseria e l'oppressione proprie delle donne, che nascono dalle leggi e dai costumi ingiusti della società.
By choosing the form of a novel, she could reach readers who would never open a political essay. | Scegliendo la forma del romanzo poteva raggiungere lettori che non avrebbero mai aperto un saggio politico.

The story begins in a terrible place: a private madhouse, where Maria has been locked up by her husband, George Venables. | La storia comincia in un luogo terribile: un manicomio privato, dove Maria è stata rinchiusa dal marito, George Venables.
Maria is perfectly sane, but her husband wants to take control of her fortune, and he has also taken away their baby daughter. | Maria è perfettamente sana di mente, ma il marito vuole impadronirsi del suo patrimonio, e le ha anche tolto la figlia neonata.
In the madhouse she meets two people who change her life. | Nel manicomio incontra due persone che le cambiano la vita.
The first is Jemima, a poor woman who works as her guard, and the second is Henry Darnford, another prisoner, with whom she falls in love. | La prima è Jemima, una donna povera che le fa da guardiana, e il secondo è Henry Darnford, un altro prigioniero, di cui si innamora.

Jemima's story is one of the most powerful parts of the book. | La storia di Jemima è una delle parti più forti del libro.
Born to a servant and abandoned by everyone, she was beaten as a child, abused by her employer, forced into prostitution, and thrown into the street more than once. | Nata da una serva e abbandonata da tutti, fu picchiata da bambina, abusata dal suo padrone, costretta a prostituirsi e più di una volta gettata in strada.
By putting her story next to Maria's, Wollstonecraft shows that women of all classes suffer from the same injustice, although poor women suffer most. | Mettendo la sua storia accanto a quella di Maria, Wollstonecraft mostra che le donne di tutte le classi soffrono della stessa ingiustizia, anche se le donne povere soffrono di più.

Maria also writes the story of her life for her daughter, so that she will not repeat her mistakes. | Maria scrive anche la storia della sua vita per la figlia, perché non ripeta i suoi errori.
She describes how she married young to escape an unhappy home, and how her husband slowly revealed himself as a drunkard and a gambler who even tried to sell her to a friend. | Racconta come si sposò giovane per fuggire da una casa infelice, e come il marito si rivelò a poco a poco un ubriacone e un giocatore d'azzardo, che cercò perfino di venderla a un amico.
At the time, the law gave a husband complete control over his wife's property and children, and a woman who left her husband could lose everything. | A quel tempo la legge dava al marito il pieno controllo sui beni e sui figli della moglie, e una donna che lasciava il marito poteva perdere tutto.

Near the end of the existing chapters, her husband takes Darnford to court, and Maria sends the judge a written statement defending her right to leave her husband, but the judge rejects her arguments. | Verso la fine dei capitoli esistenti, il marito porta Darnford in tribunale, e Maria manda al giudice una dichiarazione scritta in cui difende il suo diritto di lasciare il marito, ma il giudice respinge le sue ragioni.
Wollstonecraft left only notes for the ending, with several possible conclusions, some of them tragic. | Wollstonecraft lasciò solo appunti per il finale, con diverse conclusioni possibili, alcune tragiche.
In one of them, Maria has just taken poison when Jemima brings back the daughter she believed dead, and Maria decides to live for her child. | In una di queste, Maria ha appena preso il veleno quando Jemima le riporta la figlia che credeva morta, e Maria decide di vivere per la bambina.
`,
    glossary: `
Maria=Maria (personaggio); The Wrongs of Woman=I torti della donna; wrongs=torti; an unfinished novel=un romanzo incompiuto; the following year=l'anno seguente; with the title=con il titolo; her purpose=il suo scopo; misery and oppression=la miseria e l'oppressione; peculiar to women=proprie delle donne; unjust laws and customs=leggi e costumi ingiusti; the form of a novel=la forma del romanzo; political essay=saggio politico
a terrible place=un luogo terribile; a private madhouse=un manicomio privato; madhouse=manicomio; has been locked up=è stata rinchiusa; George Venables=George Venables (personaggio); perfectly sane=perfettamente sana di mente; take control of her fortune=impadronirsi del suo patrimonio; has also taken away=le ha anche tolto; baby daughter=figlia neonata; change her life=le cambiano la vita; Jemima=Jemima (personaggio); works as her guard=le fa da guardiana; Henry Darnford=Henry Darnford (personaggio); falls in love=si innamora
Jemima's story=la storia di Jemima; the most powerful parts=le parti più forti; born to a servant=nata da una serva; abandoned by everyone=abbandonata da tutti; beaten as a child=picchiata da bambina; abused by her employer=abusata dal suo padrone; forced into prostitution=costretta a prostituirsi; thrown into the street=gettata in strada; became ill=si ammalò; next to Maria's=accanto a quella di Maria; women of all classes=le donne di tutte le classi; suffer from=soffrono di; suffer most=soffrono di più
for her daughter=per la figlia; repeat her mistakes=ripeta i suoi errori; married young=si sposò giovane; an unhappy home=una casa infelice; revealed himself as=si rivelò; a drunkard and a gambler=un ubriacone e un giocatore d'azzardo; sell her to a friend=venderla a un amico; at the time=a quel tempo; complete control over=il pieno controllo su; his wife's property=i beni della moglie; lose everything=perdere tutto
near the end of=verso la fine di; existing chapters=capitoli esistenti; defends herself in court=si difende in tribunale; rejects her arguments=respinge le sue ragioni; left only notes for the ending=lasciò solo appunti per il finale; possible conclusions=conclusioni possibili; is about to=sta per; take her own life=togliersi la vita; brings back=le riporta; she believed dead=che credeva morta; for her child=per la bambina
`,
  },
]);
