// Genera content/en/listening/*.json (sezione Ascolto). Si esegue dalla cartella del progetto:
//   node scripts/content/listening-en.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const DIR = 'content/en/listening';
const save = (name, data) => writeFileSync(`${DIR}/${name}.json`, JSON.stringify(data, null, 2) + '\n');
const pad = (n) => String(n).padStart(2, '0');

// ---------------------------------------------------------------------------------------
// Coppie minime: «parola|ipa|italiano» a sinistra e a destra.
const w = (s) => { const [en, ipa, it] = s.split('|'); return { en, ipa, it }; };
const unit = (slug, level, title, sounds, tip, pairs) => ({
  id: `en.mp.${slug}`, level, title, sounds, tip, pairs: pairs.map(([a, b]) => [w(a), w(b)]),
});

const minimalPairs = [
  unit('ih-ee', 'A1', 'ship o sheep: /ɪ/ e /i/', ['/ɪ/', '/i/'],
    "/i/ (sheep) è come la i italiana, ma più lunga e tesa. /ɪ/ (ship) è più breve e rilassata, con la lingua un po' più bassa: sta tra la i e la e. Gli italiani tendono a dire /i/ in tutti e due i casi, e ship diventa sheep.",
    [['ship|/ʃɪp/|nave', 'sheep|/ʃip/|pecora'], ['fit|/fɪt/|stare bene (di misura)', 'feet|/fit/|piedi'], ['sit|/sɪt/|sedersi', 'seat|/sit/|posto a sedere'],
      ['fill|/fɪl/|riempire', 'feel|/fil/|sentire, provare'], ['hit|/hɪt/|colpire', 'heat|/hit/|calore'], ['chip|/tʃɪp/|patatina; scheggia', 'cheap|/tʃip/|economico']]),
  unit('h', 'A1', 'hair o air: la h', ['/h/', '—'],
    "In inglese la h si pronuncia quasi sempre: è un soffio leggero, come quando appanni un vetro. Se la salti, hair (capelli) diventa air (aria). Attenzione anche al contrario: non aggiungerla dove non c'è.",
    [['hair|/hɛr/|capelli', 'air|/ɛr/|aria'], ['hat|/hæt/|cappello', 'at|/æt/|a, presso'], ['heat|/hit/|calore', 'eat|/it/|mangiare'],
      ['hold|/hoʊld/|tenere', 'old|/oʊld/|vecchio'], ['hill|/hɪl/|collina', 'ill|/ɪl/|malato'], ['high|/haɪ/|alto', 'eye|/aɪ/|occhio']]),
  unit('th-t', 'A1', 'thin o tin: /θ/ e /t/', ['/θ/', '/t/'],
    "/θ/ (thin) si fa con la punta della lingua tra i denti, soffiando senza voce, come una s «sdentata». Non è una t: con /t/ la lingua tocca il palato subito dietro i denti e l'aria esce di colpo.",
    [['thin|/θɪn/|sottile, magro', 'tin|/tɪn/|latta, stagno'], ['three|/θri/|tre', 'tree|/tri/|albero'], ['thank|/θæŋk/|ringraziare', 'tank|/tæŋk/|serbatoio'],
      ['both|/boʊθ/|entrambi', 'boat|/boʊt/|barca'], ['thought|/θɔt/|pensiero; pensò', 'taught|/tɔt/|insegnò'], ['path|/pæθ/|sentiero', 'pat|/pæt/|dare un colpetto']]),
  unit('ae-e', 'A1', 'bad o bed: /æ/ e /ɛ/', ['/æ/', '/ɛ/'],
    "/ɛ/ (bed) è simile alla e aperta italiana di «bello». /æ/ (bad) non esiste in italiano: apri di più la bocca, come per dire a, ma con la lingua in avanti come per e. Se dici bad con la e, un americano capisce bed.",
    [['bad|/bæd/|cattivo', 'bed|/bɛd/|letto'], ['man|/mæn/|uomo', 'men|/mɛn/|uomini'], ['sat|/sæt/|si è seduto', 'set|/sɛt/|impostare; serie'],
      ['pan|/pæn/|padella', 'pen|/pɛn/|penna'], ['had|/hæd/|aveva', 'head|/hɛd/|testa'], ['sad|/sæd/|triste', 'said|/sɛd/|ha detto']]),
  unit('ae-uh', 'A2', 'cat o cut: /æ/ e /ʌ/', ['/æ/', '/ʌ/'],
    "/ʌ/ (cut) è una a breve e rilassata, con la bocca poco aperta, come la a di «casa» detta in fretta. /æ/ (cat) è più aperta e spostata verso la e.",
    [['cat|/kæt/|gatto', 'cut|/kʌt/|tagliare'], ['bag|/bæg/|borsa', 'bug|/bʌg/|insetto'], ['cap|/kæp/|berretto', 'cup|/kʌp/|tazza'],
      ['ran|/ræn/|ha corso', 'run|/rʌn/|correre'], ['match|/mætʃ/|partita; fiammifero', 'much|/mʌtʃ/|molto'], ['hat|/hæt/|cappello', 'hut|/hʌt/|capanna']]),
  unit('ah-uh', 'A2', 'hot o hut: /ɑ/ e /ʌ/', ['/ɑ/', '/ʌ/'],
    "In americano /ɑ/ (hot) è una a lunga e aperta, come quella di «papà» con la bocca ben aperta: per questo hot, not e shop si pronunciano con una a, non con una o. /ʌ/ (hut) è più breve, centrale e rilassata.",
    [['hot|/hɑt/|caldo', 'hut|/hʌt/|capanna'], ['shot|/ʃɑt/|sparo, colpo', 'shut|/ʃʌt/|chiudere'], ['lock|/lɑk/|serratura', 'luck|/lʌk/|fortuna'],
      ['cop|/kɑp/|poliziotto (informale)', 'cup|/kʌp/|tazza'], ['not|/nɑt/|non', 'nut|/nʌt/|noce'], ['robber|/ˈrɑbər/|rapinatore', 'rubber|/ˈrʌbər/|gomma']]),
  unit('dh-d', 'A2', 'they o day: /ð/ e /d/', ['/ð/', '/d/'],
    "/ð/ (they) è la versione «con la voce» di /θ/: lingua tra i denti e corde vocali che vibrano, come una z dolce «sdentata». Gli italiani tendono a dire d, e they diventa day.",
    [['they|/ðeɪ/|loro', 'day|/deɪ/|giorno'], ['then|/ðɛn/|poi, allora', 'den|/dɛn/|tana'], ['those|/ðoʊz/|quelli', 'doze|/doʊz/|sonnecchiare'],
      ['though|/ðoʊ/|però', 'dough|/doʊ/|impasto'], ['breathe|/brið/|respirare', 'breed|/brid/|razza; allevare'], ['there|/ðɛr/|là', 'dare|/dɛr/|osare']]),
  unit('sh-ch', 'A2', 'ship o chip: /ʃ/ e /tʃ/', ['/ʃ/', '/tʃ/'],
    "/ʃ/ (ship) è come «sc» di «scena»: un suono continuo. /tʃ/ (chip) è come la c di «ciao»: comincia con un piccolo stacco, come una t.",
    [['ship|/ʃɪp/|nave', 'chip|/tʃɪp/|patatina; scheggia'], ['shop|/ʃɑp/|negozio', 'chop|/tʃɑp/|tritare'], ['share|/ʃɛr/|condividere', 'chair|/tʃɛr/|sedia'],
      ['wash|/wɑʃ/|lavare', 'watch|/wɑtʃ/|guardare; orologio'], ['cash|/kæʃ/|contanti', 'catch|/kætʃ/|prendere, afferrare'], ['sheep|/ʃip/|pecora', 'cheap|/tʃip/|economico']]),
  unit('ay-e', 'A2', 'late o let: /eɪ/ e /ɛ/', ['/eɪ/', '/ɛ/'],
    "/eɪ/ (late) è un dittongo: parte da e e scivola verso i, come «ei» in «lei». /ɛ/ (let) è una e sola e breve. Se non fai scivolare il suono, late diventa let.",
    [['late|/leɪt/|tardi', 'let|/lɛt/|lasciare, permettere'], ['wait|/weɪt/|aspettare', 'wet|/wɛt/|bagnato'], ['pain|/peɪn/|dolore', 'pen|/pɛn/|penna'],
      ['sale|/seɪl/|vendita; saldo', 'sell|/sɛl/|vendere'], ['taste|/teɪst/|sapore; assaggiare', 'test|/tɛst/|prova, test'], ['main|/meɪn/|principale', 'men|/mɛn/|uomini']]),
  unit('uu-oo', 'B1', 'full o fool: /ʊ/ e /u/', ['/ʊ/', '/u/'],
    "/u/ (fool) è come la u italiana, ma più lunga. /ʊ/ (full) è più breve e rilassata, con le labbra meno arrotondate: quasi una via di mezzo tra u e o chiusa.",
    [['full|/fʊl/|pieno', 'fool|/ful/|sciocco'], ['pull|/pʊl/|tirare', 'pool|/pul/|piscina'], ['look|/lʊk/|guardare', 'Luke|/luk/|Luca'],
      ['soot|/sʊt/|fuliggine', 'suit|/sut/|completo, abito'], ['hood|/hʊd/|cappuccio', "who'd|/hud/|chi avrebbe"]]),
  unit('ng-n', 'B1', 'sing o sin: /ŋ/ e /n/', ['/ŋ/', '/n/'],
    "/ŋ/ (sing) è il suono della n di «banca», ma senza la g dopo: la parte posteriore della lingua tocca il palato e il suono esce dal naso. Gli italiani tendono a dire «sing-g». /n/ (sin) si fa invece con la punta della lingua dietro i denti.",
    [['sing|/sɪŋ/|cantare', 'sin|/sɪn/|peccato'], ['thing|/θɪŋ/|cosa', 'thin|/θɪn/|sottile'], ['wing|/wɪŋ/|ala', 'win|/wɪn/|vincere'],
      ['rang|/ræŋ/|ha suonato', 'ran|/ræn/|ha corso'], ['sung|/sʌŋ/|cantato', 'sun|/sʌn/|sole'], ['tongue|/tʌŋ/|lingua', 'ton|/tʌn/|tonnellata']]),
  unit('w-v', 'B1', 'wet o vet: /w/ e /v/', ['/w/', '/v/'],
    "/w/ (wet) è come la u di «uomo»: labbra arrotondate che non toccano i denti. /v/ (vet) si fa con i denti superiori appoggiati al labbro inferiore, come in italiano.",
    [['wet|/wɛt/|bagnato', 'vet|/vɛt/|veterinario'], ['west|/wɛst/|ovest', 'vest|/vɛst/|gilet'], ['wine|/waɪn/|vino', 'vine|/vaɪn/|vite, rampicante'],
      ['while|/waɪl/|mentre', 'vile|/vaɪl/|ignobile'], ['worse|/wɜrs/|peggio', 'verse|/vɜrs/|strofa, verso'], ['wheel|/wil/|ruota', 'veal|/vil/|carne di vitello']]),
  unit('s-z', 'B1', 'price o prize: /s/ e /z/ in fondo alla parola', ['/s/', '/z/'],
    "In fondo alla parola /s/ (price) è sorda e /z/ (prize) è sonora: con /z/ le corde vocali vibrano, come nella s di «rosa» detta al nord. La vocale prima di /z/ è anche un po' più lunga. Non aggiungere una vocale finale («price-e»).",
    [['price|/praɪs/|prezzo', 'prize|/praɪz/|premio'], ['place|/pleɪs/|posto, luogo', 'plays|/pleɪz/|gioca; suona'], ['ice|/aɪs/|ghiaccio', 'eyes|/aɪz/|occhi'],
      ['bus|/bʌs/|autobus', 'buzz|/bʌz/|ronzio'], ['loose|/lus/|largo, allentato', 'lose|/luz/|perdere'], ['rice|/raɪs/|riso', 'rise|/raɪz/|aumento; alzarsi']]),
  unit('er-ar', 'B2', 'heard o hard: /ɜr/ e /ɑr/', ['/ɜr/', '/ɑr/'],
    "/ɜr/ (heard) è una vocale centrale «colorata» dalla r americana, con la lingua che si arriccia indietro: non è né una e né una u chiare. /ɑr/ (hard) è una a aperta seguita dalla r. Le parole scritte con er, ir, ur hanno quasi sempre /ɜr/.",
    [['heard|/hɜrd/|sentito', 'hard|/hɑrd/|duro, difficile'], ['firm|/fɜrm/|azienda; deciso', 'farm|/fɑrm/|fattoria'], ['hurt|/hɜrt/|fare male', 'heart|/hɑrt/|cuore'],
      ['burn|/bɜrn/|bruciare', 'barn|/bɑrn/|fienile'], ['stir|/stɜr/|mescolare', 'star|/stɑr/|stella'], ['bird|/bɜrd/|uccello', 'bard|/bɑrd/|poeta, bardo']]),
];

