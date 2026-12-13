// John Stuart Mill, approfondimento (2026-12-13): spiegazione di Sulla libertà, Utilitarismo, La servitù
// delle donne e Autobiografia, e un testo sul governo rappresentativo. Testi scritti da noi (B2).
import { withGlossaries } from '../glossary.mjs';

const WORDS = `
Mill=Mill (cognome); Mill's=di Mill; John=John (nome); Stuart=Stuart (secondo nome)
alexis=Alexis (nome); de=de (Tocqueville); tocqueville=Tocqueville (cognome); harriet=Harriet (nome); taylor=Taylor (cognome); james=James (nome); william=William (nome); wordsworth=Wordsworth (cognome); jamaica=Giamaica; india=India; deal=quantità (a great deal: moltissimo); grow=crescere; grown=cresciuta; stars=stelle; drawing=attingendo; chief=principale; extra=in più; hot=calda; fool=sciocco; golden=d'oro; slave=schiava; acts=agisce; experienced=provato, sperimentato; votes=voti; development=sviluppo
`;

export default withGlossaries(WORDS, [
  {
    slug: 'on-liberty',
    level: 'B2',
    work: true,
    title: 'On Liberty',
    titleIt: 'Sulla libertà',
    body: `
On Liberty, published in 1859, is a short book in five chapters, and each chapter answers a different question. | Sulla libertà, pubblicato nel 1859, è un libro breve in cinque capitoli, e ogni capitolo risponde a una domanda diversa.
The introduction explains why freedom is in danger even in a democracy. | L'introduzione spiega perché la libertà è in pericolo anche in una democrazia.
When the people govern themselves, the government is no longer a foreign master, but the majority can still oppress the minority, both through laws and through the silent pressure of social customs. | Quando il popolo si governa da sé, il governo non è più un padrone estraneo, ma la maggioranza può ancora opprimere la minoranza, sia con le leggi sia con la pressione silenziosa delle abitudini sociali.
To set a limit, Mill proposes his harm principle: the only purpose for which power can rightly be used over any adult, against his will, is to prevent harm to others. | Per fissare un limite, Mill propone il suo principio del danno: l'unico scopo per cui si può legittimamente esercitare il potere su un adulto, contro la sua volontà, è impedire un danno agli altri.

The second chapter defends freedom of thought and discussion with three arguments. | Il secondo capitolo difende la libertà di pensiero e di discussione con tre argomenti.
If an opinion that we silence is true, we lose the truth. | Se un'opinione che facciamo tacere è vera, perdiamo la verità.
If it is false, we lose the chance to understand our own truth better by defending it. | Se è falsa, perdiamo l'occasione di capire meglio la nostra verità difendendola.
And most often it is partly true, so that only the conflict between opinions can bring the whole truth to light. | E il più delle volte è vera in parte, così che solo il confronto tra le opinioni può portare alla luce tutta la verità.
A truth that is never challenged, Mill warns, becomes a dead dogma, repeated by habit but no longer understood. | Una verità che non viene mai messa in discussione, avverte Mill, diventa un dogma morto, ripetuto per abitudine ma non più capito.

The third chapter is about individuality. | Il terzo capitolo parla dell'individualità.
Human nature, Mill writes, is not a machine to be built after a model, but a tree that needs to grow and develop on all sides. | La natura umana, scrive Mill, non è una macchina da costruire secondo un modello, ma un albero che ha bisogno di crescere e svilupparsi in ogni direzione.
Society needs original people, even eccentric ones, because progress always begins with someone who does something different. | La società ha bisogno di persone originali, perfino eccentriche, perché il progresso comincia sempre da qualcuno che fa qualcosa di diverso.

The last two chapters apply the principle to practical cases. | Gli ultimi due capitoli applicano il principio a casi pratici.
Getting drunk is a private matter, but a soldier or a policeman who gets drunk on duty can be punished, because he puts others in danger. | Ubriacarsi è una questione privata, ma un soldato o un poliziotto che si ubriaca in servizio può essere punito, perché mette in pericolo gli altri.
If a man is about to cross a bridge that is known to be unsafe, someone may stop him to warn him, but if he understands the risk, the final choice belongs to him. | Se un uomo sta per attraversare un ponte notoriamente pericolante, qualcuno può fermarlo per avvertirlo, ma se lui capisce il rischio, la scelta finale spetta a lui.
Mill also argued that the state should require every child to be educated, without controlling what is taught. | Mill sosteneva anche che lo Stato dovesse obbligare ogni bambino a ricevere un'istruzione, senza controllare che cosa venga insegnato.

The book has its limits. | Il libro ha i suoi limiti.
Mill wrote that his principle applies only to adults in civilized societies, and he accepted that so-called backward peoples could be ruled by a benevolent despot. | Mill scrisse che il suo principio vale solo per gli adulti delle società civilizzate, e accettava che i popoli cosiddetti arretrati potessero essere governati da un despota benevolo.
For thirty-five years he worked for the East India Company, which governed much of India, and critics see in these pages the prejudices of the British Empire. | Per trentacinque anni lavorò per la Compagnia delle Indie orientali, che governava gran parte dell'India, e i critici vedono in queste pagine i pregiudizi dell'Impero britannico.
`,
    glossary: `
On Liberty=Sulla libertà; in five chapters=in cinque capitoli; answers a different question=risponde a una domanda diversa; in danger=in pericolo; govern themselves=si governa da sé; no longer=non più; a foreign master=un padrone estraneo; the majority=la maggioranza; oppress the minority=opprimere la minoranza; through laws=con le leggi; silent pressure=pressione silenziosa; social customs=abitudini sociali; to set a limit=per fissare un limite; harm principle=principio del danno; the only purpose=l'unico scopo; can rightly be used=si può legittimamente esercitare; any adult=un adulto; against his will=contro la sua volontà; to prevent harm to others=impedire un danno agli altri
freedom of thought and discussion=libertà di pensiero e di discussione; three arguments=tre argomenti; we silence=facciamo tacere; lose the truth=perdiamo la verità; lose the chance=perdiamo l'occasione; by defending it=difendendola; most often=il più delle volte; partly true=vera in parte; bring the whole truth to light=portare alla luce tutta la verità; is never challenged=non viene mai messa in discussione; a dead dogma=un dogma morto; repeated by habit=ripetuto per abitudine; no longer understood=non più capito
is about=parla di; individuality=individualità; human nature=la natura umana; to be built after a model=da costruire secondo un modello; after a model=secondo un modello; on all sides=in ogni direzione; original people=persone originali; even eccentric ones=perfino eccentriche; begins with someone=comincia da qualcuno
the last two chapters=gli ultimi due capitoli; apply the principle to=applicano il principio a; practical cases=casi pratici; getting drunk=ubriacarsi; private matter=questione privata; gets drunk on duty=si ubriaca in servizio; on duty=in servizio; puts others in danger=mette in pericolo gli altri; is about to cross=sta per attraversare; known to be unsafe=notoriamente pericolante; to warn him=per avvertirlo; understands the risk=capisce il rischio; the final choice=la scelta finale; belongs to him=spetta a lui; require every child to be educated=obbligare ogni bambino a ricevere un'istruzione; what is taught=che cosa venga insegnato
has its limits=ha i suoi limiti; applies only to=vale solo per; civilized societies=società civilizzate; so-called backward peoples=popoli cosiddetti arretrati; benevolent despot=despota benevolo; for thirty-five years=per trentacinque anni; East India Company=Compagnia delle Indie orientali; much of India=gran parte dell'India; the prejudices of the British Empire=i pregiudizi dell'Impero britannico; British Empire=Impero britannico
`,
  },
  {
    slug: 'utilitarianism',
    level: 'B2',
    work: true,
    title: 'Utilitarianism',
    titleIt: "L'Utilitarismo",
    body: `
Utilitarianism first appeared in 1861 as three articles in a London magazine, and it was published as a book two years later. | L'Utilitarismo uscì per la prima volta nel 1861 in tre articoli di una rivista londinese, e fu pubblicato come libro due anni dopo.
Mill wanted to defend the moral theory of Bentham and his father against its many critics, but in doing so he changed it in important ways. | Mill voleva difendere la teoria morale di Bentham e di suo padre dai suoi molti critici, ma così facendo la cambiò in modi importanti.

The basic principle is simple: actions are right in proportion as they tend to promote happiness, and wrong as they tend to produce the reverse of happiness. | Il principio di base è semplice: le azioni sono giuste nella misura in cui tendono a promuovere la felicità, e sbagliate nella misura in cui tendono a produrre il contrario della felicità.
By happiness, Mill means pleasure and the absence of pain, not only for the person who acts but for everyone affected. | Per felicità Mill intende il piacere e l'assenza di dolore, non solo per chi agisce ma per tutti coloro che ne sono toccati.

Critics called this a doctrine worthy only of pigs, because it seemed to reduce human life to the search for pleasure. | I critici la definivano una dottrina degna solo dei maiali, perché sembrava ridurre la vita umana alla ricerca del piacere.
Mill answered that pleasures differ not only in quantity but also in quality. | Mill rispose che i piaceri non differiscono solo per quantità ma anche per qualità.
How can we know which are higher? | Come possiamo sapere quali sono superiori?
We must ask people who have experienced both kinds, and those who know both the pleasures of the body and those of the mind almost always prefer the second. | Bisogna chiederlo a chi li ha provati entrambi, e chi conosce sia i piaceri del corpo sia quelli della mente preferisce quasi sempre i secondi.
This is why it is better to be Socrates dissatisfied than a fool satisfied: the fool knows only his own side of the question. | Per questo è meglio essere Socrate insoddisfatto che uno sciocco soddisfatto: lo sciocco conosce solo la sua parte della questione.

Another objection says that we have no time to calculate the consequences of every action before acting. | Un'altra obiezione dice che non abbiamo il tempo di calcolare le conseguenze di ogni azione prima di agire.
Mill replies that humanity has been learning these consequences for thousands of years, and that the common rules of morality, such as not lying or not stealing, contain this experience. | Mill risponde che l'umanità impara queste conseguenze da migliaia di anni, e che le regole comuni della morale, come non mentire e non rubare, contengono questa esperienza.
Sailors do not calculate the position of the stars every time they go to sea, he observes: they use tables that others have already calculated. | I marinai non calcolano la posizione delle stelle ogni volta che vanno per mare, osserva: usano tavole che altri hanno già calcolato.

The most debated chapter tries to prove the principle. | Il capitolo più discusso cerca di dimostrare il principio.
The only proof that something is visible, Mill writes, is that people actually see it, and the only proof that something is desirable is that people actually desire it. | L'unica prova che qualcosa è visibile, scrive Mill, è che le persone lo vedono davvero, e l'unica prova che qualcosa è desiderabile è che le persone lo desiderano davvero.
Many philosophers have found this argument weak, because desirable means not what is desired, but what deserves to be desired. | Molti filosofi hanno trovato debole questo ragionamento, perché desiderabile non significa ciò che è desiderato, ma ciò che merita di essere desiderato.
In the last chapter, Mill explains justice as a set of rules that protect our most vital interests; earlier in the book, he claims that the golden rule of Jesus, to treat others as we want to be treated, contains the complete spirit of utilitarian ethics. | Nell'ultimo capitolo Mill spiega la giustizia come un insieme di regole che proteggono i nostri interessi più vitali; in un capitolo precedente afferma che la regola d'oro di Gesù, trattare gli altri come vorremmo essere trattati, contiene tutto lo spirito dell'etica utilitarista.
`,
    glossary: `
Utilitarianism=Utilitarismo; first appeared=uscì per la prima volta; three articles=tre articoli; a London magazine=una rivista londinese; two years later=due anni dopo; moral theory=teoria morale; Bentham=Bentham (filosofo inglese); against its many critics=dai suoi molti critici; in doing so=così facendo; in important ways=in modi importanti
basic principle=principio di base; in proportion as=nella misura in cui; tend to promote happiness=tendono a promuovere la felicità; the reverse of happiness=il contrario della felicità; reverse=contrario; the absence of pain=l'assenza di dolore; the person who acts=chi agisce; everyone affected=tutti coloro che ne sono toccati
a doctrine worthy only of pigs=una dottrina degna solo dei maiali; reduce human life to=ridurre la vita umana a; the search for pleasure=la ricerca del piacere; differ=differiscono; in quantity=per quantità; in quality=per qualità; which are higher=quali sono superiori; have experienced both kinds=li hanno provati entrambi; the pleasures of the body=i piaceri del corpo; those of the mind=quelli della mente; almost always=quasi sempre; the second=i secondi; Socrates=Socrate; Socrates dissatisfied=Socrate insoddisfatto; a fool satisfied=uno sciocco soddisfatto; his own side of the question=la sua parte della questione
another objection=un'altra obiezione; no time to calculate=non abbiamo il tempo di calcolare; before acting=prima di agire; has been learning=impara da; for thousands of years=da migliaia di anni; the common rules of morality=le regole comuni della morale; not lying or not stealing=non mentire e non rubare; the position of the stars=la posizione delle stelle; go to sea=vanno per mare; have already calculated=hanno già calcolato
most debated chapter=capitolo più discusso; tries to prove the principle=cerca di dimostrare il principio; the only proof=l'unica prova; actually see it=lo vedono davvero; desirable=desiderabile; actually desire it=lo desiderano davvero; found this argument weak=trovato debole questo ragionamento; what is desired=ciò che è desiderato; deserves to be desired=merita di essere desiderato; a set of rules=un insieme di regole; most vital interests=interessi più vitali; earlier in the book=in un capitolo precedente; the golden rule=la regola d'oro; Jesus=Gesù; to treat others as we want to be treated=trattare gli altri come vorremmo essere trattati; the complete spirit=tutto lo spirito; utilitarian ethics=etica utilitarista
`,
  },
  {
    slug: 'subjection-of-women',
    level: 'B2',
    work: true,
    title: 'The Subjection of Women',
    titleIt: 'La servitù delle donne',
    body: `
Mill wrote The Subjection of Women in 1861, drawing on many conversations with Harriet Taylor and with the help of her daughter, Helen. | Mill scrisse La servitù delle donne nel 1861, attingendo a molte conversazioni con Harriet Taylor e con l'aiuto della figlia di lei, Helen.
He waited until 1869 to publish it, choosing a moment when he thought the public might be ready to listen. | Aspettò il 1869 per pubblicarlo, scegliendo un momento in cui pensava che il pubblico potesse essere pronto ad ascoltare.
The first sentence states the thesis clearly: the legal subordination of one sex to the other is wrong in itself, and is one of the chief obstacles to human improvement. | La prima frase enuncia chiaramente la tesi: la subordinazione legale di un sesso all'altro è sbagliata in sé ed è uno dei principali ostacoli al miglioramento umano.
It should be replaced, Mill writes, by a principle of perfect equality. | Dovrebbe essere sostituita, scrive Mill, da un principio di perfetta uguaglianza.

His opponents claimed that women were by nature less intelligent and less suited to public life. | I suoi avversari sostenevano che le donne fossero per natura meno intelligenti e meno adatte alla vita pubblica.
Mill answered that nobody can know what the nature of women really is, because women have never been allowed to develop freely. | Mill rispose che nessuno può sapere quale sia davvero la natura delle donne, perché alle donne non è mai stato permesso di svilupparsi liberamente.
What is now called the nature of women, he wrote, is an extremely artificial thing, like a plant grown partly in a hot greenhouse and partly in the snow. | Quella che oggi si chiama natura delle donne, scrisse, è una cosa estremamente artificiale, come una pianta cresciuta in parte in una serra calda e in parte nella neve.
And if women really could not do certain jobs, there would be no need for laws to forbid them. | E se le donne davvero non potessero fare certi lavori, non ci sarebbe bisogno di leggi per vietarli.

The book is especially severe about marriage. | Il libro è particolarmente severo sul matrimonio.
In Mill's time, a married woman had no legal existence separate from her husband: her money, her property, and even her children belonged to him. | Ai tempi di Mill una donna sposata non aveva un'esistenza legale separata dal marito: il suo denaro, i suoi beni e perfino i suoi figli appartenevano a lui.
She could not leave him without losing everything, and the law hardly protected her even from violence. | Non poteva lasciarlo senza perdere tutto, e la legge quasi non la proteggeva neppure dalla violenza.
Mill compared her position to that of a slave, and in some ways found it worse. | Mill paragonava la sua condizione a quella di una schiava, e per certi aspetti la trovava peggiore.
For most women, he observed, marriage was not a free choice, because society offered them no other way to live. | Per la maggior parte delle donne, osservava, il matrimonio non era una scelta libera, perché la società non offriva loro altro modo di vivere.

Equality, Mill argued, would benefit everyone. | L'uguaglianza, sosteneva Mill, avrebbe giovato a tutti.
It would double the talents available to society, and it would turn marriage into a friendship between equals, which he had experienced in his own life. | Avrebbe raddoppiato i talenti a disposizione della società e avrebbe trasformato il matrimonio in un'amicizia tra pari, come lui aveva sperimentato nella propria vita.
As a member of Parliament, he had already presented a petition for women's right to vote in 1866, and the following year he proposed replacing the word "man" with "person" in a new electoral law. | Come deputato, aveva già presentato nel 1866 una petizione per il diritto di voto delle donne, e l'anno seguente propose di sostituire la parola «uomo» con «persona» in una nuova legge elettorale.
The proposal was defeated, but it received seventy-three votes, and the book was soon translated into many languages, becoming a classic of the movement for women's rights. | La proposta fu respinta, ma ottenne settantatré voti, e il libro fu presto tradotto in molte lingue, diventando un classico del movimento per i diritti delle donne.
`,
    glossary: `
The Subjection of Women=La servitù delle donne; subjection=sottomissione, servitù; drawing on=attingendo a; many conversations=molte conversazioni; Harriet Taylor=Harriet Taylor (moglie di Mill); with the help of=con l'aiuto di; her daughter=la figlia di lei; Helen=Helen (nome); waited until=aspettò; the public=il pubblico; ready to listen=pronto ad ascoltare; the first sentence=la prima frase; states the thesis clearly=enuncia chiaramente la tesi; legal subordination=subordinazione legale; one sex to the other=un sesso all'altro; wrong in itself=sbagliata in sé; chief obstacles=principali ostacoli; human improvement=miglioramento umano; be replaced=essere sostituita; perfect equality=perfetta uguaglianza
his opponents=i suoi avversari; by nature=per natura; less suited to public life=meno adatte alla vita pubblica; have never been allowed=non è mai stato permesso; to develop freely=di svilupparsi liberamente; what is now called=quella che oggi si chiama; extremely artificial=estremamente artificiale; grown partly=cresciuta in parte; a hot greenhouse=una serra calda; in the snow=nella neve; certain jobs=certi lavori; no need for laws=non ci sarebbe bisogno di leggi; to forbid them=per vietarli
especially severe=particolarmente severo; in Mill's time=ai tempi di Mill; a married woman=una donna sposata; legal existence=esistenza legale; separate from=separata da; belonged to him=appartenevano a lui; without losing everything=senza perdere tutto; even from violence=neppure dalla violenza; that of a slave=quella di una schiava; in some ways=per certi aspetti; found it worse=la trovava peggiore; for most women=per la maggior parte delle donne; a free choice=una scelta libera; no other way to live=altro modo di vivere
would benefit everyone=avrebbe giovato a tutti; double the talents=raddoppiare i talenti; available to society=a disposizione della società; turn marriage into=trasformare il matrimonio in; a friendship between equals=un'amicizia tra pari; in his own life=nella propria vita; a member of Parliament=un deputato; presented a petition=presentato una petizione; women's right to vote=il diritto di voto delle donne; the following year=l'anno seguente; proposed replacing=propose di sostituire; electoral law=legge elettorale; was defeated=fu respinta; seventy-three votes=settantatré voti; soon translated=presto tradotto; many languages=molte lingue; a classic=un classico; the movement for women's rights=il movimento per i diritti delle donne
`,
  },
  {
    slug: 'autobiography',
    level: 'B2',
    work: true,
    title: 'Autobiography',
    titleIt: "L'Autobiografia",
    body: `
Mill's Autobiography, published in 1873, a few months after his death, is one of the most unusual life stories ever written. | L'Autobiografia di Mill, pubblicata nel 1873, pochi mesi dopo la sua morte, è uno dei racconti di vita più insoliti mai scritti.
It says almost nothing about his feelings as a child, his travels, or his daily life, and a great deal about his education and the development of his ideas. | Non dice quasi niente dei suoi sentimenti di bambino, dei suoi viaggi o della sua vita quotidiana, e moltissimo della sua educazione e dello sviluppo delle sue idee.

His father, James Mill, educated him at home according to a strict plan. | Il padre, James Mill, lo educò in casa secondo un piano rigido.
John began Greek at the age of three and Latin at eight, and before he was twelve he had read many of the classics of ancient literature in the original. | John cominciò il greco a tre anni e il latino a otto, e prima di compiere dodici anni aveva letto nell'originale molti classici della letteratura antica.
He then studied logic, economics, and history, explaining every lesson to his father during their morning walks. | Poi studiò la logica, l'economia e la storia, spiegando ogni lezione al padre durante le loro passeggiate mattutine.
He had no friends of his own age and never received any religious education. | Non aveva amici della sua età e non ricevette mai un'educazione religiosa.
Mill later wrote that he had started with an advantage of a quarter of a century over his contemporaries, but he also admitted that his father had neglected his feelings. | Mill scrisse più tardi di essere partito con un vantaggio di un quarto di secolo sui suoi coetanei, ma ammise anche che il padre aveva trascurato i suoi sentimenti.

The most famous chapter describes his mental crisis in the autumn of 1826, when he was twenty. | Il capitolo più famoso descrive la sua crisi mentale nell'autunno del 1826, quando aveva vent'anni.
One day he asked himself a simple question: if all the reforms he was working for were achieved at this very moment, would this be a great joy to him? | Un giorno si fece una domanda semplice: se tutte le riforme per cui lavorava si realizzassero in quel preciso momento, sarebbe per lui una grande gioia?
An honest inner voice answered no, and he felt that the whole foundation of his life had collapsed. | Una voce interiore sincera rispose di no, e lui sentì che tutte le fondamenta della sua vita erano crollate.
For months he continued to work mechanically, without any pleasure, and he did not dare to speak about it to his father. | Per mesi continuò a lavorare meccanicamente, senza alcun piacere, e non osò parlarne al padre.

The first sign of recovery came while he was reading the memoirs of a French writer. | Il primo segno di guarigione arrivò mentre leggeva le memorie di uno scrittore francese.
In a scene where a boy, after his father's death, promises his family that he will take care of them, Mill was moved to tears, and he realized that he was still capable of feeling. | In una scena in cui un ragazzo, dopo la morte del padre, promette alla famiglia che si prenderà cura di loro, Mill si commosse fino alle lacrime, e capì di essere ancora capace di provare sentimenti.
Later, the poems of William Wordsworth, full of quiet love for nature, helped him to heal completely. | Più tardi le poesie di William Wordsworth, piene di un amore tranquillo per la natura, lo aiutarono a guarire del tutto.

From this experience Mill drew two lessons that changed his philosophy. | Da questa esperienza Mill trasse due lezioni che cambiarono la sua filosofia.
The first is that happiness cannot be the direct goal of life: ask yourself whether you are happy, he wrote, and you cease to be so. | La prima è che la felicità non può essere lo scopo diretto della vita: chiediti se sei felice, scrisse, e smetti di esserlo.
We find it, instead, by aiming at something else, such as the happiness of others or the improvement of humanity. | La troviamo, invece, mirando a qualcos'altro, come la felicità degli altri o il miglioramento dell'umanità.
The second is that education must cultivate the feelings, through poetry and art, and not only the intellect. | La seconda è che l'educazione deve coltivare i sentimenti, attraverso la poesia e l'arte, e non solo l'intelletto.
`,
    glossary: `
Autobiography=Autobiografia; a few months after his death=pochi mesi dopo la sua morte; the most unusual life stories=i racconti di vita più insoliti; ever written=mai scritti; almost nothing about=quasi niente di; as a child=di bambino; daily life=vita quotidiana; a great deal about=moltissimo di; the development of his ideas=lo sviluppo delle sue idee
James Mill=James Mill (filosofo ed economista, padre di Mill); at home=in casa; according to a strict plan=secondo un piano rigido; began Greek=cominciò il greco; at the age of three=a tre anni; Latin at eight=il latino a otto; before he was twelve=prima di compiere dodici anni; the classics of ancient literature=i classici della letteratura antica; in the original=nell'originale; morning walks=passeggiate mattutine; of his own age=della sua età; religious education=educazione religiosa; an advantage of a quarter of a century=un vantaggio di un quarto di secolo; over his contemporaries=sui suoi coetanei; contemporaries=coetanei, contemporanei; had neglected his feelings=aveva trascurato i suoi sentimenti
mental crisis=crisi mentale; in the autumn of 1826=nell'autunno del 1826; asked himself a simple question=si fece una domanda semplice; he was working for=per cui lavorava; were achieved=si realizzassero; at this very moment=in quel preciso momento; a great joy=una grande gioia; an honest inner voice=una voce interiore sincera; answered no=rispose di no; the whole foundation of his life=tutte le fondamenta della sua vita; had collapsed=erano crollate; for months=per mesi; worked mechanically=lavorare meccanicamente; did not dare to speak about it=non osò parlarne
the first sign of recovery=il primo segno di guarigione; the memoirs of a French writer=le memorie di uno scrittore francese; after his father's death=dopo la morte del padre; take care of them=prendersi cura di loro; was moved to tears=si commosse fino alle lacrime; capable of feeling=capace di provare sentimenti; William Wordsworth=William Wordsworth (poeta inglese); full of quiet love for nature=piene di un amore tranquillo per la natura; helped him to heal completely=lo aiutarono a guarire del tutto
drew two lessons=trasse due lezioni; the direct goal of life=lo scopo diretto della vita; ask yourself whether you are happy=chiediti se sei felice; you cease to be so=smetti di esserlo; by aiming at something else=mirando a qualcos'altro; the improvement of humanity=il miglioramento dell'umanità; cultivate the feelings=coltivare i sentimenti; through poetry and art=attraverso la poesia e l'arte; the intellect=l'intelletto
`,
  },
  {
    slug: 'representative-government',
    level: 'B2',
    title: 'Democracy and Its Dangers',
    titleIt: 'La democrazia e i suoi pericoli',
    body: `
Mill was a democrat, but a worried one. | Mill era un democratico, ma un democratico preoccupato.
He had read with great admiration Democracy in America by the French writer Alexis de Tocqueville, who had warned that equality could produce a new kind of conformism. | Aveva letto con grande ammirazione La democrazia in America dello scrittore francese Alexis de Tocqueville, che aveva avvertito che l'uguaglianza poteva produrre un nuovo tipo di conformismo.
In Considerations on Representative Government, published in 1861, Mill tried to design a democracy that would avoid these dangers. | Nelle Considerazioni sul governo rappresentativo, pubblicate nel 1861, Mill cercò di progettare una democrazia che evitasse questi pericoli.

He argued that the best form of government is one in which all citizens take part, for two reasons. | Sosteneva che la forma di governo migliore è quella a cui partecipano tutti i cittadini, per due ragioni.
First, people are the best guardians of their own interests, and those who have no voice are easily ignored. | Primo, le persone sono le migliori custodi dei propri interessi, e chi non ha voce viene facilmente ignorato.
Second, participation educates: a worker who discusses public problems and serves on a jury develops his intelligence and his sense of responsibility. | Secondo, la partecipazione educa: un lavoratore che discute i problemi pubblici e fa parte di una giuria sviluppa la sua intelligenza e il suo senso di responsabilità.

At the same time, Mill feared two dangers: the ignorance of voters, and laws made by the most numerous class only for its own advantage. | Allo stesso tempo, Mill temeva due pericoli: l'ignoranza degli elettori e le leggi fatte dalla classe più numerosa solo a proprio vantaggio.
To reduce them, he made some proposals that seem strange today. | Per ridurli, fece alcune proposte che oggi sembrano strane.
He wanted every voter to be able to read, write, and do simple arithmetic, and he suggested giving extra votes to people with more education. | Voleva che ogni elettore sapesse leggere, scrivere e fare semplici calcoli, e suggerì di dare voti in più alle persone più istruite.
He also opposed the secret ballot, because he believed that voting is a public duty, not a private right, and should be done openly. | Si opponeva anche al voto segreto, perché credeva che votare sia un dovere pubblico, non un diritto privato, e vada fatto apertamente.
Other ideas, however, were ahead of their time: he supported proportional representation, so that minorities could elect their own representatives, and he demanded the vote for women. | Altre idee, però, erano in anticipo sui tempi: sosteneva la rappresentanza proporzionale, perché le minoranze potessero eleggere i propri rappresentanti, e chiedeva il voto per le donne.

In 1865 Mill was elected to Parliament for Westminster, although he refused to spend money on his campaign or to visit the voters. | Nel 1865 Mill fu eletto al Parlamento per il collegio di Westminster, anche se si rifiutò di spendere soldi per la campagna elettorale e di andare a trovare gli elettori.
At a meeting with workers, someone asked him whether he had really written that the English working classes were generally liars. | A un incontro con dei lavoratori, qualcuno gli chiese se avesse davvero scritto che le classi lavoratrici inglesi erano in genere bugiarde.
Mill simply answered, "I did," and the audience, surprised by his honesty, broke into applause. | Mill rispose semplicemente: «Sì», e il pubblico, sorpreso dalla sua onestà, scoppiò in un applauso.
He served for only three years, but he used his position to defend the rights of women, of Irish farmers, and of the black population of Jamaica, which had been brutally repressed by a British governor. | Restò in carica solo tre anni, ma usò la sua posizione per difendere i diritti delle donne, dei contadini irlandesi e della popolazione nera della Giamaica, che era stata repressa brutalmente da un governatore britannico.
`,
    glossary: `
democracy and its dangers=la democrazia e i suoi pericoli; a democrat=un democratico; a worried one=un democratico preoccupato; with great admiration=con grande ammirazione; Democracy in America=La democrazia in America (di Tocqueville); Alexis de Tocqueville=Alexis de Tocqueville (pensatore francese); a new kind of conformism=un nuovo tipo di conformismo; Considerations on Representative Government=Considerazioni sul governo rappresentativo; tried to design=cercò di progettare; avoid these dangers=evitasse questi pericoli
the best form of government=la forma di governo migliore; take part=partecipano; for two reasons=per due ragioni; the best guardians of their own interests=le migliori custodi dei propri interessi; have no voice=non ha voce; easily ignored=facilmente ignorato; participation educates=la partecipazione educa; public problems=problemi pubblici; serves on a jury=fa parte di una giuria; sense of responsibility=senso di responsabilità
at the same time=allo stesso tempo; the ignorance of voters=l'ignoranza degli elettori; the most numerous class=la classe più numerosa; for its own advantage=a proprio vantaggio; to reduce them=per ridurli; seem strange today=oggi sembrano strane; do simple arithmetic=fare semplici calcoli; extra votes=voti in più; with more education=più istruite; the secret ballot=il voto segreto; a public duty=un dovere pubblico; a private right=un diritto privato; ahead of their time=in anticipo sui tempi; proportional representation=rappresentanza proporzionale; elect their own representatives=eleggere i propri rappresentanti; the vote for women=il voto per le donne
was elected to Parliament=fu eletto al Parlamento; for Westminster=per il collegio di Westminster; Westminster=Westminster (quartiere di Londra); spend money on his campaign=spendere soldi per la campagna elettorale; visit the voters=andare a trovare gli elettori; a meeting with workers=un incontro con dei lavoratori; the English working classes=le classi lavoratrici inglesi; generally liars=in genere bugiarde; I did=sì (l'ho scritto); broke into applause=scoppiò in un applauso; served for only three years=restò in carica solo tre anni; Irish farmers=contadini irlandesi; the black population of Jamaica=la popolazione nera della Giamaica; brutally repressed=repressa brutalmente; a British governor=un governatore britannico
`,
  },
]);
