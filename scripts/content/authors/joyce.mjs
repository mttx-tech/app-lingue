// James Joyce: vita e spiegazione delle opere principali, tutti testi scritti da noi (livello B2).
import { withGlossaries } from './glossary.mjs';

const WORDS = `
James=James (nome); Joyce=Joyce (cognome); Joyce's=di Joyce
Aires=Aires (Buenos Aires); Austria-Hungary=Austria-Ungheria; Barnacle=Barnacle (cognome); Belvedere=Belvedere (collegio); Blazes=Blazes (soprannome); Bloom=Bloom (cognome); Bloom's=di Bloom; Boylan=Boylan (cognome); Buenos=Buenos (Buenos Aires); Charles=Charles (nome); Clongowes=Clongowes (collegio); Conroy=Conroy (cognome); Crete=Creta; Dedalus=Dedalus (cognome); Dublin=Dublino; Dubliners=dublinesi (Gente di Dublino); fifty-ninth=cinquantanovesimo; Finnegans=di Finnegan; Furey=Furey (cognome); Gabriel=Gabriel (nome); Galway=Galway (città irlandese); Gell-Mann=Gell-Mann (cognome); Giambattista=Giambattista (nome); Giorgio=Giorgio (nome); Homer's=di Omero; Hungarian=ungherese; Ireland=Irlanda; Irish=irlandese; Italian=italiano; Italo=Italo (nome); John=John (nome); Leopold=Leopold (nome); Lucia=Lucia (nome); Michael=Michael (nome); Molly=Molly (nome); Murray=Murray (nome); Nora=Nora (nome); Odysseus=Odisseo; Odyssey=Odissea; Parnell=Parnell (cognome); Rudy=Rudy (nome); Shakespeare=Shakespeare; Stephen=Stephen (nome); Stewart=Stewart (secondo nome); Svevo=Svevo (scrittore triestino); Sylvia=Sylvia (nome); Trieste=Trieste; Ulysses=Ulisse; Vico=Vico (filosofo napoletano); Woolsey=Woolsey (cognome); Zurich=Zurigo
`;