// ---------------------------------------------------------------------------------------
// Shadowing: «frase|traduzione|cosa notare».
const shadow = (level, title, tip, lines) => ({
  id: `en.shadow.${level.toLowerCase()}`, level, title, tip,
  sentences: lines.map((l) => { const [en, it, focus] = l.split('|'); return { en, it, focus }; }),
});

const shadowing = [
  shadow('A1', "Frasi brevi e accento della frase",
    "Ascolta la frase, poi ripetila subito, insieme alla voce o appena dopo, copiando ritmo e intonazione. In inglese le parole importanti (nomi, verbi, aggettivi) sono accentate; le altre si dicono più deboli e veloci. Nelle note le sillabe accentate sono in MAIUSCOLO.",
    ['Nice to meet you.|Piacere di conoscerti.|Accento su NICE e MEET; to è debole, quasi /tə/.',
      "What's your name?|Come ti chiami?|What's your si lega in un blocco unico; accento su NAME e voce che scende alla fine.",
      "I'm from Italy.|Vengo dall'Italia.|Accento su IT- di Italy; I'm è breve.",
      'Can I have a coffee, please?|Posso avere un caffè, per favore?|Can è debole (/kən/); accento su COF- e PLEASE.',
      'Where do you live?|Dove abiti?|Do you si riduce e si lega; accento su WHERE e LIVE, voce che scende.',
      "I don't understand.|Non capisco.|Accento su DON'T e -STAND; la t di don't quasi non si sente.",
      'Could you say that again?|Puoi ripetere?|Could you si lega quasi in «cugiu»; accento su SAY e -GAIN.',
      'See you tomorrow!|Ci vediamo domani!|Accento su -MOR-; see you si pronuncia tutto attaccato.']),
  shadow('A2', 'Forme deboli e parole legate',
    "Le parole grammaticali (to, of, and, can, was) si riducono: la vocale diventa /ə/. La consonante finale di una parola si lega alla vocale della parola dopo, come se fossero una sola.",
    ['I want to go home.|Voglio andare a casa.|Want to nel parlato veloce diventa quasi «wanna»; accento su GO e HOME.',
      'A cup of tea, please.|Una tazza di tè, per favore.|Cup of si lega: «cuppa»; of è debole (/əv/ o solo /ə/).',
      'I was at work all day.|Sono stato al lavoro tutto il giorno.|Was è debole (/wəz/); at work si lega; accento su WORK e DAY.',
      'What are you doing tonight?|Cosa fai stasera?|What are you si riduce molto; accento su DO- e -NIGHT.',
      'Salt and pepper, please.|Sale e pepe, per favore.|And si riduce a /ən/: «salt\'n pepper».',
      'Can you pick it up?|Puoi andarlo a prendere?|Pick it up si lega in un\'unica parola; accento su UP.',
      "It's going to rain.|Sta per piovere.|Going to nel parlato diventa spesso «gonna»; accento su RAIN.",
      "Let's meet at eight.|Vediamoci alle otto.|Meet at eight si lega: in americano la t tra due vocali diventa una d veloce («mee-dat eight»)."]),
  shadow('B1', 'Intonazione delle domande e delle liste',
    "Nelle domande sì/no la voce sale alla fine; in quelle con what, where, how di solito scende. Negli elenchi la voce sale su ogni elemento e scende sull'ultimo.",
    ['Are you coming tonight?|Vieni stasera?|Domanda sì/no: la voce sale alla fine.',
      'Where did you park the car?|Dove hai parcheggiato la macchina?|Domanda con where: la voce scende alla fine; did you si lega quasi in «didja».',
      'We need eggs, milk, and bread.|Ci servono uova, latte e pane.|Elenco: la voce sale su EGGS e MILK e scende su BREAD.',
      "I've been here since nine.|Sono qui dalle nove.|I've been si dice veloce; accento su HERE e NINE.",
      "You're joking, right?|Stai scherzando, vero?|Right, in fondo, chiede conferma: la voce sale.",
      "If I were you, I'd take it.|Se fossi in te, lo prenderei.|Breve pausa dopo YOU; I'd è breve, accento su TAKE.",
      "It's not what I expected.|Non è quello che mi aspettavo.|Accento su NOT e -PECT-.",
      'Could you tell me where the station is?|Mi sa dire dov\'è la stazione?|Domanda indiretta: l\'ordine è quello della frase affermativa (the station is); tono cortese.']),
  shadow('B2', 'Frasi lunghe: gruppi di parole e pause',
    "Nelle frasi lunghe la voce si divide in gruppi di parole, con una breve pausa e un accento principale in ciascuno. Ripeti un gruppo alla volta, poi la frase intera.",
    ["If I'd known about the traffic, I would have left earlier.|Se avessi saputo del traffico, sarei partito prima.|Pausa dopo TRAFFIC; would have si riduce a «would've» (/ˈwʊdəv/).",
      'The meeting has been postponed until next week.|La riunione è stata rimandata alla settimana prossima.|Has been è debole e veloce; accento su -PONED e WEEK.',
      'Despite the rain, we had a great time.|Nonostante la pioggia, ci siamo divertiti molto.|Pausa dopo RAIN; accento su GREAT.',
      'She must have forgotten about it.|Deve essersene dimenticata.|Must have diventa «must\'ve» (/ˈmʌstəv/); accento su -GOT-.',
      'What I really need is a long vacation.|Quello di cui ho davvero bisogno è una lunga vacanza.|Breve pausa dopo NEED; accento su NEED e -CA- di vacation.',
      "I'm looking forward to hearing from you.|Resto in attesa di una tua risposta.|Forward to si lega; to è debole (/tə/); accento su HEAR-.",
      "To be honest, I'm not sure it's worth it.|A dire il vero, non sono sicuro che ne valga la pena.|Pausa dopo HONEST; accento su SURE e WORTH.",
      'By the time we got there, the store had already closed.|Quando siamo arrivati, il negozio aveva già chiuso.|Pausa dopo THERE; had è debole; accento su -READ- di already e CLOSED.']),
];

