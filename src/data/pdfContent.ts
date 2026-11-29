import {
  ConfrontoSection,
  PoetData,
  PoetId,
  RiconoscimentoBlock,
  RichRun,
  SectionId,
  TradizioneRow,
} from '../types/lesson';

export interface SectionNavItem {
  id: SectionId;
  numberLabel: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
}

export const SECTION_ORDER: SectionNavItem[] = [
  {
    id: 'tradizione',
    numberLabel: '1',
    shortTitle: 'Tradizione poetica',
    fullTitle: 'Tradizione poetica',
    subtitle: '2. TRADIZIONE POETICA · Quadro sinottico',
  },
  {
    id: 'riconoscimento',
    numberLabel: '2',
    shortTitle: 'Riconoscimento',
    fullTitle: 'Riconoscimento',
    subtitle: '1. RICONOSCIMENTO · Sonetto e Canzone',
  },
  {
    id: 'iacopo',
    numberLabel: '3',
    shortTitle: 'Iacopo da Lentini',
    fullTitle: 'Iacopo da Lentini',
    subtitle: 'Amor è un desio che ven da core',
  },
  {
    id: 'cavalcanti',
    numberLabel: '4',
    shortTitle: 'Guido Cavalcanti',
    fullTitle: 'Guido Cavalcanti',
    subtitle: 'Voi che per li occhi mi passaste ‘l core',
  },
  {
    id: 'guinizzelli',
    numberLabel: '5',
    shortTitle: 'Guido Guinizzelli',
    fullTitle: 'Guido Guinizzelli',
    subtitle: 'Al cor gentil rempaira sempre amore',
  },
  {
    id: 'confronto',
    numberLabel: '6',
    shortTitle: 'Confronto tra i tre autori',
    fullTitle: 'Confronto tra i tre autori',
    subtitle: 'Iacopo da Lentini, Guido Guinizzelli e Guido Cavalcanti',
  },
  {
    id: 'figure',
    numberLabel: '7',
    shortTitle: 'Riepilogo figure retoriche',
    fullTitle: 'Riepilogo figure retoriche',
    subtitle: 'Schema delle figure retoriche principali · Suono, posizione e significato',
  },
  {
    id: 'metrica',
    numberLabel: '8',
    shortTitle: 'Riepilogo schemi metrici',
    fullTitle: 'Riepilogo schemi metrici',
    subtitle: 'Schemi di rima, rime imperfette, versi e forme metriche',
  },
];

// ============================================================================
// SCHEDA 1 · TRADIZIONE POETICA (Pagina 11 del PDF)
// ============================================================================

export const TRADIZIONE_HEADING = '2. TRADIZIONE POETICA';

export const TRADIZIONE_HEADERS = [
  'Autori e opera',
  'Tradizione',
  'Dove',
  'Quando',
];

export const TRADIZIONE_ROWS: TradizioneRow[] = [
  {
    autoriEOpera: [
      [{ text: 'Andrea Cappellano' }],
      [{ text: 'De amore', italic: true }],
    ],
    tradizione: [[{ text: 'Amor cortese' }]],
    dove: [
      [
        { text: 'Sud della Francia ' },
        { text: '(Provenza)', italic: true },
      ],
    ],
    quando: [[{ text: '1100 (XII secolo)' }]],
  },
  {
    autoriEOpera: [
      [{ text: 'Arnaut Daniel' }],
      [{ text: 'Arietta', italic: true }],
    ],
    tradizione: [
      [{ text: 'Lirica provenzale' }],
      [{ text: '(poesia basata sui principi dell’Amor cortese)' }],
    ],
    dove: [
      [
        { text: 'Sud della Francia ' },
        { text: '(Provenza, lingua d’oc)', italic: true },
      ],
      [
        { text: '(al Nord della Francia si sviluppava, in lingua d’oil, la ' },
        { text: 'Chanson de geste', italic: true },
        { text: ')' },
      ],
    ],
    quando: [[{ text: '1100 (XII secolo)' }]],
  },
  {
    autoriEOpera: [
      [{ text: 'Iacopo da Lentini' }],
      [{ text: 'Amor è uno desio che ven da core', italic: true }],
    ],
    tradizione: [[{ text: 'Scuola siciliana' }]],
    dove: [
      [
        { text: 'Sicilia', underline: true },
        { text: ' (& Italia meridionale) presso la corte di Federico II di Svevia' },
      ],
    ],
    quando: [
      [{ text: 'Prima metà 1200' }],
      [{ text: '(1230-1250)' }],
    ],
  },
  {
    autoriEOpera: [
      [{ text: 'Guido Guinizzelli' }],
      [{ text: 'Al cor gentil rempaira sempre amore', italic: true }],
    ],
    tradizione: [
      [{ text: 'Dolce Stilnovo' }],
      [{ text: '(precursore)' }],
    ],
    dove: [[{ text: 'Bologna' }]],
    quando: [[{ text: 'Prima metà 1200' }]],
  },
  {
    autoriEOpera: [
      [{ text: 'Guido Cavalcanti' }],
      [{ text: 'Voi che per li occhi mi passaste ‘l core', italic: true }],
    ],
    tradizione: [
      [{ text: 'Dolce Stilnovo' }],
      [{ text: '(caposcuola)' }],
    ],
    dove: [[{ text: 'Firenze' }]],
    quando: [[{ text: 'Seconda metà 1200' }]],
  },
];

// ============================================================================
// SCHEDA 2 · RICONOSCIMENTO (Pagina 10 del PDF)
// ============================================================================

export const RICONOSCIMENTO_HEADING = '1. RICONOSCIMENTO';

export const RICONOSCIMENTO_BLOCKS: RiconoscimentoBlock[] = [
  {
    id: 'sonetto',
    title: 'SONETTO (Iacopo da Lentini, Guido Cavalcanti)',
    etymology: [
      { text: 'Dal provenzale ', italic: true },
      { text: 'sonet', italic: false },
      {
        text: ', “piccolo suono”; forma metrica breve e compatta, inventata dalla Scuola Siciliana',
        italic: true,
      },
    ],
    paragraphs: [
      [
        { text: 'Il sonetto è un componimento poetico formato da ' },
        { text: 'quattordici versi endecasillabi', bold: true },
        { text: ', distribuiti in ' },
        { text: 'due quartine', bold: true },
        { text: ' e ' },
        { text: 'due terzine', bold: true },
        {
          text: '. Lo riconosco perché nel testo le prime due strofe hanno quattro versi ciascuna e le ultime due ne hanno tre ciascuna e tutti i versi sono endecasillabi.',
        },
      ],
    ],
    notaBeneTitle: 'Nota bene:',
    notaBeneItems: [
      [
        { text: '- due quartine iniziali = “fronte”, sempre a ' },
        { text: 'rima alternata ABAB', underline: true },
        { text: ' o ' },
        { text: 'incrociata ABBA', underline: true },
        { text: ')' },
      ],
      [{ text: '- due terzine finali = “sirma”, a rima varia' }],
    ],
  },
  {
    id: 'canzone',
    title: 'CANZONE (Guinizzelli)',
    etymology: [
      {
        text: 'Dal latino ‘cantio’, derivato di ‘cantare’, introdotto dai trovatori provenzali (infatti originariamente accompagnato da musica)',
        italic: true,
      },
    ],
    paragraphs: [
      [
        {
          text: 'La canzone è un componimento poetico solitamente lungo; tutte le strofe, chiamate ',
        },
        { text: 'stanze', bold: true },
        {
          text: ', seguono lo stesso schema metrico;alla fine può esserci una strofa più breve e autonoma, detta ',
        },
        { text: 'congedo', italic: true },
        { text: ' o ' },
        { text: 'licenza', italic: true },
        { text: '.' },
      ],
      [
        {
          text: 'Ogni stanza è divisa in due parti: fronte e sirma Lo riconosco perché le quattro stanze riportate nella verifica hanno ',
        },
        { text: 'dieci versi ciascuna', bold: true },
        { text: ' e ripetono la stessa disposizione di ' },
        { text: 'endecasillabi e settenari', bold: true },
        {
          text: '.All’interno di ogni stanza, inoltre, c’è una parte iniziale detta “fronte”in rima alternata (vv. 1-4)e una seconda parte detta “sirma” (vv.5-10).',
        },
      ],
    ],
  },
];

