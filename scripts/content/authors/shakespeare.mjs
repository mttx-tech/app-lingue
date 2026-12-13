// William Shakespeare: vita, pensiero, opere, Sonetto 18, monologo di Amleto.
// Estratti controllati su Project Gutenberg (Sonnets #1041, Hamlet #1524).
export default {
  author: {
    slug: 'shakespeare',
    name: 'William Shakespeare',
    born: 1564,
    died: 1616,
    country: 'Inghilterra',
    summary: 'Il più grande drammaturgo di lingua inglese: tragedie, commedie e sonetti che si leggono e si recitano ancora in tutto il mondo.',
    voice: 'en-GB-Neural2-D',
    portrait: { file: 'shakespeare.jpg', source: 'https://commons.wikimedia.org/wiki/File:Shakespeare.jpg', credit: 'Ritratto Chandos, attribuito a John Taylor, circa 1610' },
  },
  texts: [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of William Shakespeare',
      titleIt: 'La vita di William Shakespeare',
      body: `
William Shakespeare was born in April 1564 in Stratford-upon-Avon, a small market town in the middle of England. | William Shakespeare nacque nell'aprile del 1564 a Stratford-upon-Avon, una piccola città di mercato nel centro dell'Inghilterra.
His father, John, made and sold gloves, and for a time he was one of the most important men in the town. | Suo padre, John, fabbricava e vendeva guanti e per un periodo fu uno degli uomini più importanti della città.
William probably studied at the local grammar school, where boys learned Latin and read classical authors such as Ovid. | William studiò probabilmente nella scuola di grammatica della città, dove i ragazzi imparavano il latino e leggevano autori classici come Ovidio.

At eighteen, he married Anne Hathaway, who was eight years older than him. | A diciotto anni sposò Anne Hathaway, che aveva otto anni più di lui.
They had three children: Susanna and the twins Hamnet and Judith. | Ebbero tre figli: Susanna e i gemelli Hamnet e Judith.
Hamnet died in 1596, when he was only eleven, and some critics believe the loss can be felt in the plays Shakespeare wrote afterwards. | Hamnet morì nel 1596, a soli undici anni, e alcuni critici pensano che quel lutto si avverta nelle opere che Shakespeare scrisse dopo.

We know almost nothing about his life between 1585 and 1592, which historians call "the lost years." | Non sappiamo quasi nulla della sua vita tra il 1585 e il 1592, anni che gli storici chiamano «gli anni perduti».
By 1592, however, he was in London, working as an actor and writing plays that were already successful. | Nel 1592, però, era a Londra, dove lavorava come attore e scriveva opere teatrali che avevano già successo.
He became a member and part-owner of a company of actors, which later took the name of the King's Men, because King James I was its patron. | Entrò come socio e comproprietario in una compagnia di attori, che più tardi prese il nome di King's Men («gli uomini del re»), perché ne era protettore il re Giacomo I.
In 1599, the company built the Globe Theatre on the south bank of the Thames, where thousands of Londoners came to watch his plays. | Nel 1599 la compagnia costruì il Globe Theatre sulla riva sud del Tamigi, dove migliaia di londinesi venivano a vedere le sue opere.

Shakespeare became a rich man, and he bought one of the largest houses in Stratford for his family. | Shakespeare diventò ricco e comprò per la famiglia una delle case più grandi di Stratford.
Around 1613, he returned to his hometown, and he died there on April 23, 1616, at the age of fifty-two. | Verso il 1613 tornò nella sua città natale, dove morì il 23 aprile 1616, a cinquantadue anni.
Seven years later, two of his fellow actors collected thirty-six of his plays in a single book, known today as the First Folio. | Sette anni dopo due suoi compagni attori raccolsero trentasei delle sue opere in un unico volume, noto oggi come First Folio.
Without it, about half of his plays, including Macbeth and The Tempest, might have been lost forever. | Senza quel libro circa metà delle sue opere, tra cui Macbeth e La tempesta, sarebbe forse andata perduta per sempre.
In a poem at the beginning of the book, his friend and rival Ben Jonson wrote that Shakespeare "was not of an age, but for all time." | In una poesia all'inizio del libro l'amico e rivale Ben Jonson scrisse che Shakespeare «non apparteneva a un'epoca, ma a tutti i tempi».
`,
      glossary: `
the life of=la vita di; William Shakespeare=William Shakespeare; was born=nacque; in April 1564=nell'aprile del 1564; Stratford-upon-Avon=Stratford-upon-Avon (città inglese sul fiume Avon); a small market town=una piccola città di mercato; in the middle of England=nel centro dell'Inghilterra; made and sold gloves=fabbricava e vendeva guanti; for a time=per un periodo; one of the most important men=uno degli uomini più importanti; grammar school=scuola (secondaria, con il latino); classical authors such as Ovid=autori classici come Ovidio
at eighteen=a diciotto anni; he married=sposò; Anne Hathaway=Anne Hathaway (moglie di Shakespeare); eight years older than him=otto anni più di lui; three children=tre figli; the twins=i gemelli; when he was only eleven=a soli undici anni; some critics believe=alcuni critici pensano; the loss can be felt=quel lutto si avverte; the plays Shakespeare wrote afterwards=le opere che Shakespeare scrisse dopo
we know almost nothing=non sappiamo quasi nulla; between 1585 and 1592=tra il 1585 e il 1592; the lost years=gli anni perduti; by 1592=nel 1592 (già); working as an actor=lavorava come attore; writing plays=scriveva opere teatrali; already successful=già di successo; became a member=entrò come socio; part-owner=comproprietario; a company of actors=una compagnia di attori; took the name of=prese il nome di; the King's Men=King's Men (gli uomini del re); King James I=il re Giacomo I; its patron=il suo protettore; the Globe Theatre=il Globe Theatre (teatro di Shakespeare a Londra); on the south bank of the Thames=sulla riva sud del Tamigi; came to watch=venivano a vedere
became a rich man=diventò ricco; one of the largest houses=una delle case più grandi; around 1613=verso il 1613; returned to his hometown=tornò nella sua città natale; on April 23, 1616=il 23 aprile 1616; at the age of fifty-two=a cinquantadue anni; seven years later=sette anni dopo; his fellow actors=i suoi compagni attori; in a single book=in un unico volume; known today as=noto oggi come; the First Folio=il First Folio (prima raccolta delle opere, 1623); about half of his plays=circa metà delle sue opere; The Tempest=La tempesta; might have been lost forever=sarebbe forse andata perduta per sempre; his friend and rival=l'amico e rivale; Ben Jonson=Ben Jonson (drammaturgo inglese); was not of an age=non apparteneva a un'epoca; but for all time=ma a tutti i tempi
life=vita; William=William (nome); Shakespeare=Shakespeare; born=nato; April=aprile; 1564=1564; Stratford-upon-Avon=Stratford-upon-Avon; small=piccolo; market=mercato; town=città; middle=centro, mezzo; England=Inghilterra; father=padre; John=John (nome); made=fabbricava; sold=vendeva; gloves=guanti; time=periodo, tempo; important=importante; men=uomini; probably=probabilmente; studied=studiò; local=del posto; grammar=grammatica; school=scuola; boys=ragazzi; learned=imparavano; Latin=latino; read=leggevano; classical=classico; authors=autori; Ovid=Ovidio
eighteen=diciotto; married=sposò; Anne=Anne (nome); Hathaway=Hathaway (cognome); eight=otto; years=anni; older=più vecchio; children=figli; Susanna=Susanna (nome); twins=gemelli; Hamnet=Hamnet (nome); Judith=Judith (nome); died=morì; 1596=1596; eleven=undici; critics=critici; believe=pensano; loss=perdita, lutto; felt=sentito; plays=opere teatrali; wrote=scrisse; afterwards=in seguito
know=sappiamo; almost=quasi; nothing=niente; 1585=1585; 1592=1592; historians=storici; call=chiamano; lost=perduto; however=però; London=Londra; working=lavorando; actor=attore; writing=scrivendo; already=già; successful=di successo; became=diventò; member=membro; part-owner=comproprietario; company=compagnia; actors=attori; later=più tardi; took=prese; name=nome; King's=del re; King=re; James=Giacomo; I=primo (dopo un nome di re); patron=protettore; 1599=1599; built=costruì; Globe=globo; Theatre=teatro; south=sud; bank=riva; Thames=Tamigi; thousands=migliaia; Londoners=londinesi; came=venivano; watch=guardare
rich=ricco; man=uomo; bought=comprò; largest=più grande; houses=case; Stratford=Stratford; family=famiglia; around=verso, circa; 1613=1613; returned=tornò; hometown=città natale; 23=23; 1616=1616; age=età; fifty-two=cinquantadue; seven=sette; fellow=compagno; collected=raccolsero; thirty-six=trentasei; single=unico; book=libro; known=noto; today=oggi; First=primo; Folio=in folio (grande formato); without=senza; half=metà; including=tra cui; Macbeth=Macbeth; Tempest=tempesta; might=potrebbe; forever=per sempre; poem at the beginning of the book=poesia all’inizio del libro; poem=poesia; beginning=inizio; friend=amico; rival=rivale; Ben=Ben (nome); Jonson=Jonson (cognome); age=epoca, età
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: "Shakespeare's View of the World",
      titleIt: 'Il mondo secondo Shakespeare',
      body: `
It is surprisingly difficult to say what Shakespeare himself believed. | È sorprendentemente difficile dire che cosa pensasse Shakespeare.
He left no letters, no diaries, and no essays explaining his ideas. | Non lasciò lettere, né diari, né saggi che spiegassero le sue idee.
In his plays, every character speaks with a voice of their own: kings and servants, heroes and murderers, wise men and fools. | Nelle sue opere ogni personaggio parla con una voce propria: re e servi, eroi e assassini, saggi e buffoni.
This is perhaps his greatest gift: the ability to see the world through the eyes of almost anyone. | Forse è questo il suo dono più grande: la capacità di vedere il mondo con gli occhi di quasi chiunque.

Still, certain themes return again and again. | Eppure alcuni temi ritornano di continuo.
He was fascinated by power, and by what it does to the people who want it. | Era affascinato dal potere e da quello che fa alle persone che lo desiderano.
In Macbeth, ambition turns a brave soldier into a murderer who can no longer sleep. | In Macbeth l'ambizione trasforma un soldato coraggioso in un assassino che non riesce più a dormire.
In King Lear, an old king who wants to be flattered loses everything, including his mind. | In Re Lear un vecchio re che vuole essere adulato perde tutto, anche la ragione.
In Othello, jealousy, which the play calls "the green-eyed monster," destroys a man who is loved. | In Otello la gelosia, che il dramma chiama «il mostro dagli occhi verdi», distrugge un uomo che è amato.

Another theme is the difference between appearance and reality. | Un altro tema è la differenza tra apparenza e realtà.
His characters often wear disguises, hide their true feelings, or mistake one person for another. | I suoi personaggi spesso si travestono, nascondono i loro veri sentimenti o scambiano una persona per un'altra.
For Shakespeare, life itself was a kind of theater; as a character says in As You Like It, "All the world's a stage." | Per Shakespeare la vita stessa era una specie di teatro: come dice un personaggio di Come vi piace, «Tutto il mondo è un palcoscenico».

Finally, he loved language more than almost any writer before or since. | Infine, amò la lingua più di quasi ogni altro scrittore, prima e dopo di lui.
Hundreds of English words and phrases, such as "wild-goose chase," appear in writing for the first time in his works. | Centinaia di parole ed espressioni inglesi, come wild-goose chase («ricerca inutile»), compaiono per iscritto per la prima volta nelle sue opere.
Four centuries later, we still use them every day, often without knowing where they come from. | Quattro secoli dopo le usiamo ancora ogni giorno, spesso senza sapere da dove vengono.
`,
      glossary: `
the play calls=il dramma chiama; play=dramma, opera teatrale
view of the world=visione del mondo; it is surprisingly difficult=è sorprendentemente difficile; what Shakespeare himself believed=che cosa pensasse Shakespeare; he left no letters=non lasciò lettere; no diaries=né diari; no essays=né saggi; explaining his ideas=che spiegassero le sue idee; every character=ogni personaggio; with a voice of their own=con una voce propria; kings and servants=re e servi; heroes and murderers=eroi e assassini; wise men and fools=saggi e buffoni; his greatest gift=il suo dono più grande; the ability to=la capacità di; through the eyes of=con gli occhi di; almost anyone=quasi chiunque
certain themes=alcuni temi; return again and again=ritornano di continuo; he was fascinated by=era affascinato da; what it does to=quello che fa a; ambition turns a brave soldier into a murderer=l'ambizione trasforma un soldato coraggioso in un assassino; can no longer sleep=non riesce più a dormire; King Lear=Re Lear; an old king=un vecchio re; wants to be flattered=vuole essere adulato; loses everything=perde tutto; including his mind=anche la ragione; Othello=Otello; jealousy=gelosia; the green-eyed monster=il mostro dagli occhi verdi; destroys a man who is loved=distrugge un uomo che è amato
another theme=un altro tema; the difference between appearance and reality=la differenza tra apparenza e realtà; wear disguises=si travestono; hide their true feelings=nascondono i loro veri sentimenti; mistake one person for another=scambiano una persona per un'altra; life itself=la vita stessa; a kind of theater=una specie di teatro; as a character says=come dice un personaggio; As You Like It=Come vi piace; all the world's a stage=tutto il mondo è un palcoscenico
more than almost any writer=più di quasi ogni altro scrittore; before or since=prima e dopo; hundreds of English words and phrases=centinaia di parole ed espressioni inglesi; such as=come; wild-goose chase=ricerca inutile (letteralmente: caccia all'oca selvatica); appear in writing for the first time=compaiono per iscritto per la prima volta; four centuries later=quattro secoli dopo; every day=ogni giorno; without knowing=senza sapere; where they come from=da dove vengono
Shakespeare's=di Shakespeare; view=visione; world=mondo; surprisingly=sorprendentemente; difficult=difficile; say=dire; Shakespeare=Shakespeare; himself=lui stesso; believed=credeva, pensava; left=lasciò; letters=lettere; diaries=diari; essays=saggi; explaining=che spiegano; ideas=idee; plays=opere teatrali; character=personaggio; speaks=parla; voice=voce; kings=re; servants=servi; heroes=eroi; murderers=assassini; wise=saggio; men=uomini; fools=buffoni, sciocchi; perhaps=forse; greatest=più grande; gift=dono; ability=capacità; see=vedere; eyes=occhi; anyone=chiunque
still=eppure; certain=certi, alcuni; themes=temi; return=ritornano; again=di nuovo; fascinated=affascinato; power=potere; people=persone; want=vogliono; Macbeth=Macbeth; ambition=ambizione; turns=trasforma; brave=coraggioso; soldier=soldato; murderer=assassino; longer=più (no longer: non più); sleep=dormire; King=re; Lear=Lear; old=vecchio; king=re; flattered=adulato; loses=perde; everything=tutto; including=compreso; mind=mente, ragione; calls=chiama; green-eyed=dagli occhi verdi; monster=mostro; destroys=distrugge; man=uomo; loved=amato
theme=tema; difference=differenza; appearance=apparenza; reality=realtà; characters=personaggi; often=spesso; wear=indossano; disguises=travestimenti; hide=nascondono; true=vero; feelings=sentimenti; mistake=scambiano; person=persona; life=vita; itself=stessa; kind=specie, tipo; theater=teatro; says=dice; As=come; Like=piace; world's=il mondo è; stage=palcoscenico
finally=infine; loved=amò; language=lingua, linguaggio; writer=scrittore; since=da allora; hundreds=centinaia; English=inglese; words=parole; phrases=espressioni; wild-goose=di oca selvatica; chase=caccia; appear=compaiono; writing=scrittura; first=primo; works=opere; four=quattro; centuries=secoli; later=dopo; use=usiamo; day=giorno; knowing=sapere; come=vengono
`,
    },
    {
      slug: 'works',
      level: 'B2',
      title: 'Comedies, Tragedies, and Sonnets',
      titleIt: 'Commedie, tragedie e sonetti',
      body: `
Shakespeare wrote about thirty-nine plays, two long narrative poems, and a collection of one hundred and fifty-four sonnets. | Shakespeare scrisse circa trentanove opere teatrali, due lunghi poemi narrativi e una raccolta di centocinquantaquattro sonetti.
The First Folio divided his plays into three groups: comedies, histories, and tragedies. | Il First Folio divise le sue opere in tre gruppi: commedie, drammi storici e tragedie.

The comedies are full of misunderstandings, clever servants, and lovers who end up together after many complications. | Le commedie sono piene di equivoci, servi astuti e innamorati che alla fine si ritrovano insieme dopo molte complicazioni.
In A Midsummer Night's Dream, for example, fairies play tricks on young couples lost in a forest at night. | In Sogno di una notte di mezza estate, per esempio, le fate fanno scherzi a giovani coppie che si sono perse di notte in un bosco.
The histories tell the stories of English kings, from Richard II to Henry VIII, and they helped to shape the way the English saw their own past. | I drammi storici raccontano le vicende dei re inglesi, da Riccardo II a Enrico VIII, e contribuirono a formare il modo in cui gli inglesi vedevano il proprio passato.

The tragedies are considered his greatest achievement. | Le tragedie sono considerate il suo risultato più alto.
Hamlet, Othello, King Lear, and Macbeth, all written between about 1600 and 1606, explore revenge, jealousy, madness, and ambition. | Amleto, Otello, Re Lear e Macbeth, scritte tutte all'incirca tra il 1600 e il 1606, esplorano la vendetta, la gelosia, la follia e l'ambizione.
Italian readers may be surprised to discover how many of his plays are set in Italy: Romeo and Juliet in Verona, The Merchant of Venice and Othello partly in Venice, and Julius Caesar in ancient Rome. | I lettori italiani potrebbero sorprendersi nello scoprire quante sue opere sono ambientate in Italia: Romeo e Giulietta a Verona, Il mercante di Venezia e in parte Otello a Venezia, Giulio Cesare nell'antica Roma.

Most of his plays are written in blank verse: lines of ten syllables that do not rhyme, with a regular rhythm that sounds like a heartbeat, da-DUM da-DUM. | Gran parte delle sue opere è scritta in versi sciolti: versi di dieci sillabe che non rimano, con un ritmo regolare che ricorda il battito del cuore, ta-TÀ ta-TÀ.
Servants and comic characters, however, often speak in prose. | I servi e i personaggi comici, però, parlano spesso in prosa.
The sonnets, on the other hand, are short poems of fourteen lines about love, beauty, and the passing of time. | I sonetti, invece, sono brevi poesie di quattordici versi sull'amore, la bellezza e lo scorrere del tempo.
Some are addressed to a beautiful young man, others to a mysterious "dark lady," and scholars still argue about who they really were. | Alcuni sono rivolti a un bel giovane, altri a una misteriosa «dama bruna», e gli studiosi discutono ancora su chi fossero davvero.
Today, Shakespeare's plays have been translated into more than a hundred languages, and somewhere in the world, one of them is being performed right now. | Oggi le opere di Shakespeare sono tradotte in più di cento lingue e, da qualche parte nel mondo, una di esse è in scena proprio adesso.
`,
      glossary: `
comedies, tragedies, and sonnets=commedie, tragedie e sonetti; about thirty-nine plays=circa trentanove opere teatrali; two long narrative poems=due lunghi poemi narrativi; a collection of=una raccolta di; one hundred and fifty-four sonnets=centocinquantaquattro sonetti; the First Folio=il First Folio (prima raccolta delle opere, 1623); divided his plays into three groups=divise le sue opere in tre gruppi; histories=drammi storici
are full of=sono pieni di; misunderstandings=equivoci; clever servants=servi astuti; lovers who end up together=innamorati che alla fine si ritrovano insieme; after many complications=dopo molte complicazioni; A Midsummer Night's Dream=Sogno di una notte di mezza estate; for example=per esempio; play tricks on=fanno scherzi a; young couples=giovani coppie; lost in a forest=perse in un bosco; at night=di notte; tell the stories of=raccontano le vicende di; from Richard II to Henry VIII=da Riccardo II a Enrico VIII; helped to shape=contribuirono a formare; the way the English saw=il modo in cui gli inglesi vedevano; their own past=il proprio passato
are considered=sono considerate; his greatest achievement=il suo risultato più alto; all written between about 1600 and 1606=scritte tutte all'incirca tra il 1600 e il 1606; revenge, jealousy, madness, and ambition=la vendetta, la gelosia, la follia e l'ambizione; Italian readers=i lettori italiani; may be surprised to discover=potrebbero sorprendersi nello scoprire; how many of his plays=quante sue opere; are set in Italy=sono ambientate in Italia; Romeo and Juliet=Romeo e Giulietta; The Merchant of Venice=Il mercante di Venezia; partly in Venice=in parte a Venezia; Julius Caesar=Giulio Cesare; in ancient Rome=nell'antica Roma
most of his plays=gran parte delle sue opere; blank verse=versi sciolti; lines of ten syllables=versi di dieci sillabe; that do not rhyme=che non rimano; a regular rhythm=un ritmo regolare; sounds like a heartbeat=ricorda il battito del cuore; da-DUM=ta-TÀ (il ritmo del verso); comic characters=personaggi comici; speak in prose=parlano in prosa; on the other hand=invece; short poems of fourteen lines=brevi poesie di quattordici versi; the passing of time=lo scorrere del tempo; are addressed to=sono rivolti a; a beautiful young man=un bel giovane; dark lady=dama bruna; scholars still argue about=gli studiosi discutono ancora su; who they really were=chi fossero davvero; have been translated into=sono tradotte in; more than a hundred languages=più di cento lingue; somewhere in the world=da qualche parte nel mondo; is being performed=è in scena; right now=proprio adesso
comedies=commedie; tragedies=tragedie; sonnets=sonetti; Shakespeare=Shakespeare; wrote=scrisse; thirty-nine=trentanove; plays=opere teatrali; long=lungo; narrative=narrativo; poems=poemi, poesie; collection=raccolta; hundred=cento; fifty-four=cinquantaquattro; First=primo; Folio=in folio (grande formato); divided=divise; three=tre; groups=gruppi; histories=drammi storici
full=pieno; misunderstandings=equivoci; clever=astuto; servants=servi; lovers=innamorati; end=finiscono (end up: ritrovarsi); together=insieme; complications=complicazioni; Midsummer=mezza estate; Night's=della notte; Dream=sogno; example=esempio; fairies=fate; play=fanno; tricks=scherzi; young=giovane; couples=coppie; lost=perso; forest=bosco, foresta; night=notte; tell=raccontano; stories=storie; English=inglese; kings=re; Richard=Riccardo; II=secondo; Henry=Enrico; VIII=ottavo; helped=aiutarono; shape=formare; way=modo; saw=vedevano; own=proprio; past=passato
considered=considerato; greatest=più grande; achievement=risultato, conquista; Hamlet=Amleto; Othello=Otello; King=re; Lear=Lear; Macbeth=Macbeth; written=scritto; 1600=1600; 1606=1606; explore=esplorano; revenge=vendetta; jealousy=gelosia; madness=follia; ambition=ambizione; Italian=italiano; readers=lettori; surprised=sorpreso; discover=scoprire; set=ambientato; Italy=Italia; Romeo=Romeo; Juliet=Giulietta; Verona=Verona; Merchant=mercante; Venice=Venezia; partly=in parte; Julius=Giulio; Caesar=Cesare; ancient=antico; Rome=Roma
blank=sciolto (senza rima); verse=verso; lines=versi; ten=dieci; syllables=sillabe; rhyme=rimano; regular=regolare; rhythm=ritmo; sounds=suona, ricorda; heartbeat=battito del cuore; da-DUM=ta-TÀ; however=però; often=spesso; speak=parlano; prose=prosa; comic=comico; characters=personaggi; hand=mano (on the other hand: invece); short=breve; fourteen=quattordici; love=amore; beauty=bellezza; passing=scorrere; time=tempo; addressed=rivolto; beautiful=bello; man=uomo; others=altri; mysterious=misterioso; dark=bruno, scuro; lady=dama, signora; scholars=studiosi; argue=discutono; really=davvero; today=oggi; Shakespeare's=di Shakespeare; translated=tradotto; languages=lingue; somewhere=da qualche parte; world=mondo; performed=rappresentato, messo in scena; right=proprio; now=adesso
`,
    },
    {
      slug: 'sonnet-18',
      level: 'C1',
      verse: true,
      title: 'Sonnet 18',
      titleIt: 'Sonetto 18',
      source: { work: 'Sonnets', year: 1609, where: 'Sonetto XVIII', url: 'https://www.gutenberg.org/ebooks/1041' },
      body: `
Shall I compare thee to a summer's day? | Dovrei paragonarti a un giorno d'estate?
Thou art more lovely and more temperate: | Tu sei più amabile e più mite:
Rough winds do shake the darling buds of May, | venti violenti scuotono i teneri boccioli di maggio,
And summer's lease hath all too short a date: | e il tempo concesso all'estate ha una scadenza fin troppo breve:

Sometime too hot the eye of heaven shines, | talvolta l'occhio del cielo brilla troppo caldo,
And often is his gold complexion dimm'd, | e spesso il suo volto d'oro si offusca,
And every fair from fair sometime declines, | e ogni bellezza prima o poi decade dalla bellezza,
By chance, or nature's changing course untrimm'd: | spogliata dal caso o dal corso mutevole della natura:

But thy eternal summer shall not fade, | ma la tua eterna estate non sbiadirà,
Nor lose possession of that fair thou ow'st, | né perderà il possesso della bellezza che possiedi,
Nor shall death brag thou wander'st in his shade, | né la morte potrà vantarsi che tu vaghi nella sua ombra,
When in eternal lines to time thou grow'st, | quando in versi eterni crescerai insieme al tempo:

So long as men can breathe, or eyes can see, | finché gli uomini potranno respirare o gli occhi vedere,
So long lives this, and this gives life to thee. | tanto a lungo vivrà questa poesia, e darà vita a te.
`,
      glossary: `
shall I compare thee to=dovrei paragonarti a; a summer's day=un giorno d'estate; thou art=tu sei; more lovely and more temperate=più amabile e più mite; rough winds=venti violenti; do shake=scuotono (do rafforza il verbo); the darling buds of May=i teneri boccioli di maggio; summer's lease=il tempo concesso all'estate (letteralmente: l'affitto dell'estate); hath all too short a date=ha una scadenza fin troppo breve; all too=fin troppo
sometime=talvolta, prima o poi; too hot=troppo caldo; the eye of heaven=l'occhio del cielo (il sole); his gold complexion=il suo volto d'oro; dimm'd=offuscato (dimmed); every fair from fair sometime declines=ogni bellezza prima o poi decade dalla bellezza; by chance=dal caso; nature's changing course=il corso mutevole della natura; untrimm'd=spogliato dei suoi ornamenti (untrimmed)
thy eternal summer=la tua eterna estate; shall not fade=non sbiadirà; nor lose possession of=né perderà il possesso di; that fair thou ow'st=la bellezza che possiedi; nor shall death brag=né la morte potrà vantarsi; thou wander'st in his shade=che tu vaghi nella sua ombra; in eternal lines=in versi eterni; to time thou grow'st=crescerai insieme al tempo
so long as=finché; men can breathe=gli uomini potranno respirare; eyes can see=gli occhi potranno vedere; so long lives this=tanto a lungo vive questa (poesia); gives life to thee=dà vita a te
shall=dovrei (nelle domande); compare=paragonare; thee=te (forma antica); summer's=dell'estate; day=giorno; thou=tu (forma antica); art=sei (forma antica di are); lovely=amabile, bello; temperate=mite, moderato; rough=violento, aspro; winds=venti; do=(rafforza il verbo); shake=scuotono; darling=caro, tenero; buds=boccioli; May=maggio; summer's=dell'estate; lease=affitto, tempo concesso; hath=ha (forma antica di has); all=del tutto; short=breve; date=scadenza
sometime=talvolta; hot=caldo; eye=occhio; heaven=cielo; shines=brilla; often=spesso; his=suo (del sole); gold=d'oro; complexion=carnagione, volto; dimm'd=offuscato; every=ogni; fair=bellezza, bella cosa; declines=decade; chance=caso; nature's=della natura; changing=mutevole; course=corso; untrimm'd=spogliato degli ornamenti
thy=tuo, tua (forma antica); eternal=eterno; summer=estate; fade=sbiadire, svanire; nor=né; lose=perdere; possession=possesso; ow'st=possiedi (forma antica di owe: possedere); death=morte; brag=vantarsi; wander'st=vaghi (forma antica di wander); shade=ombra; lines=versi; time=tempo; grow'st=cresci (forma antica di grow)
long=a lungo (so long as: finché); men=uomini; breathe=respirare; eyes=occhi; see=vedere; lives=vive; gives=dà; life=vita
`,
    },
    {
      slug: 'to-be-or-not-to-be',
      level: 'C1',
      verse: true,
      title: 'To Be, or Not to Be',
      titleIt: 'Essere o non essere',
      source: { work: 'Hamlet', year: 1603, where: 'Atto III, scena 1', url: 'https://www.gutenberg.org/ebooks/1524' },
      body: `
To be, or not to be, that is the question: | Essere o non essere, questo è il problema:
Whether 'tis nobler in the mind to suffer | se sia più nobile nell'animo sopportare
The slings and arrows of outrageous fortune, | i colpi di fionda e le frecce di una sorte crudele,
Or to take arms against a sea of troubles, | o prendere le armi contro un mare di guai
And by opposing end them? To die—to sleep, | e, opponendosi, porvi fine? Morire, dormire,
No more; and by a sleep to say we end | nient'altro; e con un sonno dire che mettiamo fine
The heart-ache, and the thousand natural shocks | al dolore del cuore e ai mille colpi naturali
That flesh is heir to: 'tis a consummation | di cui la carne è erede: è una conclusione
Devoutly to be wish'd. To die, to sleep. | da desiderare ardentemente. Morire, dormire.
To sleep, perchance to dream—ay, there's the rub, | Dormire, forse sognare: sì, qui sta l'ostacolo,
For in that sleep of death what dreams may come, | perché quali sogni possano venire in quel sonno di morte,
When we have shuffled off this mortal coil, | quando ci saremo liberati di questo groviglio mortale,
Must give us pause. There's the respect | deve farci esitare. È questa la considerazione
That makes calamity of so long life. | che rende una sventura una vita così lunga.
For who would bear the whips and scorns of time, | Perché chi sopporterebbe le frustate e gli scherni del tempo,
The oppressor's wrong, the proud man's contumely, | il torto dell'oppressore, l'insolenza del superbo,
The pangs of dispriz'd love, the law's delay, | le fitte dell'amore disprezzato, i ritardi della legge,
The insolence of office, and the spurns | l'arroganza dei potenti e gli sgarbi
That patient merit of the unworthy takes, | che il merito paziente subisce dagli indegni,
When he himself might his quietus make | quando potrebbe lui stesso darsi la quiete
With a bare bodkin? Who would these fardels bear, | con un semplice pugnale? Chi porterebbe questi fardelli,
To grunt and sweat under a weary life, | gemendo e sudando sotto una vita faticosa,
But that the dread of something after death, | se non fosse che il terrore di qualcosa dopo la morte,
The undiscover'd country, from whose bourn | il paese inesplorato dal cui confine
No traveller returns, puzzles the will, | nessun viaggiatore ritorna, confonde la volontà
And makes us rather bear those ills we have | e ci fa preferire di sopportare i mali che abbiamo
Than fly to others that we know not of? | piuttosto che volare verso altri che non conosciamo?
Thus conscience does make cowards of us all, | Così la coscienza ci rende tutti vigliacchi,
And thus the native hue of resolution | e così il colore naturale della risolutezza
Is sicklied o'er with the pale cast of thought, | si fa malaticcio sotto la pallida ombra del pensiero,
And enterprises of great pith and moment, | e imprese di grande forza e importanza,
With this regard their currents turn awry | per questa considerazione, deviano il loro corso
And lose the name of action. | e perdono il nome di azione.
`,
      glossary: `
to be, or not to be=essere o non essere; that is the question=questo è il problema; whether 'tis nobler=se sia più nobile; in the mind=nell'animo; to suffer=sopportare; the slings and arrows=i colpi di fionda e le frecce; outrageous fortune=una sorte crudele; to take arms against=prendere le armi contro; a sea of troubles=un mare di guai; by opposing end them=opponendosi porvi fine
no more=nient'altro; by a sleep to say we end=con un sonno dire che mettiamo fine a; the heart-ache=il dolore del cuore; the thousand natural shocks=i mille colpi naturali; that flesh is heir to=di cui la carne è erede; devoutly to be wish'd=da desiderare ardentemente
perchance to dream=forse sognare; there's the rub=qui sta l'ostacolo; that sleep of death=quel sonno di morte; what dreams may come=quali sogni possano venire; have shuffled off=ci saremo liberati di; this mortal coil=questo groviglio mortale (la vita terrena); must give us pause=deve farci esitare; there's the respect=è questa la considerazione; makes calamity of so long life=rende una sventura una vita così lunga
who would bear=chi sopporterebbe; the whips and scorns of time=le frustate e gli scherni del tempo; the oppressor's wrong=il torto dell'oppressore; the proud man's contumely=l'insolenza del superbo; the pangs of dispriz'd love=le fitte dell'amore disprezzato; the law's delay=i ritardi della legge; the insolence of office=l'arroganza dei potenti; that patient merit of the unworthy takes=che il merito paziente subisce dagli indegni; his quietus make=darsi la quiete (la morte); a bare bodkin=un semplice pugnale; these fardels bear=porterebbe questi fardelli; grunt and sweat=gemendo e sudando; a weary life=una vita faticosa; but that=se non fosse che; the dread of something after death=il terrore di qualcosa dopo la morte; the undiscover'd country=il paese inesplorato; from whose bourn=dal cui confine; no traveller returns=nessun viaggiatore ritorna; puzzles the will=confonde la volontà; makes us rather bear=ci fa preferire di sopportare; those ills we have=i mali che abbiamo; fly to others=volare verso altri; that we know not of=che non conosciamo
thus=così; conscience does make cowards of us all=la coscienza ci rende tutti vigliacchi; the native hue of resolution=il colore naturale della risolutezza; is sicklied o'er=si fa malaticcio; the pale cast of thought=la pallida ombra del pensiero; enterprises of great pith and moment=imprese di grande forza e importanza; with this regard=per questa considerazione; their currents turn awry=deviano il loro corso; lose the name of action=perdono il nome di azione
be=essere; question=problema, domanda; whether=se; tis=è (forma antica di it is); nobler=più nobile; mind=mente, animo; suffer=sopportare, soffrire; slings=fionde; arrows=frecce; outrageous=crudele, oltraggioso; fortune=sorte, fortuna; take=prendere; arms=armi; against=contro; sea=mare; troubles=guai; opposing=opponendosi; end=porre fine, mettere fine; die=morire; sleep=dormire, sonno; say=dire; heart-ache=dolore del cuore; thousand=mille; natural=naturale; shocks=colpi; flesh=carne; heir=erede; consummation=conclusione, compimento; devoutly=ardentemente; wish'd=desiderato (wished)
perchance=forse; dream=sognare; ay=sì; there's=c'è, ecco; rub=ostacolo; death=morte; dreams=sogni; may=possano; come=venire; shuffled=scrollati di dosso; off=via; mortal=mortale; coil=groviglio, tumulto; give=dare; pause=esitazione; respect=considerazione; makes=rende; calamity=sventura; long=lungo; life=vita
bear=sopportare, portare; whips=frustate; scorns=scherni; time=tempo; oppressor's=dell'oppressore; wrong=torto; proud=superbo; man's=dell'uomo; contumely=insolenza; pangs=fitte; dispriz'd=disprezzato (dispraised); love=amore; law's=della legge; delay=ritardo; insolence=arroganza; office=carica, potere; spurns=sgarbi, calci; patient=paziente; merit=merito; unworthy=indegni; takes=riceve, subisce; himself=lui stesso; might=potrebbe; quietus=quiete, fine; make=fare; bare=semplice, nudo; bodkin=pugnale, punteruolo; fardels=fardelli; grunt=gemere, grugnire; sweat=sudare; under=sotto; weary=faticoso, stanco; dread=terrore; something=qualcosa; undiscover'd=inesplorato (undiscovered); country=paese; whose=il cui; bourn=confine; traveller=viaggiatore; returns=ritorna; puzzles=confonde; will=volontà; rather=piuttosto; ills=mali; fly=volare; others=altri; know=conosciamo
conscience=coscienza; does=(rafforza il verbo); cowards=vigliacchi; native=naturale; hue=colore, tinta; resolution=risolutezza; sicklied=reso malaticcio; o'er=sopra (forma antica di over); pale=pallido; cast=sfumatura, ombra; thought=pensiero; enterprises=imprese; great=grande; pith=forza, vigore; moment=importanza; regard=considerazione; currents=correnti, corsi; turn=deviano; awry=di traverso; lose=perdono; name=nome; action=azione
`,
    },
  ],
};