// ---------------------------------------------------------------------------------------
// Ascolta e scegli. h = quale frase hai sentito (prima opzione = giusta); m = cosa significa.
const pickItems = [];
const pick = (level, list) => list.forEach(([mode, en, it, ...options], i) =>
  pickItems.push({ id: `en.pick.${level.toLowerCase()}-${pad(i + 1)}`, level, mode: mode === 'h' ? 'heard' : 'meaning', en, it, options, answer: mode === 'h' ? en : options[0] }));

pick('A1', [
  ['h', 'I can swim.', 'So nuotare.', 'I can swim.', "I can't swim."],
  ['h', "She's fifteen.", 'Ha quindici anni.', "She's fifteen.", "She's fifty."],
  ['h', 'He lives here.', 'Abita qui.', 'He lives here.', 'He lived here.'],
  ['h', "It's thirteen dollars.", 'Costa tredici dollari.', "It's thirteen dollars.", "It's thirty dollars."],
  ['h', 'This is my bag.', 'Questa è la mia borsa.', 'This is my bag.', 'These are my bags.'],
  ['m', 'What time is it?', 'Che ore sono?', 'Che ore sono?', 'Quanto costa?', 'Dove abiti?'],
  ['m', 'How much is this?', 'Quanto costa questo?', 'Quanto costa questo?', "Che cos'è questo?", "Di chi è questo?"],
  ['m', "I'm not hungry.", 'Non ho fame.', 'Non ho fame.', 'Ho fame.', 'Non ho sete.'],
  ['m', 'Can you help me, please?', 'Mi puoi aiutare, per favore?', 'Mi puoi aiutare, per favore?', 'Posso aiutarti?', 'Mi puoi chiamare, per favore?'],
  ['m', 'My brother works in a bank.', 'Mio fratello lavora in banca.', 'Mio fratello lavora in banca.', 'Mio fratello lavorava in banca.', 'Mio fratello va in banca.'],
  ['m', 'See you on Monday.', 'Ci vediamo lunedì.', 'Ci vediamo lunedì.', 'Ci vediamo domenica.', 'Ci vediamo domani.'],
  ['m', "There's a bank near here.", "C'è una banca qui vicino.", "C'è una banca qui vicino.", 'Ci sono due banche qui vicino.', 'La banca è lontana da qui.'],
]);
pick('A2', [
  ['h', "I'd like a coffee.", 'Vorrei un caffè.', "I'd like a coffee.", 'I like coffee.'],
  ['h', 'He was working.', 'Stava lavorando.', 'He was working.', "He's working."],
  ['h', 'We walked to work.', 'Siamo andati al lavoro a piedi.', 'We walked to work.', 'We walk to work.'],
  ['h', "It's going to rain.", 'Sta per piovere.', "It's going to rain.", "It's raining."],
  ['h', "I didn't see it.", "Non l'ho visto.", "I didn't see it.", 'I did see it.'],
  ['h', 'The meeting is at two thirty.', 'La riunione è alle due e mezza.', 'The meeting is at two thirty.', 'The meeting is at two forty.'],
  ['m', "I'll call you later.", 'Ti chiamo più tardi.', 'Ti chiamo più tardi.', 'Ti ho chiamato prima.', 'Chiamami più tardi.'],
  ['m', "She's taller than her sister.", 'È più alta di sua sorella.', 'È più alta di sua sorella.', 'È alta come sua sorella.', 'È più bassa di sua sorella.'],
  ['m', 'Did you have a good weekend?', 'Hai passato un bel fine settimana?', 'Hai passato un bel fine settimana?', 'Hai programmi per il fine settimana?', 'Ti piacciono i fine settimana?'],
  ['m', "We're meeting at the station at six.", 'Ci vediamo alla stazione alle sei.', 'Ci vediamo alla stazione alle sei.', 'Ci siamo visti alla stazione alle sei.', 'Il treno parte alle sei.'],
  ['m', 'How long does it take?', 'Quanto tempo ci vuole?', 'Quanto tempo ci vuole?', 'Quanto è lungo?', 'Quanto costa?'],
  ['m', "I'm looking for the post office.", "Sto cercando l'ufficio postale.", "Sto cercando l'ufficio postale.", "Sto guardando l'ufficio postale.", "Ho trovato l'ufficio postale."],
]);
pick('B1', [
  ['h', "I've lived here for ten years.", 'Vivo qui da dieci anni.', "I've lived here for ten years.", 'I lived here for ten years.'],
  ['h', "If I had time, I'd help you.", 'Se avessi tempo, ti aiuterei.', "If I had time, I'd help you.", "If I have time, I'll help you."],
  ['h', 'She used to work there.', 'Una volta lavorava lì.', 'She used to work there.', "She's used to working there."],
  ['h', 'You should have called me.', 'Avresti dovuto chiamarmi.', 'You should have called me.', 'You should call me.'],
  ['h', "He's been to Japan.", 'È stato in Giappone.', "He's been to Japan.", "He's gone to Japan."],
  ['h', 'The rooms are cleaned every day.', 'Le camere vengono pulite ogni giorno.', 'The rooms are cleaned every day.', 'The rooms were cleaned every day.'],
  ['m', "I'm afraid we're fully booked.", 'Mi dispiace, siamo al completo.', 'Mi dispiace, siamo al completo.', 'Ho paura, siamo in ritardo.', 'Purtroppo abbiamo finito i libri.'],
  ['m', 'Could you speak up a little?', "Potrebbe parlare un po' più forte?", "Potrebbe parlare un po' più forte?", "Potrebbe parlare un po' più lentamente?", 'Potrebbe alzarsi un attimo?'],
  ['m', 'The flight has been delayed.', 'Il volo è in ritardo.', 'Il volo è in ritardo.', 'Il volo è stato cancellato.', 'Il volo è in anticipo.'],
  ['m', "I'd rather stay in tonight.", 'Stasera preferirei restare a casa.', 'Stasera preferirei restare a casa.', 'Stasera devo restare a casa.', 'Stasera vorrei uscire.'],
  ['m', "It's not worth it.", 'Non ne vale la pena.', 'Non ne vale la pena.', 'Non è il mio turno.', 'Non è colpa mia.'],
  ['m', 'Let me know if anything changes.', 'Fammi sapere se cambia qualcosa.', 'Fammi sapere se cambia qualcosa.', 'Dimmi cosa vuoi cambiare.', 'Non cambiare niente.'],
]);
pick('B2', [
  ['h', "If I'd known, I would have come.", "Se l'avessi saputo, sarei venuto.", "If I'd known, I would have come.", 'If I knew, I would come.'],
  ['h', 'She must have forgotten.', 'Deve essersene dimenticata.', 'She must have forgotten.', 'She must not forget.'],
  ['h', "I wish I'd taken the job.", 'Vorrei aver accettato quel lavoro.', "I wish I'd taken the job.", 'I wish I took the job.'],
  ['h', "He told me he'd call.", 'Mi ha detto che avrebbe chiamato.', "He told me he'd call.", 'He told me he called.'],
  ['h', "I'm not used to it yet.", 'Non ci sono ancora abituato.', "I'm not used to it yet.", "I didn't use it yet."],
  ['h', "We should've left earlier.", 'Saremmo dovuti partire prima.', "We should've left earlier.", 'We should leave earlier.'],
  ['m', "We'll have to play it by ear.", 'Dovremo decidere sul momento.', 'Dovremo decidere sul momento.', 'Dovremo suonare a orecchio.', 'Dovremo ascoltare con attenzione.'],
  ['m', "I can't make it on Friday.", 'Venerdì non riesco a esserci.', 'Venerdì non riesco a esserci.', 'Venerdì non posso cucinare.', 'Venerdì non lavoro.'],
  ['m', "That's beside the point.", 'Non è questo il punto.', 'Non è questo il punto.', 'È proprio questo il punto.', 'Il punto è un altro posto.'],
  ['m', "She's been under a lot of pressure lately.", 'Ultimamente è molto sotto pressione.', 'Ultimamente è molto sotto pressione.', 'Ultimamente lavora pochissimo.', 'Una volta era molto sotto pressione.'],
  ['m', "Let's call it a day.", 'Per oggi basta così.', 'Per oggi basta così.', 'Chiamiamolo domani.', 'Diamogli un nome.'],
  ['m', 'It turned out to be a mistake.', 'Si è rivelato un errore.', 'Si è rivelato un errore.', 'Ha corretto un errore.', 'Non era un errore.'],
]);