// ============================================================================
// SCHEDE 3, 4, 5 · POETI E ANALISI (Pagine 1–9 del PDF)
// ============================================================================

export const POETS_DATA: Record<PoetId, PoetData> = {
  iacopo: {
    id: 'iacopo',
    tabLabel: 'Iacopo da Lentini',
    headerKicker: 'Analisi poesie',
    fullTitle: 'Iacopo da Lentini, Amor è un desio che ven da core',
    authorName: 'Iacopo da Lentini',
    poemTitle: 'Amor è un desio che ven da core',
    unitLabel: 'Strofa',
    stanzas: [
      {
        id: 'iacopo-s1',
        label: 'Prima quartina',
        partLabel: 'Fronte · Prima quartina (ABAB)',
        verseRange: 'vv. 1–4',
        lines: [
          {
            number: 1,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'Amor è un desio che ven da’ ' },
              { text: 'core', figureIds: ['iacopo-5'] },
            ],
          },
          {
            number: 2,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'per abondanza', footnoteNumber: '1' },
              { text: ' di gran piacimento;' },
            ],
          },
          {
            number: 3,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'e li occhi in prima generan l’amore',
                figureIds: ['iacopo-1', 'iacopo-2'],
              },
            ],
          },
          {
            number: 4,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'e lo ', figureIds: ['iacopo-2'] },
              { text: 'core', figureIds: ['iacopo-2', 'iacopo-5'] },
              { text: ' li dà nutricamento.', figureIds: ['iacopo-2'] },
            ],
          },
        ],
        paraphrase: [
          'L’amore è un desiderio che nasce nel cuore per l’intensità del piacere. Gli occhi sono i primi a generare l’amore, che il cuore poi alimenta.',
        ],
      },
      {
        id: 'iacopo-s2',
        label: 'Seconda quartina',
        partLabel: 'Fronte · Seconda quartina (ABAB)',
        verseRange: 'vv. 5–8',
        lines: [
          {
            number: 5,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'Ben è alcuna fiata ' },
              { text: 'om amatore', figureIds: ['iacopo-6'] },
            ],
          },
          {
            number: 6,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'senza vedere so ’namoramento,',
                figureIds: ['iacopo-6'],
              },
            ],
          },
          {
            number: 7,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'ma quell’amor', figureIds: ['iacopo-6'] },
              { text: ' che stringe con furore' },
            ],
          },
          {
            number: 8,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'da la vista de li occhi ha nascimento',
                figureIds: ['iacopo-7'],
              },
              { text: ':' },
            ],
          },
        ],
        paraphrase: [
          'È possibile che talvolta l’uomo si innamori senza aver mai visto la persona amata; ma l’amore vero, quello che genera passione, nasce dalla visione dell’amata.',
        ],
      },
      {
        id: 'iacopo-s3',
        label: 'Prima terzina',
        partLabel: 'Sirma · Prima terzina (ACD)',
        verseRange: 'vv. 9–11',
        lines: [
          {
            number: 9,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              { text: 'ché li occhi rapresentan a lo ' },
              { text: 'core', figureIds: ['iacopo-5'] },
            ],
          },
          {
            number: 10,
            rhymeLetter: 'C',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'd’onni cosa che veden bono e rio',
                figureIds: ['iacopo-3'],
                footnoteNumber: '2',
              },
              { text: ',' },
            ],
          },
          {
            number: 11,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'com’è formata naturalmente;' }],
          },
        ],
        paraphrase: [
          'Gli occhi presentano al cuore ogni cosa che vedono, distinguendo il bene e il male nella loro natura',
        ],
      },
      {
        id: 'iacopo-s4',
        label: 'Seconda terzina',
        partLabel: 'Sirma · Seconda terzina (ACD)',
        verseRange: 'vv. 12–14',
        lines: [
          {
            number: 12,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              { text: 'e lo ' },
              { text: 'cor', figureIds: ['iacopo-5'] },
              { text: ', che di zo è concepitore,' },
            ],
          },
          {
            number: 13,
            rhymeLetter: 'C',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'imagina, e li piace quel desio:' }],
          },
          {
            number: 14,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'e questo amore regna fra la gente.',
                figureIds: ['iacopo-4'],
              },
            ],
          },
        ],
        paraphrase: [
          'E il cuore riceve il messaggio degli occhi, immagina e si compiace di quel desiderio.',
          'Questa è la natura dell’amore che è diffusa nel mondo.',
        ],
      },
    ],
    notesTitle: 'Note:',
    notes: [
      { runs: [{ text: 'Abbondanza = eccesso' }] },
      { runs: [{ text: 'Alcuna fiata = talvolta' }] },
      {
        runs: [
          { text: 'Bono e rio = le qualità buone e cattive, il bene e il male' },
        ],
      },
    ],
    footnotes: [
      { runs: [{ text: '¹ Eccesso' }] },
      { runs: [{ text: '² Ciò che è bene e ciò che è male / i pregi e i difetti.' }] },
    ],
    figures: [
      {
        id: 'iacopo-1',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s1'],
        quoteLines: [[{ text: '“E li occhi in prima generan l’amore”' }]],
        name: 'Sineddoche',
        explanationParagraphs: [
          [
            {
              text: 'La sineddoche consiste nel sostituire un termine con un altro legato da un rapporto di quantità o di estensione, per esempio la parte per il tutto. Qui «li occhi» indicano ',
            },
            { text: 'lo sguardo', bold: true },
            {
              text: ', cioè l’atto di vedere da cui, secondo Iacopo, nasce l’amore.',
            },
          ],
        ],
      },
      {
        id: 'iacopo-2',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s1'],
        quoteLines: [
          [
            { text: '«Li occhi […] ' },
            { text: 'generan', bold: true },
            { text: ' l’ amore» e «lo core li dà ' },
            { text: 'nutricamento', bold: true },
            { text: '» (vv. 3 – 4).' },
          ],
        ],
        name: 'Metafora',
        explanationParagraphs: [
          [
            {
              text: 'Le due immagini sono collegate. L’ amore è rappresentato come un essere vivente che prima viene generato e poi viene nutrito.',
            },
          ],
        ],
      },
      {
        id: 'iacopo-5',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s1', 'iacopo-s3', 'iacopo-s4'],
        quoteLines: [
          [{ text: '“core” v.1' }],
          [{ text: '”core” v. 4' }],
          [{ text: '”core” v. 9' }],
          [{ text: '”core” v. 11' }],
        ],
        name: 'Ripetizione',
        explanationParagraphs: [
          [
            {
              text: 'La ripetizione consiste nel riprendere una stessa parola o espressione in più punti del testo. «Core» ricorre ai vv. 1, 4 e 9 e torna nella forma «cor» al v. 12. La ripetizione sottolinea il ruolo del cuore, che riceve ciò che gli occhi vedono e alimenta il desiderio. Ricorre più volte anche la parola «amore».',
            },
          ],
        ],
      },
      {
        id: 'iacopo-6',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s2'],
        quoteLines: [
          [
            {
              text: '«Om amatore / senza vedere so ’ namoramento, / ma quell’ amor…» (vv. 5 – 7).',
            },
          ],
        ],
        name: 'Figura etimologica',
        explanationParagraphs: [
          [
            {
              text: 'Si accostano parole diverse della stessa famiglia lessicale, tutte riconducibili al verbo ',
            },
            { text: 'amare', italic: true },
            { text: '.' },
          ],
        ],
      },
      {
        id: 'iacopo-7',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s2'],
        quoteLines: [
          [
            { text: '«Ma quell’ amor che stringe con furore / ' },
            { text: 'da la vista de li occhi ha nascimento', bold: true },
            { text: '»' },
          ],
        ],
        name: 'Anastrofe',
        explanationParagraphs: [
          [
            {
              text: 'L’ espressione che indica l’ origine precede il verbo. Nell’ ordine più comune diremmo «ha origine dalla vista».',
            },
          ],
        ],
      },
      {
        id: 'iacopo-3',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s3'],
        quoteLines: [[{ text: '“D’onni cosa che veden bon e rio”' }]],
        name: 'Antitesi',
        explanationParagraphs: [
          [
            {
              text: 'L’antitesi accosta parole o concetti di significato opposto. Qui «bono» e «rio» indicano rispettivamente ciò che è buono e ciò che è cattivo, cioè i pregi e i difetti di ciò che si vede.',
            },
          ],
        ],
      },
      {
        id: 'iacopo-4',
        poetId: 'iacopo',
        stanzaIds: ['iacopo-s4'],
        quoteLines: [[{ text: '“e questo amore regna fra la gente”' }]],
        name: 'Personificazione',
        explanationParagraphs: [
          [
            {
              text: 'La personificazione attribuisce a un’entità astratta azioni o caratteristiche umane. Qui l’amore «regna» fra le persone come farebbe un sovrano.',
            },
          ],
        ],
      },
    ],
    commentoTitle: 'Commento analitico',
    commentoParagraphs: [
      {
        id: 'iac-c1',
        runs: [
          { text: 'Amor è un desio che ven da’ core ', italic: true },
          { text: 'è un ' },
          { text: 'sonetto', bold: true },
          {
            text: ' formato da quattordici endecasillabi, divisi in due quartine (fronte) e due terzine (sirma). Nella fronte lo schema rimico è di rime alternate (ABAB ABAB) e nella sirma invece ci sono rime ripetute (ACD ACD; la rima in ',
          },
          { text: '-ore', bold: true },
          {
            text: ', già presente nelle quartine, ritorna nel primo verso di entrambe le terzine, con «core» e «concepitore»).',
          },
        ],
      },
      {
        id: 'iac-c2',
        runs: [
          { text: 'Il sonetto fa parte di una ' },
          { text: 'tenzone', italic: true },
          {
            text: ', cioè uno scambio di componimenti poetici tra autori che discutono di un determinato argomento - in questo caso: la natura dell’amore e il processo dell’innamoramento.',
          },
        ],
      },
      {
        id: 'iac-c3',
        runs: [
          { text: 'Il tema centrale è ' },
          { text: 'la nascita dell’amore', bold: true },
          {
            text: ', che secondo l’autore nasce dalla visione dell’oggetto amato per poi essere nutrito dall’immaginazione del cuore. L’interiorità del soggetto lirico è al centro, l’esistenza di una donna amata è lasciata sottintesa.',
          },
        ],
      },
      {
        id: 'iac-c4',
        runs: [
          { text: 'L’intero sonetto ha un andamento tipico di un testo argomentativo:' },
        ],
      },
      {
        id: 'iac-c5',
        runs: [
          { text: 'Nella ' },
          { text: 'prima quartina', bold: true, targetStanzaIndex: 0 },
          {
            text: ' il poeta espone la sua tesi: definisce l’amore come un desiderio che nasce nel cuore per il forte piacere che si prova. Subito dopo precisa il ruolo degli occhi e del cuore. Gli occhi «generan l’amore», perché la vista della persona amata dà origine al sentimento - in linea con le teorie dell’amor cortese esposte nel ',
          },
          { text: 'De Amore', italic: true },
          {
            text: ' di Andrea Cappellano -, mentre il cuore «li dà nutricamento», cioè lo nutre e lo fa crescere.',
          },
        ],
      },
      {
        id: 'iac-c6',
        runs: [
          { text: 'Nella ' },
          { text: 'seconda quartina', bold: true, targetStanzaIndex: 1 },
          {
            text: ' Iacopo ammette l’esistenza di un’antitesi: a volte ci si può innamorare anche senza aver visto la persona amata; dicendo ciò richiama un altro tema tipico dell’amor cortese: l’amore da lontano. Aggiunge però che l’amore più intenso, quello vero, «che stringe con furore», può nascere solo dalla vista.',
          },
        ],
      },
      {
        id: 'iac-c7',
        runs: [
          { text: 'Nella ' },
          { text: 'prima terzina', bold: true, targetStanzaIndex: 2 },
          {
            text: ' Iacopo quindi confuta l’antitesi, spiegando perché la vista ha un ruolo così importante: gli occhi riescono a vedere la vera natura delle cose e trasmettono al cuore ciò che vedono, mostrandogli com’è fatto e quali pregi e difetti presenta. Nella ',
          },
          { text: 'seconda terzina', bold: true, targetStanzaIndex: 3 },
          {
            text: ' il cuore, definito «concepitore», riceve l’immagine e la rielabora con l’immaginazione. Il desiderio che ne deriva gli procura piacere (e si torna quindi al ',
          },
          { text: 'gran piacimento', italic: true },
          { text: ' del ' },
          {
            text: 'secondo verso',
            targetStanzaIndex: 0,
            targetVerseNumber: 2,
          },
          { text: ').' },
        ],
      },
      {
        id: 'iac-c8',
        runs: [
          {
            text: 'Il poeta conclude riaffermando la sua tesi come una verità universale: «questo amore regna fra la gente».',
          },
        ],
      },
      {
        id: 'iac-c9',
        runs: [
          { text: 'La spiegazione di Iacopo si può collegare al ' },
          { text: 'De amore', italic: true },
          { text: ' di ' },
          { text: 'Andrea Cappellano', bold: true },
          {
            text: '. Nel trattato la passione nasce dalla vista della bellezza della persona amata e dal pensiero insistente rivolto a lei. Anche nel sonetto ',
          },
          {
            text: 'la vista dà avvio all’innamoramento e l’immagine continua ad agire interiormente.',
            bold: true,
          },
          {
            text: ' Iacopo descrive questo passaggio assegnando agli occhi il compito di trasmettere l’immagine e al cuore quello di rielaborarla e alimentare il desiderio.',
          },
        ],
      },
    ],
  },

  cavalcanti: {
    id: 'cavalcanti',
    tabLabel: 'Guido Cavalcanti',
    fullTitle: 'Guido Cavalcanti, Voi che per li occhi mi passaste ‘l core',
    authorName: 'Guido Cavalcanti',
    poemTitle: 'Voi che per li occhi mi passaste ‘l core',
    unitLabel: 'Strofa',
    stanzas: [
      {
        id: 'cav-s1',
        label: 'Prima quartina',
        partLabel: 'Fronte · Prima quartina (ABBA)',
        verseRange: 'vv. 1–4',
        lines: [
          {
            number: 1,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'Voi', figureIds: ['cav-2', 'cav-3'] },
              {
                text: ' che per li occhi mi passaste ’l core',
                figureIds: ['cav-3'],
              },
            ],
          },
          {
            number: 2,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'e destaste la mente che dormia,' }],
          },
          {
            number: 3,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              { text: 'guardate', figureIds: ['cav-2', 'cav-4'] },
              { text: ' a ', figureIds: ['cav-4'] },
              {
                text: 'l’angosciosa vita mia',
                figureIds: ['cav-1', 'cav-4'],
              },
              { text: ',' },
            ],
          },
          {
            number: 4,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'che sospirando la distrugge Amore.' }],
          },
        ],
        paraphrase: [
          'Voi che, servendovi degli sguardi, mi trafiggeste il cuore e risvegliaste l’anima che dormiva, guardate la mia vita angosciosa che Amore distrugge tormentandola di sospiri.',
        ],
      },
      {
        id: 'cav-s2',
        label: 'Seconda quartina',
        partLabel: 'Fronte · Seconda quartina (ABBA)',
        verseRange: 'vv. 5–8',
        lines: [
          {
            number: 5,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'E’ vèn tagliando di sì gran valore,' }],
          },
          {
            number: 6,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'che’ deboletti spiriti van via:' }],
          },
          {
            number: 7,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'riman figura sol en segnoria' }],
          },
          {
            number: 8,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'e voce alquanta, che parla dolore.' }],
          },
        ],
        paraphrase: [
          'Egli [Amore] avanza colpendo [la mia vita] con così grande forza che i miei spiriti vitali fuggono via indeboliti. rimane in [mio] potere solo il mio corpo [vuoto] e un filo di voce, che esprime dolore.',
        ],
      },
      {
        id: 'cav-s3',
        label: 'Prima terzina',
        partLabel: 'Sirma · Prima terzina (CDE)',
        verseRange: 'vv. 9–11',
        lines: [
          {
            number: 9,
            rhymeLetter: 'C',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'Questa vertù d’amor che m’ha disfatto',
                figureIds: ['cav-3'],
              },
            ],
          },
          {
            number: 10,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'da’ vostr’ occhi gentil’ presta si mosse:',
                figureIds: ['cav-3'],
              },
            ],
          },
          {
            number: 11,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              { text: 'un dardo mi gittò', figureIds: ['cav-1', 'cav-3'] },
              { text: ' dentro dal fianco.', figureIds: ['cav-3'] },
            ],
          },
        ],
        paraphrase: [
          'Questa potenza d’amore che mi ha distrutto è arrivata velocemente dai vostri occhi nobili, come se una freccia [di Cupido] mi avesse colito nel fianco.',
        ],
      },
      {
        id: 'cav-s4',
        label: 'Seconda terzina',
        partLabel: 'Sirma · Seconda terzina (CDE)',
        verseRange: 'vv. 12–14',
        lines: [
          {
            number: 12,
            rhymeLetter: 'C',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'Sì giunse ritto ’l colpo al primo tratto,' }],
          },
          {
            number: 13,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'che l’anima tremando si riscosse' }],
          },
          {
            number: 14,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'veggendo morto ’l cor nel lato manco.' }],
          },
        ],
        paraphrase: [
          'Il colpo al primo tentativo è arrivato con così tanta precisione che la mia anima, tremando, si è risvegliata, vedendo il cuore ferito a morte [a causa della freccia conficcata] nel fianco sinistro sinistro.',
        ],
      },
    ],
    notesTitle: 'Note:',
    notes: [
      { runs: [{ text: 'Destaste = risvegliaste' }] },
      { runs: [{ text: 'E’ = egli [Amore]' }] },
      { runs: [{ text: 'Presta = rapidamente' }] },
      { runs: [{ text: 'Lato manco = fianco sinistro' }] },
      {
        runs: [
          {
            text: 'Deboletti spiriti: facoltà percettivo/sensoriali dell’uomo, personificati come se fossero entità che si muovono nel corpo umano',
          },
        ],
      },
    ],
    figures: [
      {
        id: 'cav-1',
        poetId: 'cavalcanti',
        stanzaIds: ['cav-s1', 'cav-s3'],
        quoteLines: [
          [{ text: '“L’angosciosa vita mia”' }],
          [{ text: '”un dardo mi gittò”' }],
        ],
        name: 'Anastrofe',
        explanationParagraphs: [
          [{ text: 'Inversione dell’ordine abituale delle parole nella frase' }],
        ],
      },
      {
        id: 'cav-2',
        poetId: 'cavalcanti',
        stanzaIds: ['cav-s1'],
        quoteLines: [[{ text: '“Voi”' }]],
        name: 'Apostrofe',
        explanationParagraphs: [
          [
            {
              text: 'L’apostrofe consiste nel rivolgersi direttamente a qualcuno o a qualcosa. Qui il poeta si rivolge alla donna amata con il «Voi» iniziale e prosegue con l’imperativo «guardate». La figura riguarda quindi l’intero appello alla donna.',
            },
          ],
        ],
      },
      {
        id: 'cav-3',
        poetId: 'cavalcanti',
        stanzaIds: ['cav-s1', 'cav-s3'],
        quoteLines: [
          [{ text: '“voi che per li occhi mi passaste ‘l core...”' }],
          [
            {
              text: '”...questa vertù d’amor che m’ha disfatto da’ vostr’ occhi gentil presta si mosse un dardo mi girrò dentro dal fianco”',
            },
          ],
        ],
        name: 'Metafora',
        explanationParagraphs: [
          [
            {
              text: 'La metafora esprime un concetto attraverso un’immagine fondata su una somiglianza. Qui l’effetto dello sguardo della donna è rappresentato come un colpo che, passando attraverso gli occhi dell’innamorato, gli trafigge il cuore.',
            },
          ],
        ],
      },
      {
        id: 'cav-4',
        poetId: 'cavalcanti',
        stanzaIds: ['cav-s1'],
        quoteLines: [[{ text: '“guardate a l’angosciosa vita mia”' }]],
        name: 'Anastrofe',
        explanationParagraphs: [
          [
            {
              text: 'L’anastrofe consiste nell’inversione dell’ordine abituale delle parole. Qui «l’angosciosa vita mia» corrisponde a «la mia vita angosciosa».',
            },
          ],
        ],
      },
    ],
    commentoTitle: 'Commento analitico',
    commentoParagraphs: [
      {
        id: 'cav-c1',
        runs: [
          {
            text: 'Voi che per li occhi mi passaste ‘l core ',
            italic: true,
          },
          {
            text: 'è un sonetto, composto da quattordici versi endecasillabi, organizzati secondo uno schema metrico che prevede due quartine con rima incrociata ABBA e due terzine con rima disposta CDE-EDC.',
          },
        ],
      },
      {
        id: 'cav-c2',
        runs: [
          {
            text: 'Il tema principale della poesia è la potenza distruttiva dell’Amore, che appare come entità personificata che tormenta il poeta, provocando tanta sofferenza da portare alla morte del suo cuore.',
          },
        ],
      },
      {
        id: 'cav-c3',
        runs: [
          {
            text: 'Si tratta di una tematica diversa dai motivi classici dello Stilnovismo, infatti si può parlare di ',
          },
          { text: '“Stilnovismo tragico”', bold: true },
          { text: '.' },
        ],
      },
      {
        id: 'cav-c4',
        runs: [
          {
            text: 'Ci sono continui riferimenti a termini tipici del linguaggio bellico e all’area semantica della violenza e dello scontro fisico (',
          },
          {
            text: '“passaste”, v.1',
            targetStanzaIndex: 0,
            targetVerseNumber: 1,
          },
          { text: '; ' },
          {
            text: '“distrugge”, v.4',
            targetStanzaIndex: 0,
            targetVerseNumber: 4,
          },
          { text: ', ' },
          {
            text: '“tagliando”, v.5',
            targetStanzaIndex: 1,
            targetVerseNumber: 5,
          },
          { text: '...).' },
        ],
      },
      {
        id: 'cav-c5',
        runs: [
          {
            text: 'Nella fronte del sonetto viene affrontato il tema della sofferenza amorosa: nella ',
          },
          { text: 'prima strofa', targetStanzaIndex: 0 },
          {
            text: ' il poeta si rivolge direttamente alla donna amata, descrivendo l’innamoramento come un’esperienza dolorosa nata a causa dello sguardo di lei, che gli ha ',
          },
          { text: 'trafitto', italic: true },
          { text: ' il cuore.' },
        ],
      },
      {
        id: 'cav-c6',
        runs: [
          { text: 'Nella ' },
          { text: 'seconda strofa', targetStanzaIndex: 1 },
          {
            text: ' il poeta gli effetti devastanti dell’Amore su di lui, affermando che i suoi spiriti vitali (',
          },
          {
            text: '“deboletti spiriti”, v. 6',
            targetStanzaIndex: 1,
            targetVerseNumber: 6,
          },
          {
            text: ') sono scomparsi. Nel Medioevo, infatti, si riteneva che all\'interno del corpo umano circolassero degli spiriti, cioè delle sostanze estremamente sottili e mobili che permettevano il funzionamento delle diverse facoltà vitali, permettendo la comunicazione tra il corpo e le facoltà psichiche. Nella poesia questi spiriti appaiono personificati, in fuga, per rendere l’idea di come le sue facoltà razionali sono state compromesse.',
          },
        ],
      },
      {
        id: 'cav-c7',
        runs: [
          {
            text: 'Nella sirma il poeta prima richiama nuovamente l’immagine degli ',
          },
          { text: 'occhi nobili', italic: true },
          { text: ' (' },
          {
            text: '“occhi gentil”, v.10',
            targetStanzaIndex: 2,
            targetVerseNumber: 10,
          },
          {
            text: ') della donna come la fonte dell’amore - un tema tipico della letteratura delle origini, presente già nel ',
          },
          { text: 'De Amore', italic: true },
          {
            text: ' di Andrea Cappellano e in generale della tradizione dell’amor cortese. In questa poesia, però, come già detto, l’amore è causa di sofferenza, quindi gli occhi che fanno innamorare l’uomo vengono ricondotti metaforicamente a un arco che scocca una freccia (d’amore; come nella tradizione mitologica classica).',
          },
        ],
      },
      {
        id: 'cav-c8',
        runs: [
          { text: 'L’ultima strofa', targetStanzaIndex: 3 },
          {
            text: ' descrive la morte del cuore del poeta, colpito al primo tentativo dalla freccia, alla quale la sua anima assiste senza poter fare nulla.',
          },
        ],
      },
    ],
  },

  guinizzelli: {
    id: 'guinizzelli',
    tabLabel: 'Guido Guinizzelli',
    fullTitle: 'Guido Guinizzelli, Al cor gentil rempaira sempre amore',
    authorName: 'Guido Guinizzelli',
    poemTitle: 'Al cor gentil rempaira sempre amore',
    unitLabel: 'Stanza',
    stanzas: [
      {
        id: 'guin-s1',
        label: 'Prima stanza',
        partLabel: 'Fronte (ABAB) · Sirma (cDcEdE)',
        verseRange: 'vv. 1–10',
        lines: [
          {
            number: 1,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'Al cor gentil rempaira sempre amore',
                figureIds: ['guin-3'],
              },
            ],
          },
          {
            number: 2,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'come l’ausello in selva a la verdura;',
                figureIds: ['guin-3'],
              },
            ],
          },
          {
            number: 3,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'né fe’ amor anti che gentil core,',
                figureIds: ['guin-2'],
              },
            ],
          },
          {
            number: 4,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'né gentil core anti ch’amor, natura:',
                figureIds: ['guin-2'],
              },
            ],
          },
          {
            number: 5,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'ch’adesso con’ fu ’l sole,' }],
          },
          {
            number: 6,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'sì tosto lo splendore fu lucente,' }],
          },
          {
            number: 7,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'né fu davanti ’l sole;' }],
          },
          {
            number: 8,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'e prende amore in gentilezza loco' }],
          },
          {
            number: 9,
            rhymeLetter: 'd',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'così propïamente' }],
          },
          {
            number: 10,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'come calore in clarità di foco.',
                figureIds: ['guin-1'],
              },
            ],
          },
        ],
        paraphrase: [
          'L’amore trova sempre dimora in un cuore nobile, come l’uccello trova il suo ambiente naturale tra il verde del bosco. La natura non creò l’amore prima del cuore nobile, né il cuore nobile prima dell’amore. Allo stesso modo, appena fu creato il sole, apparve subito il suo splendore, che prima del sole non esisteva. L’amore trova dunque posto nell’animo nobile con la stessa naturalezza con cui il calore si accompagna alla luce del fuoco.',
        ],
        schemaImage: {
          src: '/assets/schemi/schema-1.jpg',
          alt: 'Schema concettuale vv. 1-10: L’identità naturale tra amore e cuore nobile',
          caption: '1-10 · L’identità naturale tra amore e cuore nobile',
        },
      },
      {
        id: 'guin-s2',
        label: 'Seconda stanza',
        partLabel: 'Fronte (ABAB) · Sirma (cDcEdE)',
        verseRange: 'vv. 11–20',
        lines: [
          {
            number: 11,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'Foco d’amore in gentil cor s’aprende' }],
          },
          {
            number: 12,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'come vertute in petra prezïosa,' }],
          },
          {
            number: 13,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'che da la stella valor no i discende' }],
          },
          {
            number: 14,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'anti che ’l sol la faccia gentil cosa;' }],
          },
          {
            number: 15,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'poi che n’ha tratto fòre' }],
          },
          {
            number: 16,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'per sua forza lo sol ciò che li è vile,' }],
          },
          {
            number: 17,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'stella li dà valore:' }],
          },
          {
            number: 18,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'così lo cor ch’è fatto da natura' }],
          },
          {
            number: 19,
            rhymeLetter: 'd',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'asletto, pur, gentile,' }],
          },
          {
            number: 20,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'donna a guisa di stella lo ’nnamora.',
                figureIds: ['guin-1'],
              },
            ],
          },
        ],
        paraphrase: [
          'La fiamma dell’amore si accende in un cuore nobile, come una proprietà speciale si manifesta in una pietra preziosa. La stella può trasmettere questa proprietà alla pietra soltanto dopo che il sole l’ha purificata. Quando il sole, con la sua forza, ha eliminato dalla pietra ciò che aveva di impuro, la stella le conferisce la sua virtù. Allo stesso modo, la donna agisce come una stella e fa innamorare il cuore che la natura ha reso eletto, puro e nobile.',
        ],
        schemaImage: {
          src: '/assets/schemi/schema-2.jpg',
          alt: 'Schema concettuale vv. 11-20: L’innamoramento è l’espressione della nobiltà d’animo',
          caption:
            '11-20 · L’innamoramento è l’espressione della nobiltà d’animo',
        },
      },
      {
        id: 'guin-s3',
        label: 'Terza stanza',
        partLabel: 'Fronte (ABAB) · Sirma (cDcEdE)',
        verseRange: 'vv. 21–30',
        lines: [
          {
            number: 21,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'Amor per tal ragion sta ’n cor gentile' }],
          },
          {
            number: 22,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'per qual lo foco in cima del doplero:' }],
          },
          {
            number: 23,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'splendeli al su’ diletto, clar, sottile;' }],
          },
          {
            number: 24,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'no li stari’ altra guisa, tant’è fero.' }],
          },
          {
            number: 25,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'Così prava natura' }],
          },
          {
            number: 26,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              { text: 'recontra amor ' },
              { text: 'come fa l’aigua il foco', figureIds: ['guin-1'] },
            ],
          },
          {
            number: 27,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [
              { text: 'caldo, per la freddura.', figureIds: ['guin-1'] },
            ],
          },
          {
            number: 28,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [
              {
                text: 'Amore in gentil cor prende rivera',
                figureIds: ['guin-4'],
              },
            ],
          },
          {
            number: 29,
            rhymeLetter: 'd',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'per suo consimel loco' }],
          },
          {
            number: 30,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'com’ adamàs del ferro in la minera.' }],
          },
        ],
        paraphrase: [
          'L’amore risiede in un cuore nobile per la stessa ragione per cui la fiamma sta in cima al cero. Lì risplende liberamente, luminosa e sottile, e, tanto è indomabile, non potrebbe stare in altro modo. Un animo malvagio si oppone all’amore come l’acqua, con la sua freddezza, si oppone al fuoco caldo. L’amore trova dimora nel cuore nobile perché è il luogo che più gli si addice, come il diamante trova il suo posto nel minerale di ferro.',
        ],
        schemaImage: {
          src: '/assets/schemi/schema-3.jpg',
          alt: 'Schema concettuale vv. 21-30: Il contrasto naturale tra l’amore e una natura volgare',
          caption:
            '21-30 · Il contrasto naturale tra l’amore e una natura volgare',
        },
      },
      {
        id: 'guin-s4',
        label: 'Quarta stanza',
        partLabel: 'Fronte (ABAB) · Sirma (cDcEdE)',
        verseRange: 'vv. 31–40',
        lines: [
          {
            number: 31,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'Fere lo sol lo fango tutto ’l giorno:',
                figureIds: ['guin-5'],
              },
            ],
          },
          {
            number: 32,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'vile reman, né ’l sol perde calore;' }],
          },
          {
            number: 33,
            rhymeLetter: 'A',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [{ text: 'dis’omo alter: «Gentil per sclatta torno»;' }],
          },
          {
            number: 34,
            rhymeLetter: 'B',
            meter: 'endecasillabo',
            part: 'fronte',
            segments: [
              {
                text: 'lui semblo al fango, al sol gentil valore:',
                figureIds: ['guin-3'],
              },
            ],
          },
          {
            number: 35,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'ché non dé dar om fé' }],
          },
          {
            number: 36,
            rhymeLetter: 'D',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'che gentilezza sia fòr di coraggio' }],
          },
          {
            number: 37,
            rhymeLetter: 'c',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'in degnità d’ere’' }],
          },
          {
            number: 38,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'sed a vertute non ha gentil core,' }],
          },
          {
            number: 39,
            rhymeLetter: 'd',
            meter: 'settenario',
            part: 'sirma',
            segments: [{ text: 'com’aigua porta raggio' }],
          },
          {
            number: 40,
            rhymeLetter: 'E',
            meter: 'endecasillabo',
            part: 'sirma',
            segments: [{ text: 'e ’l ciel riten le stelle e lo splendore.' }],
          },
        ],
        paraphrase: [
          'Il sole colpisce il fango per tutto il giorno. Il fango rimane vile e il sole conserva il suo calore. Un uomo superbo dice: «Sono nobile per discendenza». Io paragono quell’uomo al fango e la vera nobiltà al sole. Nessuno deve credere che la nobiltà possa risiedere in un titolo ereditato, fuori dall’animo, se chi lo possiede non ha un cuore reso nobile dalla propria virtù. L’acqua riflette il raggio di luce che riceve, mentre il cielo racchiude in sé le stelle e il loro splendore.',
        ],
        schemaImage: {
          src: '/assets/schemi/schema-4.jpg',
          alt: 'Schema concettuale vv. 31-40: La nobiltà dell’animo è una virtù individuale',
          caption: '31-40 · La nobiltà dell’animo è una virtù individuale',
        },
      },
    ],
    figures: [
      {
        id: 'guin-3',
        poetId: 'guinizzelli',
        stanzaIds: ['guin-s1', 'guin-s4'],
        quoteLines: [
          [
            {
              text: '“Al cor gentil rempaira sempre amore / come l’ausello in selva a la verdura”',
            },
          ],
          [{ text: '“Lui semblo al fango, al sol gentil valore”' }],
        ],
        name: 'Chiasmo',
        explanationParagraphs: [
          [
            {
              text: '. Il chiasmo dispone due coppie di elementi in ordine incrociato, secondo lo schema ABBA.',
            },
          ],
        ],
      },
      {
        id: 'guin-2',
        poetId: 'guinizzelli',
        stanzaIds: ['guin-s1'],
        quoteLines: [[{ text: '“né fe’ amor... / né gentil core...”' }]],
        name: 'Anafora',
        explanationParagraphs: [
          [
            { text: 'È la ripetizione di una o più parole ' },
            {
              text: 'all’inizio di versi, frasi o segmenti successivi',
              bold: true,
            },
            {
              text: '. Nei versi di Guinizzelli «né fe’ amor anti che gentil core, / né gentil core anti ch’amor, natura», l’anafora è data dalla ripetizione di «né» all’inizio dei due versi.',
            },
          ],
          [
            { text: 'Va bene anche chiasmo: l’ordine è incrociato: ' },
            {
              text: 'uomo superbo – fango / sole – vera nobiltà.',
              bold: true,
            },
          ],
        ],
      },
      {
        id: 'guin-1',
        poetId: 'guinizzelli',
        stanzaIds: ['guin-s1', 'guin-s2', 'guin-s3'],
        quoteLines: [
          [{ text: '”Come calore in clarità di foco”' }],
          [{ text: '“...come fa l’aigua il foco”' }],
          [{ text: '“donna a guisa di stella lo innamora”' }],
        ],
        name: 'Similitudine',
        explanationParagraphs: [
          [
            {
              text: 'La similitudine è un paragone esplicito, introdotto qui da «come».L’amore trova posto nel cuore gentile come il calore si accompagna alla luce del fuoco.L’animo malvagio si oppone all’amore come l’acqua fredda si oppone al fuoco caldo.',
            },
          ],
        ],
      },
      {
        id: 'guin-4',
        poetId: 'guinizzelli',
        stanzaIds: ['guin-s3'],
        quoteLines: [[{ text: '“Amore in gentil cor prende rivera”' }]],
        name: 'Personificazione',
        explanationParagraphs: [
          [
            {
              text: 'La personificazione attribuisce a un’entità astratta azioni o caratteristiche umane. Qui l’amore «prende dimora» nel cuore come se fosse un’abitazione.',
            },
          ],
          [
            {
              text: 'Va bene anche metafora: Il cuore gentile è rappresentato come il luogo in cui l’amore trova dimora.',
            },
          ],
        ],
      },
      {
        id: 'guin-5',
        poetId: 'guinizzelli',
        stanzaIds: ['guin-s4'],
        quoteLines: [[{ text: '“Fere lo sol lo fango tutto ‘l giorno”' }]],
        name: 'Annastrofe',
        explanationParagraphs: [
          [
            {
              text: 'Il verbo precede il soggetto. Nell’ordine più comune diremmo «Il sole colpisce il fango tutto il giorno».',
            },
          ],
        ],
      },
    ],
    commentoTitle: 'Commento analitico',
    commentoParagraphs: [
      {
        id: 'guin-c1',
        runs: [
          {
            text: 'Il componimento preso in analisi è una canzone composta da sei stanze di dieci versi ciascuna. I versi sono endecasillabi e settenari e presentano uno schema di rime alternate nei primi quattro versi (ABAB), seguito dallo schema cDcEdE nei sei versi successivi. Le lettere maiuscole indicano gli endecasillabi, le minuscole i settenari. Il titolo della poesia riprende il primo verso.',
          },
        ],
      },
      {
        id: 'guin-c2',
        runs: [
          {
            text: 'Il tema principale della poesia è il binomio tra l’amore e il cuore “gentil”; la gentilezza del cuore è da intendersi come la nobiltà d’animo - un dato legato alle qualità personali e spirituali, non alla nascita o a titoli ereditari. Questo cambiamento del concetto di nobiltà è strettamente legato ai cambiamenti nella realtà socio-politica dell’età dei Comuni (> affermazione della borghesia)',
          },
        ],
      },
      {
        id: 'guin-c3',
        runs: [
          { text: 'Nella ' },
          { text: 'prima stanza', bold: true, targetStanzaIndex: 0 },
          {
            text: ' Guinizzelli utilizza una serie di similitudini per enunciare la tesi della canzone: l’amore ha la sua patria (“rempaira”) nel cuore nobile, nel senso che trova naturalmente dimora in esso come un uccello trova il proprio ambiente nel verde del bosco. Il legame tra amore e gentilezza è così stretto che la natura li ha creati insieme, proprio come il sole e la luce. Infine, una terza similitudine viene usata per dire che l’amore prende posto nel cuore nobile in modo naturale, come il calore nella luce del fuoco.',
          },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-1.jpg',
          alt: 'Schema concettuale vv. 1-10: L’identità naturale tra amore e cuore nobile',
          caption: '1-10 · L’identità naturale tra amore e cuore nobile',
        },
      },
      {
        id: 'guin-c4',
        runs: [
          { text: 'Nella ' },
          { text: 'seconda stanza', bold: true, targetStanzaIndex: 1 },
          {
            text: ' il poeta spiega come nasce l’amore in un animo già predisposto ad accoglierlo. Secondo una credenza medievale, una pietra preziosa riceve la sua virtù da una stella solo dopo che il sole l’ha liberata dalle impurità. Allo stesso modo, il cuore deve essere già «asletto, pur, gentile» perché la donna, «a guisa di stella», possa farlo innamorare. L’amore rende così operante (in atto) una qualità che il cuore possiede già per natura (in potenza)',
          },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-2.jpg',
          alt: 'Schema concettuale vv. 11-20: L’innamoramento è l’espressione della nobiltà d’animo',
          caption:
            '11-20 · L’innamoramento è l’espressione della nobiltà d’animo',
        },
      },
      {
        id: 'guin-c5',
        runs: [
          { text: 'Nella ' },
          { text: 'terza stanza', bold: true, targetStanzaIndex: 2 },
          {
            text: ' Guinizzelli spiega che il cuore gentile è il luogo adatto all’amore, come la cima del cero lo è per la fiamma. A questa immagine di affinità accosta quella dell’acqua fredda che si oppone al fuoco caldo. L’acqua rappresenta l’animo malvagio, che respinge l’amore. Il paragone finale con il diamante nel minerale di ferro riporta il discorso all’idea di partenza. L’amore trova nel cuore gentile il suo «consimel loco», cioè il luogo che gli corrisponde per natura.',
          },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-3.jpg',
          alt: 'Schema concettuale vv. 21-30: Il contrasto naturale tra l’amore e una natura volgare',
          caption:
            '21-30 · Il contrasto naturale tra l’amore e una natura volgare',
        },
      },
      {
        id: 'guin-c6',
        runs: [
          { text: 'Nella ' },
          { text: 'quarta stanza', bold: true, targetStanzaIndex: 3 },
          { text: ' Guinizzelli chiarisce che cosa intende per ' },
          { text: 'gentilezza', bold: true },
          {
            text: '. Il poeta paragona al fango l’uomo superbo che si vanta della propria discendenza e al sole la vera nobiltà. Il fango rimane vile anche se il sole lo illumina tutto il giorno. Allo stesso modo, un titolo ereditario non rende nobile chi lo possiede. La gentilezza è una qualità interiore e si manifesta nelle virtù personali. L’immagine conclusiva riprende la distinzione tra apparenza e qualità autentica. L’acqua riflette una luce che riceve dall’esterno, mentre il cielo racchiude in sé le stelle e il loro splendore.',
          },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-4.jpg',
          alt: 'Schema concettuale vv. 31-40: La nobiltà dell’animo è una virtù individuale',
          caption: '31-40 · La nobiltà dell’animo è una virtù individuale',
        },
      },
      {
        id: 'guin-c7',
        runs: [
          { text: 'Nella ' },
          { text: 'quinta stanza', bold: true },
          {
            text: ' il poeta passa dalle immagini della natura a un paragone con il mondo celeste. Come Dio risplende nell’intelligenza angelica, che gli obbedisce facendo ruotare il cielo, così la bellezza della donna risplende agli occhi dell’innamorato e gli ispira il desiderio di obbedirle sempre. Il poeta descrive quindi il legame amoroso attraverso un’immagine religiosa.',
          },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-5.jpg',
          alt: 'Schema concettuale vv. 41-50: Il rapporto uomo-donna come rapporto angelo-Dio',
          caption: '41-50 · Il rapporto uomo-donna come rapporto angelo-Dio',
        },
      },
      {
        id: 'guin-c8',
        runs: [
          { text: 'Nella ' },
          { text: 'sesta stanza', bold: true },
          {
            text: ' Guinizzelli immagina che Dio gli chieda conto di aver usato immagini sacre per celebrare un amore terreno. Il poeta si difende dicendo che la donna aveva «d’angel sembianza». Il suo aspetto gli era sembrato così simile a quello di una creatura del cielo da fargli ritenere che amarla fosse lecito. La canzone si chiude così con l’immagine della ',
          },
          { text: 'donna-angelo', bold: true },
          { text: ', destinata a diventare uno dei temi dello Stilnovo.' },
        ],
        schemaImage: {
          src: '/assets/schemi/schema-6.jpg',
          alt: 'Schema concettuale vv. 51-60: Le facoltà miracolose della donna-angelo',
          caption: '51-60 · Le facoltà miracolose della donna-angelo',
        },
      },
    ],
  },
};

