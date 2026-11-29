import { FigureSummaryEntry, MetricSummaryEntry } from '../types/lesson';

// ============================================================================
// SCHEDA 7 · RIEPILOGO FIGURE RETORICHE
// Trascrizione integrale dal PDF "Schema delle figure retoriche principali
// con esempi tratti dalle canzone italiane & dal linguaggio comune"
// ============================================================================

export const FIGURE_SUMMARY_TITLE =
  'Schema delle figure retoriche principali con esempi tratti dalle canzone italiane & dal linguaggio comune';

export const FIGURE_SUMMARY_ENTRIES: FigureSummaryEntry[] = [
  // FIGURE RETORICHE DI SUONO
  {
    id: 'fig-onomatopea',
    category: 'suono',
    name: 'Onomatopea',
    definition: [
      {
        text: 'Imitazione di un suono tramite una successione di lettere priva di significato',
      },
    ],
    examples: [
      [{ text: 'Click, boom, boom, boom', bold: true }, { text: ' (Rose Villain)' }],
    ],
  },
  {
    id: 'fig-parola-onomatopeica',
    category: 'suono',
    name: 'Parola onomatopeica',
    definition: [
      {
        text: 'Imitazione di un suono tramite una parola di senso compiuto',
      },
    ],
    examples: [
      [
        { text: 'Bisbiglio', bold: true },
        { text: ' mentre ci abbracciamo (Jovanotti)' },
      ],
    ],
  },
  {
    id: 'fig-allitterazione',
    category: 'suono',
    name: 'Allitterazione',
    definition: [
      {
        text: 'Ripetizione degli stessi suoni in una serie di parole vicine',
      },
    ],
    examples: [
      [
        { text: 'S', bold: true },
        { text: 'ono ', },
        { text: 's', bold: true },
        { text: 'olo ', },
        { text: 's', bold: true },
        { text: 'tasera ', },
        { text: 's', bold: true },
        { text: 'enza di te (Jovanotti)' },
      ],
    ],
  },
  {
    id: 'fig-paronomasia',
    category: 'suono',
    name: 'Paronomasia',
    definition: [
      {
        text: 'Accostamento di parole di suono uguale o simile, ma diverse nel significato',
      },
    ],
    examples: [
      [
        { text: 'Non è ' },
        { text: 'temporaneo', bold: true },
        { text: ' questo ' },
        { text: 'temporale', bold: true },
        { text: ' (Shade)' },
      ],
    ],
  },

  // FIGURE RETORICHE DI POSIZIONE — basate sulla ripetizione
  {
    id: 'fig-anafora',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Anafora',
    definition: [
      {
        text: 'Ripetizione della stessa parola o di un’espressione all’inizio di frasi o versi successivi.',
      },
    ],
    examples: [
      [{ text: 'Ogni volta', bold: true }, { text: ' che viene giorno' }],
      [{ text: 'Ogni volta', bold: true }, { text: ' che ritorno… (Vasco)' }],
    ],
  },
  {
    id: 'fig-epifora',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Epifora',
    definition: [
      {
        text: 'Ripetizione della stessa parola o di un’espressione alla fine di frasi o versi successivi.',
      },
    ],
    examples: [
      [
        { text: 'E sentire tutto il calore ' },
        { text: 'che ora non ho', bold: true },
      ],
      [
        { text: 'E avere un po’ di pace ' },
        { text: 'che ora non ho', bold: true },
        { text: '. (Neffa)' },
      ],
    ],
  },
  {
    id: 'fig-anadiplosi',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Anadiplosi',
    definition: [
      {
        text: 'Ripetizione della stessa parola o di un’espressione alla fine di un verso e all’inizio di un successivo',
      },
    ],
    examples: [
      [{ text: 'Triste pensare che ' }, { text: 'noi', bold: true }],
      [{ text: 'Noi', bold: true }, { text: ' due non saremo niente. (Calcutta)' }],
    ],
  },
  {
    id: 'fig-poliptoto',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Poliptoto',
    definition: [
      {
        text: 'Ripetizione di una parola già usata, a breve distanza, con funzione sintattica diversa oppure con variazioni grammaticali',
      },
    ],
    examples: [
      [
        { text: 'Nel feed hai solamente foto di ' },
        { text: 'paesaggi', bold: true },
        { text: ' / e forse è perché sei un ' },
        { text: 'paesaggio', bold: true },
        { text: ' pure tu (Pinguini Tattici Nucleari)' },
      ],
    ],
  },
  {
    id: 'fig-ripetizione',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Ripetizione',
    definition: [
      {
        text: 'Ripetizione generica della stessa parola in vari punti del testo, priva di schemi fissi',
      },
    ],
    examples: [
      [
        {
          text: 'E salirò, salirò, salirò, salirò / fra le rose di questo giardino / salirò, salirò… (Daniele Silvestri)',
        },
      ],
    ],
  },
  {
    id: 'fig-figura-etimologica',
    category: 'posizione',
    subcategory: 'Figure di posizione basate sulla ripetizione',
    name: 'Figura etimologica',
    definition: [
      {
        text: 'Accostamento di parole che hanno la stessa radice etimologica, ma significato diverso',
      },
    ],
    examples: [
      [
        {
          text: 'Sai che si nasce soli e si muore solisti… (Pinguini Tattici Nucleari)',
        },
      ],
    ],
  },

  // FIGURE RETORICHE DI POSIZIONE — basate sulla particolare disposizione delle parole
  {
    id: 'fig-climax',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Climax',
    definition: [
      {
        text: 'Disporre frasi, sostantivi o aggettivi in una serie progressiva per intensità, dal più debole al più forte (climax ',
      },
      { text: 'ascendente', bold: true },
      { text: ') o viceversa (climax ' },
      { text: 'discendente', bold: true },
      { text: ' o anticlimax).' },
    ],
    examples: [
      [
        {
          text: 'Senza tutte quelle stupide, noiose, luride emozioni (Fulminacci)',
        },
      ],
    ],
  },
  {
    id: 'fig-chiasmo',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Chiasmo',
    definition: [
      {
        text: 'Disposizione di parole uguali o con lo stesso ruolo sintattico o appartenenti allo stesso campo semantico in modo incrociato, come a formare una X',
      },
    ],
    examples: [
      [{ text: 'Più sogni e meno fai,' }],
      [{ text: 'più fai e meno sogni. (Fabri Fibra)' }],
    ],
  },
  {
    id: 'fig-asindeto',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Asindeto',
    definition: [
      {
        text: 'Accostamento di parole o intere frasi legate tra loro senza congiunzioni',
      },
    ],
    examples: [
      [{ text: 'Case, libri, auto, viaggi, fogli di giornale (Tiziano Ferro)' }],
    ],
  },
  {
    id: 'fig-polisindeto',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Polisindeto',
    definition: [
      {
        text: 'Accostamento di parole o intere frasi legate tra loro attraverso la ripetizione di congiunzioni.',
      },
    ],
    examples: [
      [
        {
          text: 'Vivere e sperare di star meglio, vivere e non essere mai contento, vivere e restare sempre al vento (Vasco)',
        },
      ],
    ],
  },
  {
    id: 'fig-enumerazione',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Enumerazione',
    definition: [
      {
        text: 'Elenco di parole (sia con che senza congiunzioni) collegate tra loro perché appartengono allo stesso campo semantico o perché servono a chiarire un concetto',
      },
    ],
    examples: [
      [
        {
          text: 'Ricordi la strada, la musica, i vecchi, il freddo, i capelli perfetti, la voglia di fare di tutto pur di stare fermi… (Fulminacci)',
        },
      ],
    ],
  },
  {
    id: 'fig-anastrofe',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Anastrofe',
    definition: [
      {
        text: 'Disposizione delle parole in ordine inverso rispetto a quello comune (verbo prima del soggetto, complemento oggetto prima del verbo…)',
      },
    ],
    examples: [
      [
        {
          text: 'Cammineremo per ‘sta strada e non sarò mai stanco / fino a che ',
        },
        {
          text: 'il tempo porterà sui tuoi capelli il bianco',
          bold: true,
        },
        { text: ' (Maneskin)' },
      ],
      [{ text: 'La Coop sei tu', bold: true }],
    ],
  },
  {
    id: 'fig-iperbato',
    category: 'posizione',
    subcategory:
      'Figure di posizione basate sulla particolare disposizione delle parole',
    name: 'Iperbato',
    definition: [
      {
        text: 'Separazione di due termini sintatticamente uniti ottenuta inserendo uno o più elementi di mezzo',
      },
    ],
    examples: [
      [{ text: 'Il ' }, { text: 'di lei', bold: true }, { text: ' fratello' }],
      [
        { text: 'Replicherò alle, ' },
        { text: 'senza dubbio numerose', bold: true },
        { text: ', obiezioni' },
      ],
    ],
  },

  // FIGURE RETORICHE DI SIGNIFICATO
  {
    id: 'fig-similitudine',
    category: 'significato',
    name: 'Similitudine',
    definition: [
      {
        text: 'Confronto esplicito tra due termini realizzato attraverso avverbi o locuzioni avverbiali o espressioni equivalenti',
      },
    ],
    examples: [
      [
        { text: 'Come', bold: true },
        {
          text: ' polvere sottile questa idea del fallimento si posa dappertutto, la respiri (Willie Peyote)',
        },
      ],
    ],
  },
  {
    id: 'fig-metafora',
    category: 'significato',
    name: 'Metafora',
    definition: [
      {
        text: 'Similitudine abbreviata (priva di avverbi o altre espressioni che suggeriscano un paragone). Trasposizione simbolica di significati – per cui un’immagine ne rappresenta un’altra',
      },
    ],
    examples: [
      [
        { text: 'Tu prova ad ' },
        { text: 'avere un mondo nel cuore', bold: true },
        { text: ' / e non riesci ad esprimerlo con le parole (De Andrè)' },
      ],
    ],
  },
  {
    id: 'fig-allegoria',
    category: 'significato',
    name: 'Allegoria',
    definition: [
      {
        text: 'Metafora estesa e insistita, spesso comprensibile soltanto in riferimento a un codice culturale condiviso',
      },
    ],
    examples: [
      [
        {
          text: 'Ero un angelo, ma poi ho deciso di sfidare Dio. (Artie 5ive)',
        },
      ],
    ],
  },
  {
    id: 'fig-apostrofe',
    category: 'significato',
    name: 'Apostrofe',
    definition: [
      {
        text: 'Si ha quando nel testo ci si rivolge direttamente al destinatario (sia esso una persona, un oggetto o un concetto astratto) utilizzando la seconda persona singolare o plurale.',
      },
    ],
    examples: [
      [
        { text: 'Io T.V.B. ' },
        { text: 'cara Italia', bold: true },
        { text: ' / ' },
        { text: 'sei', bold: true },
        { text: ' la mia dolce metà (Ghali)' },
      ],
    ],
  },
  {
    id: 'fig-perifrasi',
    category: 'significato',
    name: 'Perifrasi',
    definition: [
      {
        text: 'Consiste nel sostituire una o più parole di una frase con altre che ne richiamino il senso o lo veicolino in modo più suggestivo o efficace.',
      },
    ],
    examples: [
      [
        { text: 'Vedo stelle che cadono / ' },
        { text: 'è la notte dei desideri', bold: true },
        { text: ' (Jovanotti)' },
      ],
    ],
  },
  {
    id: 'fig-metonimia',
    category: 'significato',
    name: 'Metonimia',
    definition: [
      {
        text: 'È la sostituzione di un termine con un altro, che è legato a quello che si sottintende secondo relazioni qualitative di vario genere: l’effetto per la causa, l’astratto per il concreto, il contenitore per il contenuto, il simbolo per la cosa (=pietra e fionda per età primitiva), il messaggero per il messaggio (=Cristo per fede cristiana), il materiale per l’oggetto....',
      },
    ],
    examples: [
      [{ text: '“Bere un bicchiere”' }],
      [{ text: '“Sei un cuore”' }],
      [{ text: '“Ho portato Ungaretti agli esami”' }],
    ],
  },
  {
    id: 'fig-sineddoche',
    category: 'significato',
    name: 'Sineddoche',
    definition: [
      {
        text: 'È la sostituzione di un termine con un altro, che è legato a quello che si sottintende secondo relazioni quantitative di vario genere: il tutto per la parte, la parte per il tutto, il genere per la specie...',
      },
    ],
    examples: [[{ text: 'Le pupille offuscate (Montale)' }]],
  },
  {
    id: 'fig-ipallage',
    category: 'significato',
    name: 'Ipallage',
    definition: [
      {
        text: 'Consiste nel riferire sul piano grammaticale una parte del discorso a un termine diverso da quello cui si riferisce sul piano logico.',
      },
    ],
    examples: [[{ text: 'Le ali maligne (Ungaretti)' }]],
  },
  {
    id: 'fig-sinestesia',
    category: 'significato',
    name: 'Sinestesia',
    definition: [
      {
        text: 'Accostamento di termini che si riferiscono a campi sensoriali diversi',
      },
    ],
    examples: [[{ text: 'Eco fredda (Ungaretti)' }]],
  },
  {
    id: 'fig-personificazione',
    category: 'significato',
    name: 'Personificazione',
    definition: [
      {
        text: 'L’attribuzione di caratteristiche e azioni umane a oggetti, elementi naturali o concetti astratti',
      },
    ],
    examples: [
      [
        {
          text: 'I girasoli con gli occhiali mi hanno detto “Stai attento alla luce” (Lucio Corsi)',
        },
      ],
    ],
  },
  {
    id: 'fig-analogia',
    category: 'significato',
    name: 'Analogia',
    definition: [
      {
        text: 'Accostamento di elementi o di immagini che non hanno alcuna evidente relazione logica',
      },
    ],
    examples: [[{ text: 'È il mio cuore il paese più straziato (Ungaretti)' }]],
  },
  {
    id: 'fig-antitesi',
    category: 'significato',
    name: 'Antitesi',
    definition: [
      {
        text: 'Accostamento di parole o frasi in contrasto evidente tra loro, di significato opposto',
      },
    ],
    examples: [
      [
        {
          text: 'Tu sei più calda del Sole, io invece freddo, Mercurio (Lazza)',
        },
      ],
    ],
  },
  {
    id: 'fig-endiadi',
    category: 'significato',
    name: 'Endiadi',
    definition: [
      {
        text: 'Accostamento di due parole di significato molto simile a scopo rafforzativo',
      },
    ],
    examples: [[{ text: 'Movesi il vecchierel canuto e bianco (Petrarca)' }]],
  },
  {
    id: 'fig-iperbole',
    category: 'significato',
    name: 'Iperbole',
    definition: [
      {
        text: 'Consiste nell’esagerare (per eccesso o per difetto) per esprimere un concetto o un’idea. Il risultato è un’affermazione inverosimile (=iperbole)',
      },
    ],
    examples: [
      [{ text: 'Tu sei la cosa più bella che abbia mai visto (Luché)' }],
    ],
  },
  {
    id: 'fig-litote',
    category: 'significato',
    name: 'Litote',
    definition: [
      {
        text: 'Consiste nell’affermare un concetto negando il suo contrario',
      },
    ],
    examples: [
      [
        {
          text: 'Sai penso che / non sia stato inutile stare insieme a te (Gianluca Grignani)',
        },
      ],
    ],
  },
  {
    id: 'fig-ossimoro',
    category: 'significato',
    name: 'Ossimoro',
    definition: [
      {
        text: 'L’accostamento di due parole i cui significati si contraddicono (spesso sostantivo e aggettivo)',
      },
    ],
    examples: [
      [
        { text: 'Metti un po\' di musica leggera nel ' },
        { text: 'silenzio assordante', bold: true },
        { text: ' (Colapesce e Dimartino)' },
      ],
    ],
  },
];