// ---------------------------------------------------------------------------------------
// Dettato: «frase|traduzione|altre scritture accettate separate da ‖».
const dictItems = [];
const dict = (level, list) => list.forEach((l, i) => {
  const [en, it, alt] = l.split('|');
  dictItems.push({ id: `en.dict.${level.toLowerCase()}-${pad(i + 1)}`, level, en, it, ...(alt && { alt: alt.split('‖') }) });
});
dict('A1', [
  'I live in a small apartment.|Abito in un piccolo appartamento.',
  'My sister is a teacher.|Mia sorella fa l\'insegnante.',
  "We have lunch at one o'clock.|Pranziamo all'una.|We have lunch at 1 o'clock.‖We have lunch at one.‖We have lunch at 1.",
  'Where is the train station?|Dov\'è la stazione?|Where\'s the train station?',
  "I don't like cold weather.|Non mi piace il freddo.",
  'Can I have a glass of water?|Posso avere un bicchiere d\'acqua?',
  'He gets up at seven every day.|Si alza alle sette tutti i giorni.|He gets up at 7 every day.',
  'This is my favorite song.|Questa è la mia canzone preferita.|This is my favourite song.',
  'There are two chairs in the kitchen.|Ci sono due sedie in cucina.|There are 2 chairs in the kitchen.',
  "What's your phone number?|Qual è il tuo numero di telefono?|What is your phone number?",
]);
dict('A2', [
  'We went to the beach last weekend.|Lo scorso fine settimana siamo andati al mare.',
  "I'm meeting my friends tonight.|Stasera vedo i miei amici.",
  'It was raining when I left the house.|Pioveva quando sono uscito di casa.',
  'This restaurant is cheaper than the other one.|Questo ristorante costa meno dell\'altro.',
  "She's going to study medicine.|Studierà medicina.|She is going to study medicine.",
  'How much milk do we need?|Quanto latte ci serve?',
  "I'll send you the photos tomorrow.|Domani ti mando le foto.",
  'They were watching a movie at nine.|Alle nove stavano guardando un film.|They were watching a movie at 9.',
  'Turn left at the end of the street.|In fondo alla strada gira a sinistra.',
  'Do you want to come with us?|Vuoi venire con noi?',
]);
dict('B1', [
  "I've never been to New York.|Non sono mai stato a New York.",
  "If it rains, we'll stay at home.|Se piove, restiamo a casa.|If it rains, we'll stay home.",
  'The museum was opened two years ago.|Il museo è stato aperto due anni fa.|The museum was opened 2 years ago.',
  "You don't have to bring anything.|Non devi portare niente.",
  'She used to live near the university.|Una volta abitava vicino all\'università.',
  'How long have you been waiting?|Da quanto tempo aspetti?',
  "We had already eaten when they arrived.|Avevamo già mangiato quando sono arrivati.|We'd already eaten when they arrived.",
  'You should see a doctor about that cough.|Dovresti farti vedere da un medico per quella tosse.',
  'I might be a little late tomorrow.|Domani potrei fare un po\' tardi.',
  'The man who called you is my neighbor.|L\'uomo che ti ha chiamato è il mio vicino.|The man who called you is my neighbour.',
]);
dict('B2', [
  "If I had known, I would have told you.|Se l'avessi saputo, te l'avrei detto.|If I'd known, I would have told you.‖If I had known, I'd have told you.‖If I'd known, I'd have told you.",
  "She told me she had already finished the report.|Mi ha detto che aveva già finito la relazione.|She told me she'd already finished the report.",
  'The results will be announced next week.|I risultati saranno annunciati la settimana prossima.',
  'I wish I had more time to read.|Vorrei avere più tempo per leggere.',
  'He must have left his keys at the office.|Deve aver lasciato le chiavi in ufficio.',
  "We're looking forward to seeing you again.|Non vediamo l'ora di rivederti.",
  'Despite the traffic, we arrived on time.|Nonostante il traffico, siamo arrivati in orario.',
  "I'm having my car repaired this week.|Questa settimana faccio riparare la macchina.",
  "By the time you get here, we'll have finished.|Quando arriverai, avremo finito.",
  "It's said that the castle is haunted.|Si dice che il castello sia infestato dai fantasmi.|It is said that the castle is haunted.",
]);