// ============================================================================
// SCHEDA 6 · CONFRONTO TRA I TRE AUTORI (Pagina 12 del PDF)
// ============================================================================

export const CONFRONTO_HEADING =
  'CONFRONTO TRA IACOPO DA LENTINI, GUIDO GUINIZZELLI E GUIDO CAVALCANTI';

export const CONFRONTO_INTRO_LEAD =
  'I componimenti poetici studiati riguardano tutti il tema dell’amore, ma i poeti si soffermano su aspetti diversi:';

export const CONFRONTO_INTRO_BULLETS: RichRun[][] = [
  [
    { text: '- Iacopo da Lentini spiega ' },
    { text: 'come nasce l’amore', bold: true },
    {
      text: ', inteso come un sentimento generato dagli occhi e nutrito dal cuore',
    },
  ],
  [
    { text: '- Guinizzelli spiega ' },
    { text: 'in quale animo possa nascere l’amore', bold: true },
    { text: ', inteso come un sentimento riservato solo ai cuori nobili' },
  ],
  [
    { text: '- Cavalcanti descrive ' },
    { text: 'che cosa accade all’innamorato', bold: true },
    {
      text: ' quando viene colpito da questo sentimento; nella sua visione, l’amore provoca sofferenza (= Stilnovismo tragico)',
    },
  ],
];