export default {
  author: {
    slug: 'joyce',
    name: 'James Joyce',
    born: 1882,
    died: 1941,
    country: 'Irlanda',
    summary: "Scrittore irlandese che rivoluzionò il romanzo: in Gente di Dublino, nel Ritratto e nell'Ulisse raccontò la sua città da dentro la mente dei personaggi.",
    voice: 'en-GB-Wavenet-D',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of James Joyce',
      titleIt: 'La vita di James Joyce',
      body: `
James Joyce was born on February 2, 1882, in Rathgar, a suburb of Dublin, the eldest of ten surviving children. | James Joyce nacque il 2 febbraio 1882 a Rathgar, un sobborgo di Dublino, primo di dieci figli sopravvissuti.
His father, John, was a charming and talented man, but he drank too much and lost his money, so the family moved many times, each time to a poorer house. | Il padre, John, era un uomo affascinante e dotato, ma beveva troppo e perse i suoi soldi, così la famiglia traslocò molte volte, ogni volta in una casa più povera.
James was educated by the Jesuits, first at Clongowes Wood College and then at Belvedere College, and he later studied modern languages at University College Dublin. | James studiò dai gesuiti, prima al Clongowes Wood College e poi al Belvedere College, e più tardi studiò lingue moderne all'University College di Dublino.
He was a brilliant student, but he rejected the Catholic Church, Irish nationalism, and everything that he felt limited his freedom as an artist. | Era uno studente brillante, ma rifiutò la Chiesa cattolica, il nazionalismo irlandese e tutto ciò che sentiva come un limite alla sua libertà di artista.

On June 16, 1904, he went out for the first time with Nora Barnacle, a young woman from Galway who worked as a chambermaid in a hotel. | Il 16 giugno 1904 uscì per la prima volta con Nora Barnacle, una giovane di Galway che lavorava come cameriera in un albergo.
A few months later they left Ireland together, and Joyce would return only for short visits. | Pochi mesi dopo lasciarono l'Irlanda insieme, e Joyce sarebbe tornato solo per brevi visite.
They settled in Trieste, then part of Austria-Hungary, where Joyce taught English for about ten years and where their two children, Giorgio and Lucia, were born. | Si stabilirono a Trieste, allora parte dell'Austria-Ungheria, dove Joyce insegnò inglese per circa dieci anni e dove nacquero i due figli, Giorgio e Lucia.
In Trieste he spoke Italian at home with his family, and one of his private students was the writer Italo Svevo, who became his friend. | A Trieste in famiglia parlava italiano, e uno dei suoi allievi privati fu lo scrittore Italo Svevo, che diventò suo amico.

During the First World War the family moved to neutral Zurich, and in 1920 to Paris, which became the center of Joyce's literary life. | Durante la Prima guerra mondiale la famiglia si trasferì nella neutrale Zurigo, e nel 1920 a Parigi, che diventò il centro della vita letteraria di Joyce.
Publishing his books was always a struggle: publishers and printers were afraid of his frank language and of his portraits of real people. | Pubblicare i suoi libri fu sempre una lotta: editori e tipografi avevano paura del suo linguaggio esplicito e dei ritratti di persone reali.
Dubliners appeared only in 1914, after almost ten years of refusals, and Ulysses was published in Paris in 1922 by Sylvia Beach, an American who owned a bookshop called Shakespeare and Company. | Gente di Dublino uscì solo nel 1914, dopo quasi dieci anni di rifiuti, e l'Ulisse fu pubblicato a Parigi nel 1922 da Sylvia Beach, un'americana che possedeva una libreria chiamata Shakespeare and Company.

His later years were difficult. | Gli ultimi anni furono difficili.
He suffered from serious eye problems and had more than ten operations, often working with a magnifying glass, and his daughter Lucia was diagnosed with a severe mental illness. | Soffriva di gravi problemi agli occhi e subì più di dieci operazioni, lavorando spesso con una lente d'ingrandimento, e alla figlia Lucia fu diagnosticata una grave malattia mentale.
He spent seventeen years on his last book, Finnegans Wake, which appeared in 1939. | Dedicò diciassette anni al suo ultimo libro, La veglia di Finnegan, uscito nel 1939.
When the Second World War began, the family escaped to Zurich again, and there Joyce died on January 13, 1941, less than three weeks before his fifty-ninth birthday. | Quando cominciò la Seconda guerra mondiale la famiglia fuggì di nuovo a Zurigo, e lì Joyce morì il 13 gennaio 1941, meno di tre settimane prima di compiere cinquantanove anni.
Although he lived abroad for most of his adult life, he wrote only about Dublin: he once said that he wanted to describe Dublin so completely that, if the city disappeared, it could be rebuilt from his book. | Benché avesse vissuto all'estero per gran parte della sua vita adulta, scrisse solo di Dublino: disse una volta di voler descrivere Dublino in modo così completo che, se la città fosse scomparsa, la si sarebbe potuta ricostruire dal suo libro.
`,
      glossary: `
Finnegans Wake=La veglia di Finnegan; wake=veglia
the life of James Joyce=la vita di James Joyce; on February 2, 1882=il 2 febbraio 1882; Rathgar=Rathgar (quartiere di Dublino); a suburb of Dublin=un sobborgo di Dublino; the eldest of ten surviving children=primo di dieci figli sopravvissuti; charming and talented=affascinante e dotato; drank too much=beveva troppo; lost his money=perse i suoi soldi; moved many times=traslocò molte volte; a poorer house=una casa più povera; was educated by the Jesuits=studiò dai gesuiti; Clongowes Wood College=Clongowes Wood College (collegio dei gesuiti); Belvedere College=Belvedere College (scuola dei gesuiti a Dublino); modern languages=lingue moderne; University College Dublin=University College di Dublino; a brilliant student=uno studente brillante; the Catholic Church=la Chiesa cattolica; Irish nationalism=il nazionalismo irlandese; limited his freedom=limitava la sua libertà; as an artist=di artista
on June 16, 1904=il 16 giugno 1904; went out for the first time=uscì per la prima volta; Nora Barnacle=Nora Barnacle (compagna e poi moglie di Joyce); a young woman from Galway=una giovane di Galway; worked as a chambermaid=lavorava come cameriera; a few months later=pochi mesi dopo; left Ireland together=lasciarono l'Irlanda insieme; short visits=brevi visite; settled in Trieste=si stabilirono a Trieste; part of Austria-Hungary=parte dell'Austria-Ungheria; for about ten years=per circa dieci anni; their two children=i due figli; Giorgio and Lucia=Giorgio e Lucia; spoke Italian at home=in famiglia parlava italiano; his private students=i suoi allievi privati; Italo Svevo=Italo Svevo (scrittore triestino)
the First World War=la Prima guerra mondiale; neutral Zurich=la neutrale Zurigo; the center of=il centro di; Joyce's literary life=la vita letteraria di Joyce; a struggle=una lotta; publishers and printers=editori e tipografi; frank language=linguaggio esplicito; portraits of real people=ritratti di persone reali; Dubliners=Gente di Dublino (1914); almost ten years of refusals=quasi dieci anni di rifiuti; Ulysses=Ulisse (1922); Sylvia Beach=Sylvia Beach (libraia ed editrice americana); owned a bookshop=possedeva una libreria; Shakespeare and Company=Shakespeare and Company (libreria di Parigi)
his later years=gli ultimi anni; serious eye problems=gravi problemi agli occhi; more than ten operations=più di dieci operazioni; a magnifying glass=una lente d'ingrandimento; was diagnosed with=le fu diagnosticata; a severe mental illness=una grave malattia mentale; seventeen years=diciassette anni; his last book=il suo ultimo libro; Finnegans Wake=La veglia di Finnegan (1939); the Second World War=la Seconda guerra mondiale; escaped to Zurich again=fuggì di nuovo a Zurigo; on January 13, 1941=il 13 gennaio 1941; his fifty-ninth birthday=il suo cinquantanovesimo compleanno; lived abroad=visse all'estero; most of his adult life=gran parte della sua vita adulta; it could be rebuilt=la si sarebbe potuta ricostruire
`,
    },
    {
      slug: 'dubliners',
      level: 'B2',
      work: true,
      title: 'Dubliners',
      titleIt: 'Gente di Dublino',
      body: `
Dubliners is a collection of fifteen short stories about ordinary people in Dublin at the beginning of the twentieth century. | Gente di Dublino è una raccolta di quindici racconti su persone comuni della Dublino di inizio Novecento.
Joyce wrote most of them in 1904 and 1905, but no publisher dared to print them, because they mentioned real places, real pubs, and even the king, and because some details seemed immoral. | Joyce li scrisse quasi tutti nel 1904 e nel 1905, ma nessun editore osava stamparli, perché nominavano luoghi reali, pub reali e perfino il re, e perché alcuni dettagli sembravano immorali.
The book finally appeared in London in 1914. | Il libro uscì finalmente a Londra nel 1914.

The stories are arranged in a careful order: first childhood, then adolescence, then mature life, and finally public life. | I racconti sono disposti in un ordine preciso: prima l'infanzia, poi l'adolescenza, poi la vita adulta e infine la vita pubblica.
Joyce said that he wanted to write a chapter of the moral history of his country, and that he had chosen Dublin because it seemed to him the center of paralysis. | Joyce disse che voleva scrivere un capitolo della storia morale del suo paese, e che aveva scelto Dublino perché gli sembrava il centro della paralisi.
His characters dream of escape, love, or a better life, but they are blocked by poverty, by the Church, by their families, or by their own fear. | I suoi personaggi sognano la fuga, l'amore o una vita migliore, ma sono bloccati dalla povertà, dalla Chiesa, dalla famiglia o dalla loro stessa paura.
In "Eveline," for example, a young woman agrees to leave for Buenos Aires with a sailor who loves her, but at the last moment, at the port, she cannot move, and she watches him go. | In «Eveline», per esempio, una giovane accetta di partire per Buenos Aires con un marinaio che la ama, ma all'ultimo momento, al porto, non riesce a muoversi, e lo guarda andare via.
In "Araby," a boy goes to a bazaar to buy a present for the girl he admires, but he arrives too late, when the lights are going out, and he suddenly sees his love as foolish and vain. | In «Arabia», un ragazzo va a una fiera per comprare un regalo alla ragazza che ammira, ma arriva troppo tardi, quando si spengono le luci, e all'improvviso vede il suo amore come sciocco e vano.

These moments of sudden understanding are what Joyce called epiphanies. | Questi momenti di comprensione improvvisa sono ciò che Joyce chiamava epifanie.
Nothing dramatic happens, but a small gesture or a few words reveal the truth of a whole life. | Non succede niente di drammatico, ma un piccolo gesto o poche parole rivelano la verità di una vita intera.
The style is simple and precise, almost cold, and the narrator never comments or judges: the reader must see the meaning alone. | Lo stile è semplice e preciso, quasi freddo, e il narratore non commenta né giudica mai: il lettore deve vedere il significato da solo.

The last and longest story, "The Dead," is considered one of the finest short stories in English. | L'ultimo e più lungo racconto, «I morti», è considerato uno dei racconti più belli della lingua inglese.
Gabriel Conroy, an educated and rather proud man, attends the annual Christmas party given by his two old aunts. | Gabriel Conroy, un uomo colto e piuttosto orgoglioso, partecipa alla festa annuale di Natale data dalle sue due vecchie zie.
At the end of the evening, he hopes for a romantic night with his wife, Gretta, but she is lost in her thoughts because a song has reminded her of Michael Furey, a boy who loved her when she was young. | Alla fine della serata spera in una notte romantica con la moglie, Gretta, ma lei è persa nei suoi pensieri perché una canzone le ha ricordato Michael Furey, un ragazzo che l'amava quando era giovane.
He was ill, and he stood in the rain outside her window to see her before she left, and he died soon after, at seventeen. | Era malato, rimase sotto la pioggia davanti alla sua finestra per vederla prima che lei partisse, e morì poco dopo, a diciassette anni.
Gabriel realizes that he has never loved anyone with such passion, and as he watches the snow falling all over Ireland, on the living and the dead, his pride dissolves into a quiet sense of human fragility. | Gabriel si rende conto di non aver mai amato nessuno con una tale passione, e mentre guarda la neve che cade su tutta l'Irlanda, sui vivi e sui morti, il suo orgoglio si scioglie in un quieto senso della fragilità umana.
`,
      glossary: `
present=regalo; late=tardi; lights=luci
a collection of fifteen short stories=una raccolta di quindici racconti; ordinary people=persone comuni; at the beginning of the twentieth century=all'inizio del Novecento; most of them=quasi tutti; no publisher dared=nessun editore osava; real places, real pubs=luoghi reali, pub reali; even the king=perfino il re; some details=alcuni dettagli; seemed immoral=sembravano immorali; finally appeared=uscì finalmente
are arranged in a careful order=sono disposti in un ordine preciso; mature life=la vita adulta; public life=la vita pubblica; a chapter of the moral history=un capitolo della storia morale; the center of paralysis=il centro della paralisi; dream of escape=sognano la fuga; a better life=una vita migliore; are blocked by poverty=sono bloccati dalla povertà; their own fear=la loro stessa paura; Eveline=Eveline (racconto); agrees to leave=accetta di partire; Buenos Aires=Buenos Aires; at the last moment=all'ultimo momento; at the port=al porto; cannot move=non riesce a muoversi; watches him go=lo guarda andare via; Araby=Arabia (racconto; nome di una fiera); a bazaar=una fiera di beneficenza; a present for the girl=un regalo per la ragazza; arrives too late=arriva troppo tardi; the lights are going out=si spengono le luci; foolish and vain=sciocco e vano
moments of sudden understanding=momenti di comprensione improvvisa; epiphanies=epifanie (rivelazioni improvvise); nothing dramatic happens=non succede niente di drammatico; a small gesture=un piccolo gesto; a few words=poche parole; a whole life=una vita intera; simple and precise=semplice e preciso; almost cold=quasi freddo; never comments or judges=non commenta né giudica mai; see the meaning alone=vedere il significato da solo
the last and longest story=l'ultimo e più lungo racconto; The Dead=I morti (racconto); one of the finest short stories=uno dei racconti più belli; in English=della lingua inglese; Gabriel Conroy=Gabriel Conroy (protagonista del racconto); educated and rather proud=colto e piuttosto orgoglioso; the annual Christmas party=la festa annuale di Natale; his two old aunts=le sue due vecchie zie; at the end of the evening=alla fine della serata; a romantic night=una notte romantica; Gretta=Gretta (moglie di Gabriel); lost in her thoughts=persa nei suoi pensieri; a song has reminded her=una canzone le ha ricordato; Michael Furey=Michael Furey (il ragazzo amato da Gretta); stood in the rain=rimase sotto la pioggia; outside her window=davanti alla sua finestra; soon after=poco dopo; at seventeen=a diciassette anni; with such passion=con una tale passione; the snow falling=la neve che cade; all over Ireland=su tutta l'Irlanda; the living and the dead=i vivi e i morti; his pride dissolves=il suo orgoglio si scioglie; a quiet sense=un quieto senso; human fragility=la fragilità umana
`,
    },
    {
      slug: 'portrait',
      level: 'B2',
      work: true,
      title: 'A Portrait of the Artist as a Young Man',
      titleIt: "Ritratto dell'artista da giovane",
      body: `
A Portrait of the Artist as a Young Man, published in 1916, is Joyce's first novel and a fictional version of his own youth. | Ritratto dell'artista da giovane, pubblicato nel 1916, è il primo romanzo di Joyce e una versione romanzata della sua giovinezza.
Its hero, Stephen Dedalus, takes his surname from Daedalus, the craftsman of Greek mythology who built wings to escape from the island of Crete. | Il protagonista, Stephen Dedalus, prende il cognome da Dedalo, l'artigiano della mitologia greca che costruì le ali per fuggire dall'isola di Creta.
Like him, Stephen will try to fly away from the prison of his country. | Come lui, Stephen cercherà di volare via dalla prigione del suo paese.

The novel follows Stephen from his earliest memories to his early twenties, and its language grows with him. | Il romanzo segue Stephen dai primi ricordi fino ai vent'anni, e il suo linguaggio cresce con lui.
The first page is written in the simple words of a small child, with a nursery story about a cow coming down the road, while the last chapters contain complex arguments about beauty and art. | La prima pagina è scritta con le parole semplici di un bambino piccolo, con una favola su una mucca che scende lungo la strada, mentre gli ultimi capitoli contengono discussioni complesse sulla bellezza e sull'arte.
Joyce does not describe Stephen from the outside: he shows the world through his senses, his feelings, and his thoughts. | Joyce non descrive Stephen dall'esterno: mostra il mondo attraverso i suoi sensi, i suoi sentimenti e i suoi pensieri.

At his boarding school, the young Stephen is unjustly punished by a priest, and he bravely complains to the rector. | Al collegio il piccolo Stephen viene punito ingiustamente da un prete, e con coraggio si lamenta con il rettore.
At home, he witnesses a violent argument at Christmas dinner about Charles Stewart Parnell, the Irish political leader who had been abandoned by the Church after a scandal, and he discovers that politics and religion can divide a family. | A casa assiste a una lite violenta durante il pranzo di Natale su Charles Stewart Parnell, il leader politico irlandese abbandonato dalla Chiesa dopo uno scandalo, e scopre che la politica e la religione possono dividere una famiglia.
As a teenager, he visits prostitutes, and then, terrified by a long sermon on the torments of hell, he confesses and tries to live like a saint. | Da adolescente frequenta le prostitute, e poi, terrorizzato da una lunga predica sui tormenti dell'inferno, si confessa e cerca di vivere come un santo.
His teachers even suggest that he should become a priest. | I suoi insegnanti gli suggeriscono perfino di farsi prete.

The turning point comes when he sees a girl standing in the sea, like a beautiful wild bird. | La svolta arriva quando vede una ragazza in piedi nel mare, come un bellissimo uccello selvatico.
In this moment of ecstasy, he understands that his true calling is not the priesthood but art: he will create beauty out of life. | In questo momento di estasi capisce che la sua vera vocazione non è il sacerdozio ma l'arte: creerà bellezza dalla vita.
At the university, he develops his own theory of art and refuses to serve his family, his country, or his Church. | All'università sviluppa una sua teoria dell'arte e si rifiuta di servire la famiglia, la patria o la Chiesa.
He declares that he will defend himself using only three weapons: silence, exile, and cunning. | Dichiara che si difenderà usando solo tre armi: il silenzio, l'esilio e l'astuzia.
The novel ends with pages from his diary as he prepares to leave Ireland, determined to forge the conscience of his people. | Il romanzo si chiude con le pagine del suo diario mentre si prepara a lasciare l'Irlanda, deciso a forgiare la coscienza della sua gente.
Joyce looks at his young hero with sympathy but also with irony: Stephen is talented, but also proud and sometimes ridiculous. | Joyce guarda il suo giovane eroe con simpatia ma anche con ironia: Stephen ha talento, ma è anche orgoglioso e a volte ridicolo.
`,
      glossary: `
calling=vocazione
A Portrait of the Artist as a Young Man=Ritratto dell'artista da giovane (1916); Joyce's first novel=il primo romanzo di Joyce; a fictional version=una versione romanzata; his own youth=la sua giovinezza; its hero=il protagonista; Stephen Dedalus=Stephen Dedalus (alter ego di Joyce); takes his surname from=prende il cognome da; Daedalus=Dedalo; the craftsman of Greek mythology=l'artigiano della mitologia greca; built wings=costruì le ali; the island of Crete=l'isola di Creta; fly away=volare via; the prison of his country=la prigione del suo paese
his earliest memories=i primi ricordi; his early twenties=i vent'anni; grows with him=cresce con lui; the first page=la prima pagina; a small child=un bambino piccolo; a nursery story=una favola per bambini; a cow coming down the road=una mucca che scende lungo la strada; the last chapters=gli ultimi capitoli; complex arguments=discussioni complesse; beauty and art=la bellezza e l'arte; from the outside=dall'esterno; through his senses=attraverso i suoi sensi
at his boarding school=al collegio; the young Stephen=il piccolo Stephen; unjustly punished=punito ingiustamente; by a priest=da un prete; bravely complains=con coraggio si lamenta; the rector=il rettore; witnesses a violent argument=assiste a una lite violenta; at Christmas dinner=durante il pranzo di Natale; Charles Stewart Parnell=Charles Stewart Parnell (leader del nazionalismo irlandese); the Irish political leader=il leader politico irlandese; had been abandoned by the Church=era stato abbandonato dalla Chiesa; after a scandal=dopo uno scandalo; politics and religion=la politica e la religione; divide a family=dividere una famiglia; as a teenager=da adolescente; visits prostitutes=frequenta le prostitute; terrified by=terrorizzato da; a long sermon=una lunga predica; the torments of hell=i tormenti dell'inferno; live like a saint=vivere come un santo; become a priest=farsi prete
the turning point=la svolta; standing in the sea=in piedi nel mare; a beautiful wild bird=un bellissimo uccello selvatico; this moment of ecstasy=questo momento di estasi; his true calling=la sua vera vocazione; the priesthood=il sacerdozio; create beauty out of life=creare bellezza dalla vita; his own theory of art=una sua teoria dell'arte; refuses to serve=si rifiuta di servire; defend himself=difendersi; three weapons=tre armi; silence, exile, and cunning=il silenzio, l'esilio e l'astuzia; pages from his diary=le pagine del suo diario; prepares to leave Ireland=si prepara a lasciare l'Irlanda; determined to=deciso a; forge the conscience of his people=forgiare la coscienza della sua gente; his young hero=il suo giovane eroe; with sympathy=con simpatia; with irony=con ironia; proud and sometimes ridiculous=orgoglioso e a volte ridicolo
`,
    },
    {
      slug: 'ulysses-story',
      level: 'B2',
      work: true,
      title: 'Ulysses: One Day in Dublin',
      titleIt: "L'Ulisse: un giorno a Dublino",
      body: `
Ulysses, published in 1922, is often considered the most important novel of the twentieth century, and also one of the most difficult. | L'Ulisse, pubblicato nel 1922, è spesso considerato il romanzo più importante del Novecento, e anche uno dei più difficili.
It is more than seven hundred pages long, but its story covers only a single day: June 16, 1904, the day of Joyce's first walk with Nora. | È lungo più di settecento pagine, ma la sua storia copre un solo giorno: il 16 giugno 1904, il giorno della prima passeggiata di Joyce con Nora.
Today, every year on June 16, admirers in Dublin and all over the world celebrate Bloomsday, named after the novel's hero, by dressing in the clothes of the time and visiting the places in the book. | Oggi, ogni anno il 16 giugno, gli ammiratori a Dublino e in tutto il mondo celebrano il Bloomsday, che prende il nome dal protagonista del romanzo, vestendosi con abiti dell'epoca e visitando i luoghi del libro.

The title refers to Homer's Odyssey, and each of the eighteen episodes corresponds to an adventure of Ulysses, whose Greek name is Odysseus. | Il titolo rimanda all'Odissea di Omero, e ciascuno dei diciotto episodi corrisponde a un'avventura di Ulisse, il cui nome greco è Odisseo.
But Joyce's hero is not a king or a warrior. | Ma l'eroe di Joyce non è un re né un guerriero.
He is Leopold Bloom, a thirty-eight-year-old man who sells advertisements for a newspaper, the son of a Hungarian Jewish immigrant, kind, curious, and a little lonely. | È Leopold Bloom, un uomo di trentotto anni che vende spazi pubblicitari per un giornale, figlio di un immigrato ebreo ungherese, gentile, curioso e un po' solo.
His long walk through Dublin, from morning to night, is a modern version of the long journey home of the Greek hero. | La sua lunga camminata per Dublino, dalla mattina alla sera, è una versione moderna del lungo viaggio di ritorno dell'eroe greco.

The book also follows Stephen Dedalus, the young artist of the Portrait, who has come back from Paris because his mother was dying. | Il libro segue anche Stephen Dedalus, il giovane artista del Ritratto, che è tornato da Parigi perché sua madre stava morendo.
He feels guilty because he refused to pray at her deathbed, and he is like Telemachus, the son of Ulysses, searching for a father. | Si sente in colpa perché si è rifiutato di pregare al suo capezzale, ed è come Telemaco, il figlio di Ulisse, in cerca di un padre.
Bloom, for his part, is still grieving for his son Rudy, who died eleven years earlier, only eleven days after his birth. | Bloom, dal canto suo, piange ancora il figlio Rudy, morto undici anni prima, ad appena undici giorni dalla nascita.

During the day, Bloom prepares breakfast for his wife, attends the funeral of a friend, works in a newspaper office, eats lunch, and visits the library. | Durante la giornata Bloom prepara la colazione alla moglie, va al funerale di un amico, lavora nella redazione di un giornale, pranza e va in biblioteca.
All day he tries not to think about one thing: at four o'clock his wife, Molly, a singer, will receive her lover, Blazes Boylan, at home. | Tutto il giorno cerca di non pensare a una cosa: alle quattro sua moglie Molly, una cantante, riceverà a casa l'amante, Blazes Boylan.
In a pub, a violent nationalist attacks him because he is Jewish, and Bloom bravely replies that the opposite of hatred is love. | In un pub un nazionalista violento lo aggredisce perché è ebreo, e Bloom risponde con coraggio che il contrario dell'odio è l'amore.
Late at night, in the red-light district, he meets Stephen, who is drunk, protects him like a father, and takes him home for a cup of cocoa. | A notte fonda, nel quartiere a luci rosse, incontra Stephen, che è ubriaco, lo protegge come un padre e lo porta a casa per una tazza di cacao.

The last episode belongs to Molly, who lies awake in bed beside her sleeping husband. | L'ultimo episodio appartiene a Molly, che è sveglia a letto accanto al marito addormentato.
Her thoughts flow freely about her past, her lovers, and her husband, and in the end she remembers the day when Bloom asked her to marry him and she said yes. | I suoi pensieri scorrono liberi sul passato, sugli amanti e sul marito, e alla fine ricorda il giorno in cui Bloom le chiese di sposarlo e lei disse sì.
The novel ends with that word, "yes," an affirmation of life despite all its failures. | Il romanzo termina con quella parola, «sì», un'affermazione della vita nonostante tutti i suoi fallimenti.
`,
      glossary: `
late=tardi; lies=è sdraiata, giace
Ulysses: One Day in Dublin=L'Ulisse: un giorno a Dublino; often considered=spesso considerato; the most important novel=il romanzo più importante; the twentieth century=il Novecento; one of the most difficult=uno dei più difficili; more than seven hundred pages long=lungo più di settecento pagine; covers only a single day=copre un solo giorno; Joyce's first walk with Nora=la prima passeggiata di Joyce con Nora; every year=ogni anno; admirers=gli ammiratori; all over the world=in tutto il mondo; Bloomsday=Bloomsday (la festa dell'Ulisse, il 16 giugno); named after=che prende il nome da; the novel's hero=il protagonista del romanzo; dressing in the clothes of the time=vestendosi con abiti dell'epoca; the places in the book=i luoghi del libro
refers to=rimanda a; Homer's Odyssey=l'Odissea di Omero; the eighteen episodes=i diciotto episodi; corresponds to=corrisponde a; an adventure of Ulysses=un'avventura di Ulisse; whose Greek name is Odysseus=il cui nome greco è Odisseo; a king or a warrior=un re né un guerriero; Leopold Bloom=Leopold Bloom (protagonista dell'Ulisse); a thirty-eight-year-old man=un uomo di trentotto anni; sells advertisements=vende spazi pubblicitari; a Hungarian Jewish immigrant=un immigrato ebreo ungherese; kind, curious=gentile, curioso; a little lonely=un po' solo; his long walk=la sua lunga camminata; from morning to night=dalla mattina alla sera; the long journey home=il lungo viaggio di ritorno; the Greek hero=l'eroe greco
the young artist=il giovane artista; the Portrait=il Ritratto; has come back from Paris=è tornato da Parigi; his mother was dying=sua madre stava morendo; feels guilty=si sente in colpa; refused to pray=si è rifiutato di pregare; at her deathbed=al suo capezzale; Telemachus=Telemaco; searching for a father=in cerca di un padre; for his part=dal canto suo; still grieving for=piange ancora; his son Rudy=il figlio Rudy; eleven years earlier=undici anni prima; only eleven days after his birth=ad appena undici giorni dalla nascita
during the day=durante la giornata; prepares breakfast=prepara la colazione; attends the funeral=va al funerale; a newspaper office=la redazione di un giornale; eats lunch=pranza; all day=tutto il giorno; at four o'clock=alle quattro; Molly=Molly (moglie di Bloom); a singer=una cantante; her lover=l'amante; Blazes Boylan=Blazes Boylan (l'amante di Molly); in a pub=in un pub; a violent nationalist=un nazionalista violento; attacks him=lo aggredisce; because he is Jewish=perché è ebreo; bravely replies=risponde con coraggio; the opposite of hatred is love=il contrario dell'odio è l'amore; late at night=a notte fonda; the red-light district=il quartiere a luci rosse; who is drunk=che è ubriaco; like a father=come un padre; takes him home=lo porta a casa; a cup of cocoa=una tazza di cacao
the last episode=l'ultimo episodio; belongs to=appartiene a; lies awake in bed=è sveglia a letto; her sleeping husband=il marito addormentato; flow freely=scorrono liberi; her past, her lovers=il passato, gli amanti; asked her to marry him=le chiese di sposarlo; said yes=disse sì; ends with that word=termina con quella parola; an affirmation of life=un'affermazione della vita; despite all its failures=nonostante tutti i suoi fallimenti
`,
    },
    {
      slug: 'ulysses-style',
      level: 'B2',
      work: true,
      title: "Joyce's Style: Ulysses and Finnegans Wake",
      titleIt: "Lo stile di Joyce: l'Ulisse e La veglia di Finnegan",
      body: `
What makes Ulysses revolutionary is not the story, which is simple, but the way it is told. | Ciò che rende rivoluzionario l'Ulisse non è la storia, che è semplice, ma il modo in cui è raccontata.
Joyce wanted to show not only what people do, but everything that passes through their minds: memories, desires, fears, songs, advertisements, and fragments of sentences. | Joyce voleva mostrare non solo ciò che le persone fanno, ma tutto ciò che passa nella loro mente: ricordi, desideri, paure, canzoni, pubblicità e frammenti di frasi.
To do this he used the technique called stream of consciousness, or interior monologue, in which the reader hears a character's thoughts directly, in the disordered way they really occur. | Per farlo usò la tecnica chiamata flusso di coscienza, o monologo interiore, in cui il lettore sente direttamente i pensieri di un personaggio, nel modo disordinato in cui si presentano davvero.

The most famous example is Molly Bloom's monologue at the end of the book. | L'esempio più famoso è il monologo di Molly Bloom alla fine del libro.
It is more than forty pages long and divided into only eight enormous sentences, with almost no punctuation, so that her thoughts seem to flow like a river. | È lungo più di quaranta pagine e diviso in sole otto frasi enormi, quasi senza punteggiatura, così che i suoi pensieri sembrano scorrere come un fiume.
But each episode of the novel has a different style. | Ma ogni episodio del romanzo ha uno stile diverso.
One imitates the headlines of a newspaper, another is written like a play, and another, set in a maternity hospital, imitates the history of English prose from the Middle Ages to modern slang, like a baby growing in the womb. | Uno imita i titoli di un giornale, un altro è scritto come un'opera teatrale, e un altro, ambientato in un reparto di maternità, imita la storia della prosa inglese dal Medioevo allo slang moderno, come un bambino che cresce nel grembo.
Joyce joked that he had put in so many puzzles that professors would be busy for centuries arguing about what he meant. | Joyce scherzava dicendo di aver inserito così tanti enigmi che i professori sarebbero stati occupati per secoli a discutere su che cosa intendesse.

Because of its sexual content, Ulysses was banned in the United States and in Britain, and copies were seized and burned. | A causa del contenuto sessuale, l'Ulisse fu vietato negli Stati Uniti e in Gran Bretagna, e le copie furono sequestrate e bruciate.
Only in 1933 did an American judge, John Woolsey, decide that the book was a serious work of art and not obscene, which allowed it to be sold legally. | Solo nel 1933 un giudice americano, John Woolsey, stabilì che il libro era una seria opera d'arte e non era osceno, il che permise di venderlo legalmente.

In his last work, Finnegans Wake, Joyce went even further. | Nella sua ultima opera, La veglia di Finnegan, Joyce andò ancora più in là.
If Ulysses describes a day, Finnegans Wake describes a night, and it is written in the language of dreams. | Se l'Ulisse descrive un giorno, La veglia di Finnegan descrive una notte, ed è scritta nella lingua dei sogni.
Almost every word is a pun that mixes English with dozens of other languages, including Italian, so that a single sentence can have several meanings at once. | Quasi ogni parola è un gioco di parole che mescola l'inglese con decine di altre lingue, tra cui l'italiano, così che una sola frase può avere più significati contemporaneamente.
The book is inspired by the Italian philosopher Giambattista Vico, who believed that history moves in cycles, and so the last sentence of the book continues into the first one. | Il libro si ispira al filosofo italiano Giambattista Vico, secondo cui la storia procede per cicli, e così l'ultima frase del libro continua nella prima.
Very few people have read it from beginning to end, but it has left at least one famous word: the physicist Murray Gell-Mann took the name "quark," for a particle of matter, from a line in the book. | Pochissimi l'hanno letto dall'inizio alla fine, ma ha lasciato almeno una parola famosa: il fisico Murray Gell-Mann prese da un verso del libro il nome «quark» per una particella della materia.
`,
      glossary: `
matter=materia; play=opera teatrale; set=ambientato; Finnegans Wake=La veglia di Finnegan; wake=veglia
Joyce's style=lo stile di Joyce; what makes Ulysses revolutionary=ciò che rende rivoluzionario l'Ulisse; the way it is told=il modo in cui è raccontata; passes through their minds=passa nella loro mente; memories, desires, fears=ricordi, desideri, paure; songs, advertisements=canzoni, pubblicità; fragments of sentences=frammenti di frasi; the technique called=la tecnica chiamata; stream of consciousness=flusso di coscienza; interior monologue=monologo interiore; a character's thoughts=i pensieri di un personaggio; in the disordered way=nel modo disordinato; really occur=si presentano davvero
the most famous example=l'esempio più famoso; Molly Bloom's monologue=il monologo di Molly Bloom; at the end of the book=alla fine del libro; more than forty pages long=lungo più di quaranta pagine; eight enormous sentences=otto frasi enormi; almost no punctuation=quasi senza punteggiatura; flow like a river=scorrere come un fiume; a different style=uno stile diverso; the headlines of a newspaper=i titoli di un giornale; written like a play=scritto come un'opera teatrale; a maternity hospital=un reparto di maternità; English prose=la prosa inglese; the Middle Ages=il Medioevo; modern slang=lo slang moderno; a baby growing in the womb=un bambino che cresce nel grembo; so many puzzles=così tanti enigmi; busy for centuries=occupati per secoli; what he meant=che cosa intendesse
because of its sexual content=a causa del contenuto sessuale; was banned=fu vietato; in Britain=in Gran Bretagna; were seized and burned=furono sequestrate e bruciate; an American judge=un giudice americano; John Woolsey=John Woolsey (giudice federale americano); a serious work of art=una seria opera d'arte; not obscene=non osceno; to be sold legally=venderlo legalmente
his last work=la sua ultima opera; Finnegans Wake=La veglia di Finnegan (1939); went even further=andò ancora più in là; the language of dreams=la lingua dei sogni; almost every word=quasi ogni parola; a pun=un gioco di parole; dozens of other languages=decine di altre lingue; a single sentence=una sola frase; several meanings at once=più significati contemporaneamente; the Italian philosopher=il filosofo italiano; Giambattista Vico=Giambattista Vico (filosofo napoletano); history moves in cycles=la storia procede per cicli; continues into the first one=continua nella prima; very few people=pochissimi; from beginning to end=dall'inizio alla fine; at least one famous word=almeno una parola famosa; the physicist Murray Gell-Mann=il fisico Murray Gell-Mann; quark=quark (particella elementare); a particle of matter=una particella della materia; a line in the book=un verso del libro
`,
    },
  ]),
};
