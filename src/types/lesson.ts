export type SectionId =
  | 'tradizione'
  | 'riconoscimento'
  | 'iacopo'
  | 'cavalcanti'
  | 'guinizzelli'
  | 'confronto'
  | 'figure'
  | 'metrica';

export type FigureSummaryCategory = 'suono' | 'posizione' | 'significato';

export interface FigureSummaryEntry {
  id: string;
  category: FigureSummaryCategory;
  subcategory?: string;
  name: string;
  definition: RichRun[];
  examples: RichRun[][];
}

export type MetricSummaryCategory =
  | 'disposizione'
  | 'rime_imperfette'
  | 'versi'
  | 'forme';

export interface MetricSummaryEntry {
  id: string;
  category: MetricSummaryCategory;
  name: string;
  schemaCode?: string;
  description: string;
  example?: string;
}

export type PoetId = 'iacopo' | 'cavalcanti' | 'guinizzelli';

export type PoetSubtab = 'testo' | 'commento';

export type FigureState = 'hidden' | 'named' | 'open';

export interface RichRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  superscript?: string;
  targetStanzaIndex?: number;
  targetVerseNumber?: number;
}

export interface VerseSegment {
  text: string;
  figureIds?: string[];
  footnoteNumber?: string;
}

export type FontScale = 'normal' | 'large' | 'xlarge';

export type VerseMeter = 'endecasillabo' | 'settenario';

export type StanzaPart = 'fronte' | 'sirma';

export interface VerseLine {
  number: number;
  segments: VerseSegment[];
  rhymeLetter: string;
  meter: VerseMeter;
  part: StanzaPart;
}

export interface StanzaData {
  id: string;
  label: string;
  partLabel: string;
  verseRange: string;
  lines: VerseLine[];
  paraphrase: string[];
  schemaImage?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface RhetoricalFigureEntry {
  id: string;
  poetId: PoetId;
  stanzaIds: string[];
  quoteLines: RichRun[][];
  name: string;
  explanationParagraphs: RichRun[][];
}

export interface NoteItem {
  runs: RichRun[];
}

export interface CommentParagraph {
  id: string;
  runs: RichRun[];
  schemaImage?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface PoetData {
  id: PoetId;
  tabLabel: string;
  headerKicker?: string;
  fullTitle: string;
  authorName: string;
  poemTitle: string;
  unitLabel: 'Strofa' | 'Stanza';
  stanzas: StanzaData[];
  notesTitle?: string;
  notes?: NoteItem[];
  footnotes?: NoteItem[];
  figures: RhetoricalFigureEntry[];
  commentoTitle: string;
  commentoParagraphs: CommentParagraph[];
}

export interface TradizioneRow {
  autoriEOpera: RichRun[][];
  tradizione: RichRun[][];
  dove: RichRun[][];
  quando: RichRun[][];
}

export interface RiconoscimentoBlock {
  id: string;
  title: string;
  etymology: RichRun[];
  paragraphs: RichRun[][];
  notaBeneTitle?: string;
  notaBeneItems?: RichRun[][];
}

export interface ConfrontoSection {
  id: string;
  title: string;
  paragraphs: RichRun[][];
}