export const CONFRONTO_SECTIONS: ConfrontoSection[] = [
  {
    id: 'chi-puo-provare-amore',
    title: 'CHI PUÒ PROVARE AMORE E PERCHÈ',
    paragraphs: [
      [
        {
          text: 'Secondo Iacopo da Lentini, chiunque può provare l’amore vero, purché il sentimento passi dalla visione diretta della donna amata.',
        },
      ],
      [
        {
          text: 'Guinizzelli, invece, sostiene che solo chi ha un cuore nobile può provare amore, esplorando il binomio tra “amore” e “cuore gentile”; la gentilezza sarebbe la nobiltà d’animo, una qualità interiore (slegata dal sangue) che si riconosce dalle virtù della persona.',
        },
      ],
    ],
  },
  {
    id: 'effetti-amore',
    title: 'GLI EFFETTI DELL’AMORE NELL’INNAMORATO',
    paragraphs: [
      [
        {
          text: 'Per Cavalcanti l’amore genera dolore e sofferenza. Già nel primo verso «Voi che per li occhi mi passaste ’l core» il poeta si rivolge alla donna e le dice che, attraverso gli occhi, gli ha trafitto il cuore. Nelle terzine la forza d’amore parte dagli «occhi gentil’» della donna e lo colpisce come un dardo. La vista dà quindi origine alla passione, come in Iacopo e in Andrea Cappellano. Cavalcanti si concentra però su ciò che accade subito dopo: «deboletti spiriti» fuggono, dell’innamorato rimangono soltanto l’aspetto esteriore e un filo di voce, e alla fine l’anima vede il cuore ormai morto. L’amore è un sentimento che distrugge chi lo prova.',
        },
      ],
      [
        {
          text: 'Per Guinizzelli, invece, l’amore ingentilisce: fa emergere e rende attiva la nobiltà d’animo di chi lo prova. Questa nobiltà è già presente nell’innamorato, perché, come afferma il primo verso della canzone, «Al cor gentil rempaira sempre amore». Nella seconda stanza Guinizzelli chiarisce questo legame con l’immagine della pietra preziosa, che riceve la sua virtù dalla stella solo dopo che il sole l’ha purificata. Allo stesso modo, l’amore può accendersi in un cuore già predisposto ad accoglierlo e far sì che la sua nobiltà si manifesti.',
        },
      ],
    ],
  },
  {
    id: 'ruolo-donna',
    title: 'IL RUOLO DELLA DONNA',
    paragraphs: [
      [
        {
          text: 'Nel sonetto di Iacopo la figura della donna è assente perché tutta l’attenzione è sul processo interiore dell’innamoramento, che prende avvio dall’immagine interiore della persona amata. Prevale quindi una visione fisica dell’amore, che nasce dagli organi di senso (come minimo: la vista, gli occhi, lo sguardo); la donna è oggetto di desiderio, anche fisico.',
        },
      ],
      [
        {
          text: 'Nella poesia di Guinizzelli, in linea con le idee del Dolce Stilnovo, la donna è vista alla pari di un ‘angelo’: ha la funzione di indirizzare l\'animo dell\'uomo verso la sua nobilitazione e sublimazione – quella dell\'Amore assoluto identificabile pressoché con l\'immagine della purezza di Dio. La donna angelicata, che nello stilnovo è finalmente identificata da un più o meno parlante nome proprio (Beatrice, Laura), è oggetto di un amore tutto platonico ed inattivo perché è lo strumento di mediazione tra la terra e il cielo.',
        },
      ],
      [
        {
          text: 'In Cavalcanti, infine, la donna conserva la gentilezza tipica dello Stilnovo (i suoi occhi sono “gentili”), ma il suo sguardo mette in moto una forza che l’innamorato non riesce a controllare; è alla pari di una cacciatrice (metaforicamente, i suoi occhi sono una freccia).',
        },
      ],
    ],
  },
];
