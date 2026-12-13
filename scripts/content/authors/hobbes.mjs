// Thomas Hobbes: vita, pensiero e spiegazione del Leviatano, tutti testi scritti da noi (livello B2),
// con poche frasi famose citate dentro la spiegazione.
import { withGlossaries } from './glossary.mjs';

const WORDS = `
Thomas=Thomas (nome); Hobbes=Hobbes (cognome); Hobbes's=di Hobbes; Hobbesian=hobbesiano
Armada=Armata (Invincibile Armata spagnola, 1588); bishop's=di un vescovo; Cavendish=Cavendish (famiglia nobile inglese); Charles=Carlo; II=II (secondo); Euclid=Euclide; Galileo=Galileo; Homer=Omero; Jean-Jacques=Jean-Jacques (nome); John=John (nome); Leviathan=Leviatano; Locke=Locke (filosofo inglese); Malmesbury=Malmesbury (cittadina inglese); Oxford=Oxford (università); Rousseau=Rousseau (filosofo ginevrino); Wales=Galles; Westport=Westport (villaggio vicino a Malmesbury); ninety-one=novantuno
`;

export default {
  author: {
    slug: 'hobbes',
    name: 'Thomas Hobbes',
    born: 1588,
    died: 1679,
    country: 'Inghilterra',
    summary: 'Filosofo della politica: nel Leviatano spiegò che senza uno Stato forte la vita umana sarebbe una guerra di tutti contro tutti.',
    voice: 'en-GB-Wavenet-O',
  },
  texts: withGlossaries(WORDS, [
    {
      slug: 'life',
      level: 'B2',
      title: 'The Life of Thomas Hobbes',
      titleIt: 'La vita di Thomas Hobbes',
      body: `
Thomas Hobbes was born on April 5, 1588, in Westport, near Malmesbury, in the south of England. | Thomas Hobbes nacque il 5 aprile 1588 a Westport, vicino a Malmesbury, nel sud dell'Inghilterra.
According to his own account, his mother gave birth early because she was terrified by the news that the Spanish Armada was coming to invade England. | Secondo il suo stesso racconto, la madre partorì in anticipo perché era terrorizzata dalla notizia che l'Invincibile Armata spagnola stava arrivando a invadere l'Inghilterra.
Later he joked that she had given birth to twins: himself and fear. | Più tardi scherzò dicendo che aveva partorito due gemelli: lui e la paura.
His father, a poor clergyman, ran away after a fight, and Thomas was educated with the help of a rich uncle. | Il padre, un povero ecclesiastico, fuggì dopo una rissa, e Thomas fu fatto studiare con l'aiuto di uno zio ricco.

After studying at Oxford, he became the tutor of the son of the Cavendish family, one of the most powerful noble families in England, and he worked for them for most of his long life. | Dopo gli studi a Oxford diventò precettore del figlio della famiglia Cavendish, una delle famiglie nobili più potenti d'Inghilterra, e lavorò per loro per gran parte della sua lunga vita.
With his pupils he traveled several times across Europe, and in Italy he met Galileo, whose science of motion impressed him deeply. | Con i suoi allievi viaggiò più volte in Europa, e in Italia conobbe Galileo, la cui scienza del movimento lo colpì profondamente.
At about forty he discovered geometry by chance, when he found a copy of Euclid open in a library, and he fell in love with its method of proving each step from the previous one. | Verso i quarant'anni scoprì per caso la geometria, quando trovò una copia di Euclide aperta in una biblioteca, e si innamorò del suo metodo di dimostrare ogni passaggio partendo dal precedente.

In 1640, as the conflict between King Charles I and Parliament grew more dangerous, Hobbes fled to Paris, where he stayed for eleven years. | Nel 1640, mentre il conflitto tra il re Carlo I e il Parlamento si faceva più pericoloso, Hobbes fuggì a Parigi, dove rimase undici anni.
There he taught mathematics to the young Prince of Wales, the future Charles II, and wrote his masterpiece, Leviathan, published in London in 1651. | Lì insegnò matematica al giovane principe di Galles, il futuro Carlo II, e scrisse il suo capolavoro, il Leviatano, pubblicato a Londra nel 1651.
The book angered almost everyone: royalists disliked his defense of any government that could keep order, and the Church accused him of atheism. | Il libro irritò quasi tutti: ai monarchici non piaceva che difendesse qualunque governo capace di mantenere l'ordine, e la Chiesa lo accusò di ateismo.

He returned to England, and when Charles II became king in 1660, he gave his old teacher a pension. | Tornò in Inghilterra, e quando Carlo II diventò re nel 1660 diede una pensione al suo vecchio insegnante.
Hobbes remained active until the end, and in his late eighties he published a translation of Homer. | Hobbes restò attivo fino alla fine, e a quasi novant'anni pubblicò una traduzione di Omero.
He died on December 4, 1679, at the age of ninety-one, a remarkable age for a man who had lived all his life with fear. | Morì il 4 dicembre 1679, a novantuno anni, un'età notevole per un uomo che aveva vissuto tutta la vita con la paura.
`,
      glossary: `
the life of Thomas Hobbes=la vita di Thomas Hobbes; on April 5, 1588=il 5 aprile 1588; in the south of England=nel sud dell'Inghilterra; according to his own account=secondo il suo stesso racconto; gave birth early=partorì in anticipo; the Spanish Armada=l'Invincibile Armata spagnola; to invade England=a invadere l'Inghilterra; had given birth to twins=aveva partorito due gemelli; himself and fear=lui e la paura; a poor clergyman=un povero ecclesiastico; ran away after a fight=fuggì dopo una rissa; was educated=fu fatto studiare; a rich uncle=uno zio ricco
the Cavendish family=la famiglia Cavendish; noble families=famiglie nobili; for most of his long life=per gran parte della sua lunga vita; with his pupils=con i suoi allievi; several times=più volte; science of motion=scienza del movimento; impressed him deeply=lo colpì profondamente; at about forty=verso i quarant'anni; by chance=per caso; a copy of Euclid=una copia di Euclide; fell in love with=si innamorò di; proving each step=dimostrare ogni passaggio; from the previous one=partendo dal precedente
as the conflict=mentre il conflitto; King Charles I=il re Carlo I; grew more dangerous=si faceva più pericoloso; for eleven years=undici anni; the Prince of Wales=il principe di Galles; the future Charles II=il futuro Carlo II; angered almost everyone=irritò quasi tutti; keep order=mantenere l'ordine; accused him of atheism=lo accusò di ateismo
became king=diventò re; his old teacher=il suo vecchio insegnante; until the end=fino alla fine; in his late eighties=a quasi novant'anni; a translation of Homer=una traduzione di Omero; on December 4, 1679=il 4 dicembre 1679; at the age of ninety-one=a novantuno anni; a remarkable age=un'età notevole
`,
    },
    {
      slug: 'thought',
      level: 'B2',
      title: 'A World of Bodies in Motion',
      titleIt: 'Un mondo di corpi in movimento',
      body: `
Hobbes wanted to build a philosophy as certain as geometry. | Hobbes voleva costruire una filosofia certa come la geometria.
He believed that everything that exists is a body, and that every event, from the fall of a stone to a human thought, is a form of motion. | Pensava che tutto ciò che esiste sia un corpo, e che ogni evento, dalla caduta di un sasso a un pensiero umano, sia una forma di movimento.
This view is called materialism, and in the seventeenth century it was extremely bold, because it seemed to leave no room for the soul. | Questa visione si chiama materialismo, e nel Seicento era estremamente audace, perché sembrava non lasciare spazio all'anima.

He applied the same approach to human beings. | Applicò lo stesso approccio agli esseri umani.
Our senses, he explained, are movements caused by external objects pressing on our organs, and our thoughts are the traces of those movements. | I nostri sensi, spiegava, sono movimenti causati da oggetti esterni che premono sui nostri organi, e i nostri pensieri sono le tracce di quei movimenti.
What we call desire is a motion toward something, and what we call aversion is a motion away from it. | Quello che chiamiamo desiderio è un movimento verso qualcosa, e quello che chiamiamo avversione è un movimento che se ne allontana.
We call good whatever we desire, and evil whatever we hate, so for Hobbes there is no good or evil in nature itself, independently of human wishes. | Chiamiamo bene ciò che desideriamo e male ciò che odiamo, quindi per Hobbes non esistono il bene e il male nella natura in sé, indipendentemente dai desideri umani.

From this picture he drew a pessimistic view of human nature. | Da questo quadro ricavò una visione pessimistica della natura umana.
Since our desires never end, all people have a restless desire of power after power, which stops only in death. | Poiché i nostri desideri non finiscono mai, tutti hanno un desiderio inquieto di potere dopo potere, che si ferma solo con la morte.
This is not because we are all evil, but because we can never be sure of keeping what we have without getting more. | Non perché siamo tutti malvagi, ma perché non possiamo mai essere sicuri di conservare ciò che abbiamo senza ottenere di più.
Above all, we fear violent death, and Hobbes thought that this fear, more than any noble feeling, is what makes peace possible. | Soprattutto temiamo la morte violenta, e Hobbes pensava che sia questa paura, più di qualsiasi sentimento nobile, a rendere possibile la pace.

He also believed that political science could be as exact as geometry, if we started from clear definitions and reasoned carefully. | Credeva anche che la scienza politica potesse essere esatta come la geometria, se si partiva da definizioni chiare e si ragionava con attenzione.
For him, many wars had been caused by confused words and by the authority of old books, and the cure was precise language and logical argument. | Per lui molte guerre erano state causate da parole confuse e dall'autorità di libri antichi, e la cura era un linguaggio preciso e un ragionamento logico.
`,
      glossary: `
drew=trasse, ricavò
a world of bodies in motion=un mondo di corpi in movimento; as certain as geometry=certa come la geometria; everything that exists=tutto ciò che esiste; every event=ogni evento; the fall of a stone=la caduta di un sasso; a human thought=un pensiero umano; a form of motion=una forma di movimento; this view=questa visione; in the seventeenth century=nel Seicento; extremely bold=estremamente audace; leave no room for the soul=non lasciare spazio all'anima
applied the same approach=applicò lo stesso approccio; human beings=esseri umani; external objects=oggetti esterni; pressing on our organs=che premono sui nostri organi; the traces of those movements=le tracce di quei movimenti; a motion toward something=un movimento verso qualcosa; a motion away from it=un movimento che se ne allontana; good or evil=il bene e il male; in nature itself=nella natura in sé; human wishes=desideri umani
from this picture=da questo quadro; drew a pessimistic view=ricavò una visione pessimistica; human nature=natura umana; never end=non finiscono mai; a restless desire of power after power=un desiderio inquieto di potere dopo potere; stops only in death=si ferma solo con la morte; we are all evil=siamo tutti malvagi; can never be sure=non possiamo mai essere sicuri; keeping what we have=conservare ciò che abbiamo; without getting more=senza ottenere di più; above all=soprattutto; violent death=morte violenta; noble feeling=sentimento nobile; makes peace possible=rende possibile la pace
political science=scienza politica; as exact as geometry=esatta come la geometria; clear definitions=definizioni chiare; reasoned carefully=si ragionava con attenzione; confused words=parole confuse; the authority of old books=l'autorità di libri antichi; the cure=la cura; logical argument=ragionamento logico
`,
    },
    {
      slug: 'state-of-nature',
      level: 'B2',
      work: true,
      title: 'Leviathan: The State of Nature',
      titleIt: 'Il Leviatano: lo stato di natura',
      body: `
Leviathan, published in 1651, takes its name from a sea monster described in the Bible, and it is one of the most important books ever written about politics. | Il Leviatano, pubblicato nel 1651, prende il nome da un mostro marino descritto nella Bibbia, ed è uno dei libri più importanti mai scritti sulla politica.
Its central question is simple: why should we obey a government at all? | La sua domanda centrale è semplice: perché mai dovremmo obbedire a un governo?
To answer it, Hobbes asks us to imagine what life would be like without any government, a condition he calls the state of nature. | Per rispondere, Hobbes ci chiede di immaginare come sarebbe la vita senza alcun governo, una condizione che chiama stato di natura.

His first surprising claim is that human beings are roughly equal. | La sua prima affermazione sorprendente è che gli esseri umani sono più o meno uguali.
Of course some are stronger or cleverer than others, but even the weakest person can kill the strongest, by a trick or with the help of others. | Certo alcuni sono più forti o più intelligenti di altri, ma anche il più debole può uccidere il più forte, con un inganno o con l'aiuto di altri.
Because we are equal in this way, we all hope to obtain the same things, and when two people want the same thing that they cannot both have, they become enemies. | Poiché siamo uguali in questo senso, speriamo tutti di ottenere le stesse cose, e quando due persone vogliono la stessa cosa e non possono averla entrambe, diventano nemiche.

Hobbes identifies three main causes of conflict. | Hobbes individua tre cause principali di conflitto.
The first is competition, which makes people attack each other for gain. | La prima è la competizione, che spinge le persone ad attaccarsi per guadagno.
The second is diffidence, or insecurity, which makes them attack first in order to be safe. | La seconda è la diffidenza, cioè l'insicurezza, che le spinge ad attaccare per prime per essere al sicuro.
The third is glory, which makes them fight over small signs of disrespect, such as a word or a smile. | La terza è la gloria, che le spinge a combattere per piccoli segni di mancanza di rispetto, come una parola o un sorriso.

The result is a war of every man against every man. | Il risultato è una guerra di tutti contro tutti.
This does not mean constant fighting, but a situation in which everyone is always ready to fight, as when dark clouds threaten rain. | Questo non significa combattere sempre, ma una situazione in cui tutti sono sempre pronti a combattere, come quando le nuvole scure minacciano pioggia.
In such a condition, nobody would plant crops or build houses, because the fruits of their work would be uncertain. | In una condizione simile nessuno pianterebbe raccolti o costruirebbe case, perché i frutti del proprio lavoro sarebbero incerti.
There would be no agriculture, no trade, no arts, and no science, but continual fear and danger of violent death. | Non ci sarebbero agricoltura, commercio, arti né scienza, ma paura continua e pericolo di morte violenta.
In the most famous sentence of the book, Hobbes concludes that the life of man would be solitary, poor, nasty, brutish, and short. | Nella frase più famosa del libro, Hobbes conclude che la vita dell'uomo sarebbe solitaria, povera, sgradevole, brutale e breve.
To those who think this picture too dark, he replies: why do you lock your doors at night and your chests even at home? | A chi trova questo quadro troppo cupo risponde: perché chiudete a chiave le porte di notte e i bauli perfino in casa?
`,
      glossary: `
Leviathan=il Leviatano (1651); the state of nature=lo stato di natura; takes its name from=prende il nome da; a sea monster=un mostro marino; the most important books ever written=i libri più importanti mai scritti; central question=domanda centrale; why should we obey a government at all=perché mai dovremmo obbedire a un governo; what life would be like=come sarebbe la vita; without any government=senza alcun governo
surprising claim=affermazione sorprendente; roughly equal=più o meno uguali; of course=certo; stronger or cleverer than others=più forti o più intelligenti di altri; the weakest person=il più debole; the strongest=il più forte; by a trick=con un inganno; with the help of others=con l'aiuto di altri; in this way=in questo senso; obtain the same things=ottenere le stesse cose; cannot both have=non possono avere entrambe; become enemies=diventano nemiche
three main causes of conflict=tre cause principali di conflitto; attack each other=attaccarsi; for gain=per guadagno; attack first=attaccare per prime; in order to be safe=per essere al sicuro; fight over=combattere per; small signs of disrespect=piccoli segni di mancanza di rispetto; a word or a smile=una parola o un sorriso
a war of every man against every man=una guerra di tutti contro tutti; constant fighting=combattere sempre; always ready to fight=sempre pronti a combattere; dark clouds threaten rain=le nuvole scure minacciano pioggia; in such a condition=in una condizione simile; plant crops=piantare raccolti; build houses=costruire case; the fruits of their work=i frutti del proprio lavoro; continual fear=paura continua; danger of violent death=pericolo di morte violenta; the most famous sentence=la frase più famosa; solitary, poor, nasty, brutish, and short=solitaria, povera, sgradevole, brutale e breve; this picture too dark=questo quadro troppo cupo; lock your doors at night=chiudete a chiave le porte di notte; your chests=i vostri bauli; even at home=perfino in casa
`,
    },
    {
      slug: 'social-contract',
      level: 'B2',
      work: true,
      title: 'Leviathan: The Social Contract and the Sovereign',
      titleIt: 'Il Leviatano: il contratto sociale e il sovrano',
      body: `
How can people escape from the state of nature? | Come possono le persone uscire dallo stato di natura?
Hobbes answers that reason itself shows the way, through what he calls the laws of nature. | Hobbes risponde che è la ragione stessa a indicare la strada, attraverso quelle che chiama leggi di natura.
The first law tells every person to seek peace whenever there is hope of obtaining it, and to use the means of war only when peace is impossible. | La prima legge dice a ogni persona di cercare la pace ogni volta che c'è speranza di ottenerla, e di usare i mezzi della guerra solo quando la pace è impossibile.
The second tells us to give up our right to all things, as long as others are willing to do the same. | La seconda ci dice di rinunciare al nostro diritto su tutte le cose, purché gli altri siano disposti a fare lo stesso.

The problem is that promises alone are not enough. | Il problema è che le promesse da sole non bastano.
If I keep my word and you do not, I become your victim, so nobody will trust an agreement unless someone can force everyone to respect it. | Se io mantengo la parola e tu no, divento la tua vittima, quindi nessuno si fiderà di un accordo a meno che qualcuno possa costringere tutti a rispettarlo.
As Hobbes puts it, covenants without the sword are but words. | Come dice Hobbes, i patti senza la spada sono solo parole.
The solution is a social contract in which all individuals agree, with each other, to hand over their power to a single person or assembly, called the sovereign. | La soluzione è un contratto sociale in cui tutti gli individui si accordano, gli uni con gli altri, per cedere il loro potere a una sola persona o assemblea, chiamata il sovrano.
In this way a great artificial person is created, the state, which Hobbes calls Leviathan, or a mortal god. | In questo modo nasce una grande persona artificiale, lo Stato, che Hobbes chiama Leviatano, o dio mortale.
The famous picture on the title page shows a giant king whose body is made of thousands of tiny people, holding a sword in one hand and a bishop's staff in the other. | La famosa immagine del frontespizio mostra un re gigante il cui corpo è fatto di migliaia di minuscole persone, con una spada in una mano e un bastone vescovile nell'altra.

The sovereign's power must be absolute and undivided, because a divided power would lead back to civil war. | Il potere del sovrano deve essere assoluto e indiviso, perché un potere diviso riporterebbe alla guerra civile.
He decides what is just and unjust, controls the army, and even decides which religious doctrines may be taught. | Decide che cosa è giusto e ingiusto, comanda l'esercito e decide perfino quali dottrine religiose si possono insegnare.
Hobbes preferred monarchy, but his argument works for any government that is strong enough to keep the peace. | Hobbes preferiva la monarchia, ma il suo ragionamento vale per qualsiasi governo abbastanza forte da mantenere la pace.

There is, however, one important limit. | C'è però un limite importante.
Since people create the state to protect their lives, nobody can be obliged to kill himself or to let himself be killed, and the duty to obey lasts only as long as the sovereign is able to protect us. | Poiché le persone creano lo Stato per proteggere la propria vita, nessuno può essere obbligato a uccidersi o a lasciarsi uccidere, e il dovere di obbedire dura solo finché il sovrano è in grado di proteggerci.
`,
      glossary: `
just=giusto; works=vale, funziona
Leviathan=il Leviatano (1651); the social contract and the sovereign=il contratto sociale e il sovrano; escape from=uscire da; the state of nature=lo stato di natura; reason itself=la ragione stessa; shows the way=indica la strada; the laws of nature=le leggi di natura; seek peace=cercare la pace; hope of obtaining it=speranza di ottenerla; the means of war=i mezzi della guerra; give up our right to all things=rinunciare al nostro diritto su tutte le cose; as long as=purché, finché; are willing to do the same=sono disposti a fare lo stesso
promises alone=le promesse da sole; are not enough=non bastano; keep my word=mantengo la parola; your victim=la tua vittima; trust an agreement=fidarsi di un accordo; unless=a meno che; force everyone to respect it=costringere tutti a rispettarlo; as Hobbes puts it=come dice Hobbes; covenants without the sword are but words=i patti senza la spada sono solo parole; a social contract=un contratto sociale; with each other=gli uni con gli altri; hand over their power=cedere il loro potere; a single person or assembly=una sola persona o assemblea; in this way=in questo modo; a great artificial person=una grande persona artificiale; a mortal god=un dio mortale; the title page=il frontespizio; a giant king=un re gigante; is made of=è fatto di; thousands of tiny people=migliaia di minuscole persone; in one hand=in una mano; a bishop's staff=un bastone vescovile (il pastorale); in the other=nell'altra
the sovereign's power=il potere del sovrano; absolute and undivided=assoluto e indiviso; a divided power=un potere diviso; would lead back to civil war=riporterebbe alla guerra civile; just and unjust=giusto e ingiusto; controls the army=comanda l'esercito; religious doctrines=dottrine religiose; may be taught=si possono insegnare; strong enough to keep the peace=abbastanza forte da mantenere la pace
one important limit=un limite importante; to protect their lives=per proteggere la propria vita; can be obliged=può essere obbligato; kill himself=uccidersi; let himself be killed=lasciarsi uccidere; the duty to obey=il dovere di obbedire; lasts only as long as=dura solo finché; is able to protect us=è in grado di proteggerci
`,
    },
    {
      slug: 'legacy',
      level: 'B2',
      title: "Hobbes's Legacy",
      titleIt: "L'eredità di Hobbes",
      body: `
In his own time, Hobbes was one of the most attacked thinkers in Europe. | Ai suoi tempi Hobbes fu uno dei pensatori più attaccati d'Europa.
Churchmen called him an atheist, royalists called him a traitor, and dozens of books were written to refute him. | Gli uomini di Chiesa lo chiamavano ateo, i monarchici lo chiamavano traditore, e furono scritti decine di libri per confutarlo.
After the Great Fire of London in 1666, some members of Parliament even suggested that books like Leviathan had made God angry, and Hobbes burned some of his papers out of fear. | Dopo il grande incendio di Londra del 1666, alcuni membri del Parlamento arrivarono a suggerire che libri come il Leviatano avessero fatto arrabbiare Dio, e Hobbes bruciò alcune delle sue carte per paura.

Yet his influence on later political thought was enormous. | Eppure la sua influenza sul pensiero politico successivo fu enorme.
He was the first great philosopher to explain the state not as a gift from God or a natural fact, but as a human creation based on the agreement of free and equal individuals. | Fu il primo grande filosofo a spiegare lo Stato non come un dono di Dio o un fatto naturale, ma come una creazione umana basata sull'accordo di individui liberi e uguali.
This idea of the social contract was taken up by John Locke and later by the French philosopher Jean-Jacques Rousseau, who reached very different conclusions. | Questa idea del contratto sociale fu ripresa da John Locke e più tardi dal filosofo francese Jean-Jacques Rousseau, che arrivarono a conclusioni molto diverse.
Locke argued that a government that violates our natural rights can be resisted, while Rousseau thought that human beings were peaceful in the state of nature and were corrupted by society. | Locke sostenne che a un governo che viola i nostri diritti naturali si può resistere, mentre Rousseau pensava che gli esseri umani fossero pacifici nello stato di natura e che la società li avesse corrotti.

Paradoxically, many elements of modern liberal democracy come from Hobbes, even though he defended absolute power. | Paradossalmente, molti elementi della democrazia liberale moderna vengono da Hobbes, anche se lui difendeva il potere assoluto.
He insisted that all people are equal, that the state exists to protect individuals, and that where the law is silent, citizens are free to do as they like. | Insisteva che tutte le persone sono uguali, che lo Stato esiste per proteggere gli individui, e che dove la legge tace i cittadini sono liberi di fare come vogliono.

Today the adjective Hobbesian is used to describe any situation of brutal competition without rules. | Oggi l'aggettivo hobbesiano si usa per descrivere qualsiasi situazione di competizione brutale senza regole.
Scholars of international relations often apply his ideas to the world of nations, where there is no global sovereign above the states. | Gli studiosi di relazioni internazionali applicano spesso le sue idee al mondo delle nazioni, dove non esiste un sovrano globale al di sopra degli Stati.
Whenever a country falls into civil war and its government collapses, Hobbes's picture of the state of nature suddenly seems much less abstract. | Ogni volta che un paese cade nella guerra civile e il suo governo crolla, il quadro dello stato di natura di Hobbes sembra all'improvviso molto meno astratto.
`,
      glossary: `
Hobbes's legacy=l'eredità di Hobbes; in his own time=ai suoi tempi; the most attacked thinkers=i pensatori più attaccati; an atheist=un ateo; a traitor=un traditore; dozens of books=decine di libri; to refute him=per confutarlo; the Great Fire of London=il grande incendio di Londra; members of Parliament=membri del Parlamento; made God angry=fatto arrabbiare Dio; out of fear=per paura
later political thought=pensiero politico successivo; a gift from God=un dono di Dio; a natural fact=un fatto naturale; a human creation=una creazione umana; based on the agreement=basata sull'accordo; free and equal individuals=individui liberi e uguali; the social contract=il contratto sociale; was taken up by=fu ripreso da; John Locke=John Locke (filosofo inglese); Jean-Jacques Rousseau=Jean-Jacques Rousseau (filosofo ginevrino); reached very different conclusions=arrivarono a conclusioni molto diverse; violates our natural rights=viola i nostri diritti naturali; can be resisted=si può resistere; the state of nature=lo stato di natura; were corrupted by society=la società li aveva corrotti
modern liberal democracy=la democrazia liberale moderna; even though=anche se; absolute power=potere assoluto; to protect individuals=per proteggere gli individui; the law is silent=la legge tace; free to do as they like=liberi di fare come vogliono
brutal competition without rules=competizione brutale senza regole; international relations=relazioni internazionali; apply his ideas=applicano le sue idee; the world of nations=il mondo delle nazioni; global sovereign=sovrano globale; above the states=al di sopra degli Stati; falls into civil war=cade nella guerra civile; collapses=crolla; much less abstract=molto meno astratto
`,
    },
  ]),
};