// ============================================================================
// SCHEDA 8 · RIEPILOGO SCHEMI METRICI (Metrica italiana completa)
// ============================================================================

export const METRICA_SUMMARY_ENTRIES: MetricSummaryEntry[] = [
  // 1. DISPOSIZIONE DELLE RIME
  {
    id: 'met-baciata',
    category: 'disposizione',
    name: 'Rima baciata (o accoppiata)',
    schemaCode: 'AA BB CC',
    description:
      'Due versi consecutivi rimano tra loro formando una coppia. Tipica dei distici, delle filastrocche e della chiusura di forme come l’ottava rima.',
    example: 'amore : core / vento : momento',
  },
  {
    id: 'met-alternata',
    category: 'disposizione',
    name: 'Rima alternata',
    schemaCode: 'ABAB CDCD',
    description:
      'I versi dispari rimano tra loro e quelli pari tra loro. Molto diffusa nelle quartine (fronte del sonetto di Iacopo da Lentini, fronte della canzone di Guinizzelli) e nei primi sei versi dell’ottava.',
    example: 'core (A) / piacimento (B) / amore (A) / nutricamento (B)',
  },
  {
    id: 'met-incrociata',
    category: 'disposizione',
    name: 'Rima incrociata (o abbracciata / chiusa)',
    schemaCode: 'ABBA CDDC',
    description:
      'Una coppia di rime esterne racchiude («abbraccia») una coppia di rime interne: il 1° verso rima con il 4°, il 2° con il 3°. È lo schema più frequente nelle quartine del sonetto (Cavalcanti, Petrarca).',
    example: 'core (A) / dormia (B) / mia (B) / Amore (A)',
  },
  {
    id: 'met-incatenata',
    category: 'disposizione',
    name: 'Rima incatenata (o terza rima / dantesca)',
    schemaCode: 'ABA BCB CDC DED…',
    description:
      'Le strofe di tre versi sono collegate a catena: il verso centrale di ogni terzina introduce la rima dei due versi esterni della terzina successiva, fino al verso isolato finale (rima orfana).',
    example: 'Dante, Divina Commedia: vita (A) / oscura (B) / smarrita (A)',
  },
  {
    id: 'met-ripetuta',
    category: 'disposizione',
    name: 'Rima ripetuta (o replicata)',
    schemaCode: 'ABC ABC · ACD ACD',
    description:
      'Le rime di una sequenza di tre (o più) versi ritornano esattamente nello stesso ordine nel blocco successivo. Tipica delle terzine del sonetto.',
    example: 'core (A) / rio (C) / naturalmente (D) · concepitore (A) / desio (C) / gente (D)',
  },
  {
    id: 'met-invertita',
    category: 'disposizione',
    name: 'Rima invertita (o speculare / retrograda)',
    schemaCode: 'ABC CBA · CDE EDC',
    description:
      'Le rime ritornano nella seconda terzina in ordine speculare (inverso) rispetto alla prima.',
    example: 'disfatto (C) / mosse (D) / fianco (E) · ... (E) / (D) / (C)',
  },
  {
    id: 'met-monorima',
    category: 'disposizione',
    name: 'Rima costante (o monorima)',
    schemaCode: 'AAAA · BBBB',
    description:
      'Tutti i versi di una strofa o di una lassa presentano la medesima rima. Tipica delle lasse epiche medievali e della poesia didascalico-religiosa delle origini.',
    example: 'Quattro versi consecutivi tutti uscenti in -ore',
  },
  {
    id: 'met-irrelata',
    category: 'disposizione',
    name: 'Verso irrelato (o rima chiave)',
    schemaCode: 'ABCB · X',
    description:
      'Verso che non rima con nessun altro all’interno della propria strofa (talvolta rimato con un verso corrispondente della strofa successiva, detto «chiave»).',
    example: 'Quartina in cui solo i versi pari rimano tra loro (ABCB)',
  },

  // 2. RIME PERFETTE, IMPERFETTE E PARTICOLARI
  {
    id: 'met-perfetta',
    category: 'rime_imperfette',
    name: 'Rima perfetta',
    schemaCode: 'Identità totale',
    description:
      'Uguaglianza esatta di tutti i suoni (vocali e consonanti) a partire dall’ultima vocale accentata fino alla fine della parola.',
    example: 'amóre : córe · fióre : dolóre',
  },
  {
    id: 'met-assonanza',
    category: 'rime_imperfette',
    name: 'Assonanza (rima imperfetta)',
    schemaCode: 'Solo vocali uguali',
    description:
      'Identità delle sole vocali a partire dalla sillaba accentata fino alla fine della parola, mentre le consonanti sono diverse. Frequente nell’epica medievale, nel Cantico delle creature e nella poesia del Novecento.',
    example: 'càmpo : fàtto (a-o) · lùpo : mùro (u-o) · sòle : amòre (o-e)',
  },
  {
    id: 'met-consonanza',
    category: 'rime_imperfette',
    name: 'Consonanza (rima imperfetta)',
    schemaCode: 'Solo consonanti uguali',
    description:
      'Identità delle sole consonanti (ed eventualmente della vocale atona finale) dopo l’ultima vocale accentata, mentre la vocale accentata è diversa.',
    example: 'amàto : timùto (-t-o) · vìnto : cànto (-nt-o) · pìnci : bànci',
  },
  {
    id: 'met-siciliana',
    category: 'rime_imperfette',
    name: 'Rima siciliana (rima imperfetta culturale)',
    schemaCode: 'i : é · u : ó',
    description:
      'Rima imperfetta derivata dalla toscanizzazione dei testi della Scuola siciliana: le vocali siciliane i e u venivano rese in toscano con é chiusa e ó chiusa, legittimando rime tra i ed e chiusa oppure tra u ed o chiusa.',
    example: 'dire : avére (orig. diri : aviri) · lùi : nói · uso : amoroso',
  },
  {
    id: 'met-ipermetra',
    category: 'rime_imperfette',
    name: 'Rima ipermetra',
    schemaCode: 'Piana + Sdrucciola',
    description:
      'Accostamento in rima di una parola piana e una parola sdrucciola: la sillaba finale atona in più della sdrucciola non viene considerata ai fini della rima (spesso elisa o assorbita dal verso seguente).',
    example: 'canòro : rèsta(no) (Pascoli)',
  },
  {
    id: 'met-ipometra',
    category: 'rime_imperfette',
    name: 'Rima ipometra',
    schemaCode: 'Tronca + Piana',
    description:
      'Rima imperfetta in cui uno dei due termini presenta una sillaba atona in meno rispetto all’altro (opposta alla rima ipermetra).',
    example: 'città : vit(a) nella sperimentazione moderna',
  },
  {
    id: 'met-occhio',
    category: 'rime_imperfette',
    name: 'Rima per l’occhio',
    schemaCode: 'Identità grafica',
    description:
      'Due parole risultano identiche nella grafia finale ma diverse nella pronuncia effettiva per diversa posizione dell’accento o diverso timbro vocalico (è / é, ò / ó).',
    example: 'vìola : viòla · pèsca : ésca',
  },
  {
    id: 'met-equivoca',
    category: 'rime_imperfette',
    name: 'Rima equivoca',
    schemaCode: 'Suono uguale, senso diverso',
    description:
      'Due parole identiche nel suono (omofone) ma diverse per significato o categoria grammaticale. Molto apprezzata nella lirica provenzale, in Dante e Petrarca.',
    example: 'ami (verbo: che tu ami) : ami (sostantivo: gli ami da pesca)',
  },
  {
    id: 'met-identica',
    category: 'rime_imperfette',
    name: 'Rima identica',
    schemaCode: 'Stessa parola',
    description:
      'La stessa identica parola ricorre in rima con identico significato. Nella Commedia Dante riserva la rima identica al nome di Cristo.',
    example: 'Cristo : Cristo : Cristo (Dante, Paradiso)',
  },
  {
    id: 'met-rimalmezzo',
    category: 'rime_imperfette',
    name: 'Rima interna e rimalmezzo (rima al mezzo)',
    schemaCode: 'Interna al verso',
    description:
      'La rima interna si crea all’interno dello stesso verso; la rimalmezzo collega la parola finale di un verso con una parola posta all’interno del verso successivo (spesso alla cesura).',
    example: 'Leopardi: «odi la sega / Del legnaiuol, che veglia / ... bottega»',
  },
  {
    id: 'met-ricca-povera',
    category: 'rime_imperfette',
    name: 'Rima ricca e rima povera',
    schemaCode: 'Estensione sonora',
    description:
      'La rima è ricca quando l’identità sonora si estende anche ai suoni precedenti la vocale accentata (es. sentire : partire); è povera quando riguarda solo la vocale finale o l’uscita minima.',
    example: 'Ricca: s-entìre / p-artìre · Povera: lì / dì',
  },

  // 3. VERSI E COMPUTO SILLABICO
  {
    id: 'met-computo',
    category: 'versi',
    name: 'Computo delle sillabe (piano, tronco, sdrucciolo)',
    schemaCode: 'Regola base',
    description:
      'Il nome del verso dipende dalla posizione dell’ultimo accento: verso piano (norma); verso tronco (si conta una sillaba in più); verso sdrucciolo (si conta una sillaba in meno). Concorrono sinalefe, dialefe, sineresi e dieresi.',
    example: 'Endecasillabo = ultimo accento sempre sulla 10ª sillaba',
  },
  {
    id: 'met-endecasillabo',
    category: 'versi',
    name: 'Endecasillabo (11 sillabe)',
    schemaCode: 'Accento su 10ª (+ 4ª o 6ª)',
    description:
      'Il verso principe della tradizione italiana. È «a maiore» se l’accento interno cade sulla 6ª sillaba, «a minore» se cade sulla 4ª. Senza rime forma l’endecasillabo sciolto.',
    example: 'A’l cor gen-til rem-pai-ra sem-pre a-mo-re (11)',
  },
  {
    id: 'met-settenario',
    category: 'versi',
    name: 'Settenario (7 sillabe)',
    schemaCode: 'Accento su 6ª',
    description:
      'Verso di sette sillabe con ultimo accento sulla 6ª. Alternato all’endecasillabo è la base della canzone, della ballata e dell’ode-canzonetta.',
    example: 'ch’a-des-so con’ fu ’l so-le (7)',
  },
  {
    id: 'met-ottonario-decasillabo',
    category: 'versi',
    name: 'Versi parisillabi (Senario, Ottonario, Decasillabo)',
    schemaCode: '6, 8, 10 sillabe',
    description:
      'Versi con numero pari di sillabe e ritmo regolare e cadenzato: senario (accenti 2ª-5ª), ottonario (accenti 3ª-7ª, tipico di ballate popolari e laudi), decasillabo (accenti fissi su 3ª-6ª-9ª).',
    example: 'Ottonario: Quant’è bella giovinezza (Lorenzo de’ Medici)',
  },
  {
    id: 'met-quinario-novenario',
    category: 'versi',
    name: 'Altri imparisillabi (Quinario e Novenario)',
    schemaCode: '5, 9 sillabe',
    description:
      'Il quinario (accento sulla 4ª) è usato spesso in alternanza o nelle forme brevi; il novenario (accento sulla 8ª, spesso 2ª-5ª-8ª) ha grande fortuna tra Otto e Novecento (Pascoli, D’Annunzio).',
    example: 'Novenario: S’udiva un sussurro di fronde',
  },
  {
    id: 'met-libero',
    category: 'versi',
    name: 'Endecasillabo sciolto e verso libero',
    schemaCode: 'Senza schema fisso',
    description:
      'L’endecasillabo sciolto mantiene la misura di 11 sillabe ma rinuncia alla rima (Parini, Foscolo, Leopardi). Il verso libero moderno supera sia il vincolo sillabico sia quello rimico.',
    example: 'Foscolo, Dei Sepolcri (endecasillabi sciolti)',
  },

  // 4. FORME METRICHE E STROFICHE
  {
    id: 'met-sonetto',
    category: 'forme',
    name: 'Sonetto',
    schemaCode: '14 endecasillabi (4+4 + 3+3)',
    description:
      'Inventato da Iacopo da Lentini nella Scuola siciliana. Diviso in fronte (due quartine, ABAB ABAB o ABBA ABBA) e sirma (due terzine a rima varia: CDC DCD, CDE CDE, CDE EDC, ACD ACD). Varianti: sonetto caudato, rinterzato.',
    example: 'Iacopo da Lentini, Amor è un desio che ven da core',
  },
  {
    id: 'met-canzone',
    category: 'forme',
    name: 'Canzone',
    schemaCode: 'Stanze di endecasillabi e settenari',
    description:
      'Forma lirica solenne composta da più strofe identiche (stanze, di solito 5–7) più eventuale congedo finale. Ogni stanza è divisa in fronte (due piedi) e sirma (o coda, talvolta divisa in volte).',
    example: 'Guinizzelli, Al cor gentil rempaira sempre amore (ABAB cDcEdE)',
  },
  {
    id: 'met-ballata',
    category: 'forme',
    name: 'Ballata',
    schemaCode: 'Ripresa + Mutazioni + Volta',
    description:
      'Nata per il canto e la danza: si apre con una ripresa (ritornello) ripetuta dopo ogni stanza. Ogni stanza è formata da due o più mutazioni (piedi) e da una volta che riprende la rima finale della ripresa.',
    example: 'Guido Cavalcanti, Perch’i’ no spero di tornar giammai',
  },
  {
    id: 'met-madrigale',
    category: 'forme',
    name: 'Madrigale',
    schemaCode: 'Terzine + Distico/i (ABA BCB CC)',
    description:
      'Breve componimento trecentesco (2 o 3 terzine di endecasillabi chiuse da 1 o 2 distici a rima baciata); dal Cinquecento diventa una strofa libera di endecasillabi e settenari.',
    example: 'Petrarca, Nova angeletta sovra l’ale accorta',
  },
  {
    id: 'met-sesta-ottava',
    category: 'forme',
    name: 'Sesta rima e Ottava rima (e Strambotto)',
    schemaCode: 'ABABCC · ABABABCC',
    description:
      'La sesta rima ha 6 endecasillabi (ABABCC). L’ottava rima ha 8 endecasillabi (ABABABCC) ed è il metro dei poemi epico-cavallereschi (Boccaccio, Ariosto, Tasso). Lo strambotto popolare usa 8 endecasillabi (ABABABAB o ABABCCDD).',
    example: 'Ariosto, Orlando furioso (ottava rima ABABABCC)',
  },
  {
    id: 'met-sestina',
    category: 'forme',
    name: 'Sestina lirica',
    schemaCode: '6 stanze × 6 versi + 3 (retrogradazione)',
    description:
      'Forma artificiosa di origine provenzale (Arnaut Daniel): 6 stanze di 6 endecasillabi senza rime interne, in cui le stesse 6 parole-rima ruotano secondo la retrogradazione incrociata (6-1-5-2-4-3) più un congedo di 3 versi.',
    example: 'Dante, Al poco giorno e al gran cerchio d’ombra',
  },
];