// ---------------------------------------------------------------------------------------
// Dialoghi: battute «A|inglese|italiano» o «B|...», domande «domanda|giusta|sbagliata|sbagliata».
// `male` = quale personaggio usa la voce maschile; l'altro usa la voce principale.
const dialogue = (level, slug, title, situation, speakers, male, lines, questions) => ({
  id: `en.dlg.${level.toLowerCase()}-${slug}`, level, title, situation, speakers, male,
  lines: lines.map((l) => { const [speaker, en, it] = l.split('|'); return { speaker, en, it }; }),
  questions: questions.map((q) => { const [prompt, ...options] = q.split('|'); return { prompt, options, answer: options[0] }; }),
});

const dialogues = [
  dialogue('A1', 'cafe', 'Al bar', 'Anna ordina qualcosa in un bar.', { A: 'Barista', B: 'Anna' }, 'A', [
    'A|Hi! What can I get you?|Ciao! Cosa ti porto?',
    'B|Hi. Can I have a coffee, please?|Ciao. Posso avere un caffè, per favore?',
    'A|Sure. Small or large?|Certo. Piccolo o grande?',
    'B|Small, please. And a croissant.|Piccolo, grazie. E un croissant.',
    'A|Anything else?|Altro?',
    'B|No, thanks. How much is it?|No, grazie. Quanto viene?',
    "A|That's five fifty.|Sono cinque dollari e cinquanta.",
    'B|Here you are. Thank you!|Ecco a te. Grazie!',
  ], ['Cosa ordina Anna?|Un caffè piccolo e un croissant|Un caffè grande|Un tè e un croissant',
    'Quanto paga?|5.50 dollari|15 dollari|5 dollari']),
  dialogue('A1', 'neighbors', 'Nuovi vicini', 'Luca conosce una nuova vicina di casa.', { A: 'Luca', B: 'Emma' }, 'A', [
    "A|Hi, I'm Luca. I live next door.|Ciao, sono Luca. Abito qui accanto.",
    "B|Oh, hi! I'm Emma. Nice to meet you.|Oh, ciao! Sono Emma. Piacere.",
    'A|Nice to meet you too. Are you new here?|Piacere mio. Sei nuova qui?',
    'B|Yes, I moved in last week.|Sì, mi sono trasferita la settimana scorsa.',
    'A|Where are you from?|Di dove sei?',
    "B|I'm from Canada, but I work here now.|Sono canadese, ma adesso lavoro qui.",
    'A|Welcome! If you need anything, just knock.|Benvenuta! Se ti serve qualcosa, bussa pure.',
    "B|Thanks, that's very kind.|Grazie, sei molto gentile.",
  ], ['Dove abita Luca?|Nella casa accanto|Al piano di sopra|Lontano da Emma',
    'Da dove viene Emma?|Dal Canada|Dall\'Italia|Dagli Stati Uniti',
    'Quando si è trasferita Emma?|La settimana scorsa|Ieri|Un anno fa']),
  dialogue('A2', 'directions', 'Chiedere indicazioni', 'Un turista chiede la strada per il museo.', { A: 'Turista', B: 'Passante' }, 'B', [
    'A|Excuse me, how do I get to the museum?|Mi scusi, come arrivo al museo?',
    'B|Go straight ahead and take the second left.|Vada sempre dritto e prenda la seconda a sinistra.',
    'A|The second left?|La seconda a sinistra?',
    'B|Yes. Then walk past the park. The museum is on your right.|Sì. Poi superi il parco. Il museo è sulla destra.',
    'A|Is it far?|È lontano?',
    "B|Not really. It's about ten minutes on foot.|Non molto. Sono circa dieci minuti a piedi.",
    'A|Great, thank you so much!|Perfetto, grazie mille!',
    "B|You're welcome. Enjoy your visit!|Prego. Buona visita!",
  ], ['Dove deve girare il turista?|Alla seconda a sinistra|Alla prima a destra|Alla seconda a destra',
    'Quanto ci vuole a piedi?|Circa dieci minuti|Circa venti minuti|Un\'ora',
    'Dov\'è il museo?|Dopo il parco, sulla destra|Davanti al parco|Dopo il parco, sulla sinistra']),
  dialogue('A2', 'hotel', 'In albergo', 'Marco arriva in albergo.', { A: 'Receptionist', B: 'Marco' }, 'B', [
    'A|Good evening. How can I help you?|Buonasera. Come posso aiutarla?',
    'B|Hi, I have a reservation. My name is Marco Bianchi.|Salve, ho una prenotazione. Mi chiamo Marco Bianchi.',
    'A|Let me check. Yes, a double room for three nights.|Controllo. Sì, una camera doppia per tre notti.',
    "B|That's right. What time is breakfast?|Esatto. A che ora è la colazione?",
    'A|From seven to ten, in the restaurant on the first floor.|Dalle sette alle dieci, nel ristorante al piano terra.',
    'B|And is there Wi-Fi in the room?|E in camera c\'è il Wi-Fi?',
    'A|Yes, the password is on your key card.|Sì, la password è sulla tessera della camera.',
    'B|Perfect. Thanks a lot.|Perfetto. Grazie mille.',
  ], ['Per quante notti ha prenotato Marco?|Tre|Due|Una settimana',
    'Fino a che ora si fa colazione?|Fino alle dieci|Fino alle nove|Fino alle undici',
    'Dov\'è il ristorante? (attenzione: è un albergo americano)|Al piano terra|Al primo piano|Al secondo piano']),
  dialogue('B1', 'doctor', 'Dal medico', 'Paolo va dalla dottoressa perché sta male.', { A: 'Dottoressa', B: 'Paolo' }, 'B', [
    'A|So, what seems to be the problem?|Allora, qual è il problema?',
    "B|I've had a sore throat for three days, and now I've got a fever.|Ho mal di gola da tre giorni, e adesso ho anche la febbre.",
    'A|Have you taken anything for it?|Ha preso qualcosa?',
    "B|Just some painkillers, but they haven't helped much.|Solo degli antidolorifici, ma non sono serviti a molto.",
    'A|Let me have a look. Your throat is quite red. It might be an infection.|Vediamo. La gola è piuttosto arrossata. Potrebbe essere un\'infezione.',
    'B|Do I need antibiotics?|Mi servono gli antibiotici?',
    "A|Not yet. Drink plenty of fluids and rest. If you don't feel better by Friday, come back.|Per ora no. Beva molto e si riposi. Se entro venerdì non sta meglio, torni da me.",
    'B|OK, thank you, doctor.|Va bene, grazie dottoressa.',
  ], ['Da quanto tempo Paolo ha mal di gola?|Da tre giorni|Da una settimana|Da ieri',
    'Cosa ha preso finora?|Degli antidolorifici|Degli antibiotici|Niente',
    'Cosa gli consiglia la dottoressa?|Bere molto e riposare|Prendere subito gli antibiotici|Tornare domani']),
  dialogue('B1', 'meeting', 'Spostare una riunione', 'Sara chiede a un collega di spostare una riunione.', { A: 'Sara', B: 'Tom' }, 'B', [
    'A|Hi Tom, do you have a minute?|Ciao Tom, hai un minuto?',
    "B|Sure. What's up?|Certo. Che c'è?",
    "A|I can't make the meeting on Thursday. Could we move it to Friday morning?|Giovedì non riesco a venire alla riunione. Possiamo spostarla a venerdì mattina?",
    "B|Friday morning is tricky. I have a client call at ten. How about the afternoon?|Venerdì mattina è complicato: alle dieci ho una chiamata con un cliente. E il pomeriggio?",
    "A|Two o'clock would work for me.|Per me le due andrebbero bene.",
    "B|Great. I'll send everyone a new invite.|Perfetto. Mando a tutti un nuovo invito.",
    'A|Thanks. And could you add the sales report to the agenda?|Grazie. E potresti aggiungere il report delle vendite all\'ordine del giorno?',
    'B|Sure, no problem.|Certo, nessun problema.',
  ], ['Perché Sara chiede di spostare la riunione?|Giovedì non può esserci|Vuole più tempo per il report|Tom è malato',
    'Quando sarà la riunione?|Venerdì alle due|Venerdì alle dieci|Giovedì alle due',
    'Cosa farà Tom?|Manderà un nuovo invito a tutti|Chiamerà Sara venerdì mattina|Scriverà il report delle vendite']),
  dialogue('B2', 'landlord', 'Il riscaldamento guasto', 'Laura telefona al padrone di casa perché il riscaldamento non funziona.', { A: 'Laura', B: 'Mr. Davis' }, 'B', [
    "A|Hi, Mr. Davis. I'm calling about the heating. It's been broken since Monday.|Buongiorno, signor Davis. La chiamo per il riscaldamento: è guasto da lunedì.",
    "B|I'm sorry to hear that. Have you tried resetting the boiler?|Mi dispiace. Ha provato a resettare la caldaia?",
    'A|Yes, twice. It comes on for a few minutes and then it shuts off again.|Sì, due volte. Si accende per qualche minuto e poi si spegne di nuovo.',
    "B|That sounds like a problem with the pressure. I'll get a plumber to take a look.|Sembra un problema di pressione. Faccio venire un idraulico a dare un'occhiata.",
    "A|Could it be today? It's freezing in here, and I work from home.|Potrebbe essere oggi? Qui dentro si gela, e io lavoro da casa.",
    "B|I'll do my best, but I can't promise anything before tomorrow morning.|Farò il possibile, ma prima di domattina non posso promettere niente.",
    'A|All right. In the meantime, would you mind if I used an electric heater?|D\'accordo. Nel frattempo, le dispiace se uso una stufetta elettrica?',
    "B|Not at all. Just keep the receipt, and I'll take it off next month's rent.|Per niente. Tenga lo scontrino e glielo scalo dall'affitto del mese prossimo.",
  ], ['Da quando non funziona il riscaldamento?|Da lunedì|Da ieri|Da una settimana',
    'Quando potrebbe arrivare l\'idraulico?|Probabilmente non prima di domattina|Oggi pomeriggio, sicuramente|Tra una settimana',
    'Cosa propone il signor Davis per la stufetta?|Di scalarne il costo dall\'affitto|Di dividere la spesa|Di non usarla']),
  dialogue('B2', 'interview', 'Colloquio di lavoro', 'Giulia sostiene un colloquio per un nuovo lavoro.', { A: 'Selezionatore', B: 'Giulia' }, 'A', [
    'A|Thanks for coming in, Giulia. Could you tell me a bit about your current role?|Grazie di essere venuta, Giulia. Mi parla un po\' del suo ruolo attuale?',
    "B|Sure. I'm a project engineer at a construction company. I've been there for four years.|Certo. Sono ingegnere di progetto in un'impresa di costruzioni. Ci lavoro da quattro anni.",
    'A|And why are you looking to leave?|E perché vuole cambiare?',
    "B|I've learned a lot, but I'd like to take on more responsibility, and your company works on larger projects.|Ho imparato molto, ma vorrei avere più responsabilità, e la vostra azienda lavora su progetti più grandi.",
    'A|What would you say is your biggest weakness?|Qual è secondo lei il suo punto debole?',
    "B|I sometimes find it hard to delegate. I'm working on it by trusting my team with more of the planning.|A volte faccio fatica a delegare. Ci sto lavorando, affidando al mio gruppo una parte maggiore della pianificazione.",
    "A|That's a good answer. Do you have any questions for us?|Ottima risposta. Ha qualche domanda per noi?",
    'B|Yes. What would a typical week look like in this position?|Sì. Come sarebbe una settimana tipo in questo ruolo?',
  ], ['Da quanto tempo Giulia lavora nell\'azienda attuale?|Da quattro anni|Da due anni|Da sei mesi',
    'Perché vuole cambiare lavoro?|Vuole più responsabilità e progetti più grandi|Vuole uno stipendio più alto|Non va d\'accordo con il suo capo',
    'Qual è il suo punto debole?|Fa fatica a delegare|Arriva spesso in ritardo|Non sa lavorare in gruppo']),
];

mkdirSync(DIR, { recursive: true });
save('minimal-pairs', { type: 'minimal-pair', units: minimalPairs });
save('pick-meaning', { type: 'pick-meaning', items: pickItems });
save('dictation', { type: 'dictation', items: dictItems });
save('dialogues', { type: 'dialogue', items: dialogues });
save('shadowing', { type: 'shadowing', items: shadowing });

const texts = new Set([
  ...minimalPairs.flatMap((u) => u.pairs.flat().map((x) => x.en)),
  ...pickItems.map((x) => x.en), ...dictItems.map((x) => x.en),
  ...dialogues.flatMap((d) => d.lines.map((l) => l.en)), ...shadowing.flatMap((s) => s.sentences.map((x) => x.en)),
]);
console.log(`Coppie minime: ${minimalPairs.length} suoni, ${minimalPairs.reduce((n, u) => n + u.pairs.length, 0)} coppie`);
console.log(`Ascolta e scegli: ${pickItems.length}; dettati: ${dictItems.length}; dialoghi: ${dialogues.length} (${dialogues.reduce((n, d) => n + d.lines.length, 0)} battute); shadowing: ${shadowing.length} serie (${shadowing.reduce((n, s) => n + s.sentences.length, 0)} frasi)`);
console.log(`Testi audio distinti: ${texts.size}, caratteri: ${[...texts].reduce((n, t) => n + t.length, 0)}`);
