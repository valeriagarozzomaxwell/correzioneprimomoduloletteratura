import React, { useEffect, useState } from 'react';
import {
  AlignLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  ScrollText,
  ZoomIn,
} from 'lucide-react';
import {
  FigureState,
  FontScale,
  PoetData,
  PoetSubtab,
  RhetoricalFigureEntry,
  StanzaData,
} from '../types/lesson';
import { RichText } from './RichText';

interface PoetAnalysisViewProps {
  poet: PoetData;
  subtab: PoetSubtab;
  onChangeSubtab: (subtab: PoetSubtab) => void;
  stanzaIndex: number;
  onChangeStanzaIndex: (idx: number) => void;
  fullTextView: boolean;
  onToggleFullTextView: () => void;
  highlightedVerse: number | null;
  onJumpToReference: (stanzaIndex: number, verseNumber?: number) => void;
  figureStates: Record<string, FigureState>;
  onRevealPassage: (figureIds: string[]) => void;
  onOpenFigure: (figureId: string) => void;
  onZoomSchema: (image: { src: string; alt: string; caption: string }) => void;
  showMetrics: boolean;
  onToggleMetrics: () => void;
  hideAnswers: boolean;
  revealedAnswerIds: Record<string, boolean>;
  onRevealAnswer: (id: string) => void;
  fontScale: FontScale;
}

const VERSE_SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-2xl sm:text-[26px] leading-[1.6]',
  large: 'text-[26px] sm:text-[30px] leading-[1.6]',
  xlarge: 'text-[30px] sm:text-[34px] leading-[1.55]',
};

const PROSE_SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-xl sm:text-[22px] leading-[1.75]',
  large: 'text-[22px] sm:text-[25px] leading-[1.75]',
  xlarge: 'text-[25px] sm:text-[28px] leading-[1.7]',
};

const BODY_SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-lg sm:text-xl leading-[1.75]',
  large: 'text-xl sm:text-2xl leading-[1.75]',
  xlarge: 'text-2xl sm:text-[26px] leading-[1.7]',
};

const RHYME_BADGE_STYLE: Record<string, string> = {
  A: 'bg-blue-100 text-blue-900 border-blue-300',
  B: 'bg-amber-100 text-amber-900 border-amber-300',
  C: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  c: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  D: 'bg-violet-100 text-violet-900 border-violet-300',
  d: 'bg-violet-100 text-violet-900 border-violet-300',
  E: 'bg-rose-100 text-rose-900 border-rose-300',
};

export const PoetAnalysisView: React.FC<PoetAnalysisViewProps> = ({
  poet,
  subtab,
  onChangeSubtab,
  stanzaIndex,
  onChangeStanzaIndex,
  fullTextView,
  onToggleFullTextView,
  highlightedVerse,
  onJumpToReference,
  figureStates,
  onRevealPassage,
  onOpenFigure,
  onZoomSchema,
  showMetrics,
  onToggleMetrics,
  hideAnswers,
  revealedAnswerIds,
  onRevealAnswer,
  fontScale,
}) => {
  const [focusedFigureId, setFocusedFigureId] = useState<string | null>(null);
  const [activeFootnote, setActiveFootnote] = useState<string | null>(null);

  useEffect(() => {
    if (subtab !== 'testo' || highlightedVerse === null) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`verse-line-${highlightedVerse}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [subtab, stanzaIndex, fullTextView, highlightedVerse]);

  const activeStanza = poet.stanzas[stanzaIndex] ?? poet.stanzas[0];
  const stanzasToRender = fullTextView ? poet.stanzas : [activeStanza];

  const activeStanzaFigures = poet.figures.filter((f) =>
    f.stanzaIds.includes(activeStanza.id)
  );
  const activeVisibleFigures = activeStanzaFigures.filter((f) => {
    const state = figureStates[f.id] ?? 'hidden';
    return state === 'named' || state === 'open';
  });

  const totalVisibleFigures = poet.figures.filter((f) => {
    const state = figureStates[f.id] ?? 'hidden';
    return state === 'named' || state === 'open';
  });
  const totalOpenedFigures = totalVisibleFigures.filter(
    (f) => figureStates[f.id] === 'open'
  ).length;

  const revealedCountInStanza = activeVisibleFigures.length;
  const openedCountInStanza = activeVisibleFigures.filter(
    (f) => figureStates[f.id] === 'open'
  ).length;

  const getSegmentAppearance = (figureIds?: string[]) => {
    if (!figureIds || figureIds.length === 0) return '';

    const states = figureIds.map((id) => figureStates[id] ?? 'hidden');
    const allOpen = states.every((s) => s === 'open');
    const anyNamedOrOpen = states.some((s) => s === 'named' || s === 'open');
    const isFocused =
      focusedFigureId !== null && figureIds.includes(focusedFigureId);

    const focusRing = isFocused
      ? 'ring-2 ring-blue-700 ring-offset-2 rounded-sm'
      : '';

    if (allOpen) {
      return `bg-emerald-100/90 border-b-2 border-emerald-600 text-slate-950 hover:bg-emerald-200/80 ${focusRing}`;
    }
    if (anyNamedOrOpen) {
      return `bg-blue-100/90 border-b-2 border-blue-600 text-slate-950 hover:bg-blue-200/80 ${focusRing}`;
    }
    return `bg-amber-100/95 border-b-2 border-amber-500 text-slate-950 hover:bg-amber-200/90 ${focusRing}`;
  };

  const handlePassageClick = (figureIds: string[]) => {
    onRevealPassage(figureIds);
    if (figureIds.length > 0) {
      setFocusedFigureId(figureIds[0]);
    }
  };

  const handleFigureCardAction = (fig: RhetoricalFigureEntry) => {
    const state = figureStates[fig.id] ?? 'hidden';
    setFocusedFigureId(fig.id);
    if (state === 'named') {
      onOpenFigure(fig.id);
    }
  };

  const renderNotesBlock = () => {
    if (!poet.notes && !poet.footnotes) return null;
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {poet.notesTitle && (
          <h3 className="text-lg font-bold text-slate-950 mb-3">
            {poet.notesTitle}
          </h3>
        )}
        {poet.notes && (
          <div className="space-y-1.5 text-base sm:text-lg leading-relaxed text-slate-800">
            {poet.notes.map((note, nIdx) => (
              <p key={nIdx}>
                <RichText runs={note.runs} />
              </p>
            ))}
          </div>
        )}
        {poet.footnotes && (
          <div className="mt-4 border-t border-slate-100 pt-3 space-y-1 text-base text-slate-700">
            {poet.footnotes.map((fn, fIdx) => (
              <p key={fIdx}>
                <RichText runs={fn.runs} />
              </p>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderStanzaPair = (
    stanzaItem: StanzaData,
    stanzaOrderIdx: number,
    includeNotesInLeftColumn: boolean
  ) => {
    const stanzaFigures = poet.figures.filter((f) =>
      f.stanzaIds.includes(stanzaItem.id)
    );
    const visibleFigures = stanzaFigures.filter((f) => {
      const state = figureStates[f.id] ?? 'hidden';
      return state === 'named' || state === 'open';
    });
    const stanzaRevealedCount = visibleFigures.length;

    const paraphraseId = `para-${stanzaItem.id}`;
    const isParaphraseHidden = hideAnswers && !revealedAnswerIds[paraphraseId];
    const schemaId = `schema-${stanzaItem.id}`;
    const isSchemaHidden = hideAnswers && !revealedAnswerIds[schemaId];

    const stanzaHasActiveFootnote =
      activeFootnote !== null &&
      stanzaItem.lines.some((l) =>
        l.segments.some((s) => s.footnoteNumber === activeFootnote)
      );

    return (
      <div
        key={stanzaItem.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* LEFT COLUMN: Verses + Interactive Figure Retoriche (+ Notes in single view) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-100 pb-3 mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {fullTextView && (
                    <span className="tabular-nums mr-1.5 text-blue-800">
                      {stanzaOrderIdx + 1}.
                    </span>
                  )}
                  {stanzaItem.label}{' '}
                  <span className="font-normal text-slate-500 tabular-nums">
                    · {stanzaItem.verseRange}
                  </span>
                </h2>
                {showMetrics && (
                  <p className="mt-1 text-sm font-semibold text-blue-800">
                    {stanzaItem.partLabel}
                  </p>
                )}
              </div>
              <span className="text-sm text-slate-500">
                Tocca i passaggi evidenziati
              </span>
            </div>

            <div
              className={`space-y-3 font-serif text-slate-950 ${VERSE_SCALE_CLASS[fontScale]}`}
            >
              {stanzaItem.lines.map((line, lIdx) => {
                const prevLine = lIdx > 0 ? stanzaItem.lines[lIdx - 1] : null;
                const showPartBanner =
                  showMetrics && (!prevLine || prevLine.part !== line.part);
                const isHighlightedVerse = highlightedVerse === line.number;

                const badgeStyle =
                  RHYME_BADGE_STYLE[line.rhymeLetter] ??
                  'bg-slate-100 text-slate-800 border-slate-300';

                return (
                  <React.Fragment key={line.number}>
                    {showPartBanner && (
                      <div
                        className={`${
                          lIdx > 0 ? 'pt-3 mt-3 border-t border-slate-200' : ''
                        } font-sans text-xs font-bold text-slate-500`}
                      >
                        {line.part === 'fronte' ? 'Fronte' : 'Sirma'}
                      </div>
                    )}

                    <div
                      id={`verse-line-${line.number}`}
                      className={`flex items-baseline gap-3 sm:gap-4 transition-colors ${
                        isHighlightedVerse
                          ? 'rounded-lg bg-blue-50/90 ring-2 ring-blue-500/80 px-2.5 py-1 -mx-2.5'
                          : ''
                      }`}
                    >
                      <span
                        className={`w-7 shrink-0 text-right font-sans text-sm tabular-nums select-none ${
                          isHighlightedVerse
                            ? 'font-bold text-blue-800'
                            : 'font-medium text-slate-400'
                        }`}
                      >
                        {line.number}
                      </span>

                      <p className="flex-1 min-w-0">
                        {line.segments.map((seg, sIdx) => {
                          const hasFigures =
                            seg.figureIds && seg.figureIds.length > 0;
                          const appearance = getSegmentAppearance(
                            seg.figureIds
                          );

                          const footnoteBtn = seg.footnoteNumber ? (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveFootnote((prev) =>
                                  prev === seg.footnoteNumber
                                    ? null
                                    : seg.footnoteNumber ?? null
                                );
                              }}
                              className="ml-0.5 inline-flex items-center justify-center rounded px-1 font-sans text-sm font-bold text-blue-800 hover:bg-blue-100 align-super cursor-pointer"
                              aria-label={`Nota ${seg.footnoteNumber}`}
                            >
                              {seg.footnoteNumber}
                            </button>
                          ) : null;

                          if (!hasFigures) {
                            return (
                              <React.Fragment key={sIdx}>
                                {seg.text}
                                {footnoteBtn}
                              </React.Fragment>
                            );
                          }

                          return (
                            <React.Fragment key={sIdx}>
                              <button
                                type="button"
                                onClick={() =>
                                  handlePassageClick(seg.figureIds!)
                                }
                                className={`inline text-left font-serif transition-colors cursor-pointer px-1 -mx-0.5 rounded-sm ${appearance}`}
                              >
                                {seg.text}
                              </button>
                              {footnoteBtn}
                            </React.Fragment>
                          );
                        })}
                      </p>

                      {showMetrics && (
                        <span
                          className={`shrink-0 inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-sans text-xs font-bold whitespace-nowrap ${badgeStyle}`}
                        >
                          <span>{line.rhymeLetter}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold">
                            {line.meter === 'endecasillabo'
                              ? 'Endec.'
                              : 'Sett.'}
                          </span>
                        </span>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {stanzaHasActiveFootnote && poet.footnotes && (
              <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-base text-slate-900">
                {poet.footnotes
                  .filter((fn) =>
                    fn.runs[0]?.text.startsWith(
                      activeFootnote === '1' ? '¹' : '²'
                    )
                  )
                  .map((fn, i) => (
                    <p key={i}>
                      <RichText runs={fn.runs} />
                    </p>
                  ))}
              </div>
            )}
          </div>

          {/* Interactive Figure Retoriche Box under verses */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-950">
                Figure retoriche
              </h3>
              <span className="text-sm text-slate-500 tabular-nums">
                {stanzaRevealedCount} / {stanzaFigures.length} individuate
              </span>
            </div>

            {visibleFigures.length === 0 ? (
              <p className="mt-4 text-base sm:text-lg text-slate-600">
                {stanzaFigures.length > 0
                  ? 'Tocca un passaggio evidenziato nei versi per mostrare il nome della figura retorica corrispondente.'
                  : 'Nessuna voce nella tabella delle figure retoriche per questa strofa.'}
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {visibleFigures.map((fig) => {
                  const state = figureStates[fig.id] ?? 'hidden';
                  const isOpen = state === 'open';
                  const isFocused = focusedFigureId === fig.id;

                  return (
                    <div
                      key={fig.id}
                      onMouseEnter={() => setFocusedFigureId(fig.id)}
                      onMouseLeave={() =>
                        setFocusedFigureId((prev) =>
                          prev === fig.id ? null : prev
                        )
                      }
                      className={`rounded-lg border transition-colors ${
                        isOpen
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : isFocused
                          ? 'border-blue-500 bg-blue-50/60'
                          : 'border-blue-200 bg-blue-50/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleFigureCardAction(fig)}
                        className="flex w-full min-h-[52px] items-center justify-between gap-4 px-5 py-3.5 text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-xl font-bold text-slate-950">
                          {fig.name}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap ${
                            isOpen ? 'text-emerald-800' : 'text-blue-800'
                          }`}
                        >
                          {isOpen ? (
                            <>
                              <CheckCircle2
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                              <span>Voce aperta</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              <span>Tocca per aprire la voce</span>
                            </>
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-emerald-200/80 bg-white/90 px-5 py-4 space-y-3 rounded-b-lg">
                          <div className="font-serif text-lg sm:text-xl leading-relaxed text-slate-900 space-y-1">
                            {fig.quoteLines.map((qLine, qIdx) => (
                              <p key={qIdx}>
                                <RichText runs={qLine} />
                              </p>
                            ))}
                          </div>

                          <div className="space-y-2 text-base sm:text-lg leading-relaxed text-slate-800 border-t border-slate-100 pt-3">
                            {fig.explanationParagraphs.map((p, pIdx) => (
                              <p key={pIdx}>
                                <RichText runs={p} />
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {includeNotesInLeftColumn && renderNotesBlock()}
        </div>

        {/* RIGHT COLUMN: Parafrasi (+ Schema originale 1..4 per Guinizzelli) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="border-b border-slate-100 pb-3 mb-5 text-lg font-bold text-slate-900">
              Parafrasi
              {fullTextView && (
                <span className="ml-2 font-normal text-slate-500">
                  · {stanzaItem.label}
                </span>
              )}
            </h2>

            {isParaphraseHidden ? (
              <button
                type="button"
                onClick={() => onRevealAnswer(paraphraseId)}
                className="flex w-full min-h-[140px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-6 py-8 text-lg font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
              >
                <Eye className="h-6 w-6" aria-hidden="true" />
                <span>Tocca per scoprire la parafrasi</span>
              </button>
            ) : (
              <div
                className={`space-y-4 text-slate-900 ${PROSE_SCALE_CLASS[fontScale]}`}
              >
                {stanzaItem.paraphrase.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            )}
          </div>

          {stanzaItem.schemaImage && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {stanzaItem.schemaImage.caption}
                </h3>
                {!isSchemaHidden && (
                  <button
                    type="button"
                    onClick={() => onZoomSchema(stanzaItem.schemaImage!)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                  >
                    <ZoomIn
                      className="h-4 w-4 text-blue-700"
                      aria-hidden="true"
                    />
                    <span>Ingrandisci schema</span>
                  </button>
                )}
              </div>

              {isSchemaHidden ? (
                <button
                  type="button"
                  onClick={() => onRevealAnswer(schemaId)}
                  className="flex w-full min-h-[110px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-4 py-6 text-base font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                >
                  <Eye className="h-5 w-5" aria-hidden="true" />
                  <span>Tocca per scoprire lo schema</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onZoomSchema(stanzaItem.schemaImage!)}
                  className="block w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-2 hover:border-blue-500 transition-colors cursor-zoom-in"
                  aria-label={`Ingrandisci ${stanzaItem.schemaImage.caption}`}
                >
                  <img
                    src={stanzaItem.schemaImage.src}
                    alt={stanzaItem.schemaImage.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-6 sm:py-8">
      {/* Poet header & subtab switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          {poet.headerKicker && (
            <p className="text-sm font-semibold text-slate-500 mb-1">
              {poet.headerKicker}
            </p>
          )}
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
            {poet.authorName},{' '}
            <em className="italic font-semibold">{poet.poemTitle}</em>
          </h1>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0 self-start lg:self-auto"
          role="tablist"
          aria-label="Modalità di visualizzazione"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subtab === 'testo'}
            onClick={() => onChangeSubtab('testo')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subtab === 'testo'
                ? 'bg-white text-blue-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Testo e parafrasi</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subtab === 'commento'}
            onClick={() => onChangeSubtab('commento')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subtab === 'commento'
                ? 'bg-white text-blue-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Commento analitico</span>
          </button>
        </div>
      </div>

      {subtab === 'testo' ? (
        <div className="mt-6">
          {/* Stanza selector bar + Testo intero + Metrica e rime */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {poet.stanzas.map((s, idx) => {
                const isSelected = !fullTextView && idx === stanzaIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setFocusedFigureId(null);
                      onChangeStanzaIndex(idx);
                    }}
                    className={`min-h-[44px] rounded-lg border px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                    aria-current={isSelected ? 'step' : undefined}
                  >
                    <span className="tabular-nums mr-1.5">{idx + 1}.</span>
                    {s.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setFocusedFigureId(null);
                  onToggleFullTextView();
                }}
                aria-pressed={fullTextView}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  fullTextView
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ScrollText className="h-4 w-4" aria-hidden="true" />
                <span>Testo intero</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onToggleMetrics}
                aria-pressed={showMetrics}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  showMetrics
                    ? 'border-blue-700 bg-blue-50 text-blue-900'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                <AlignLeft className="h-4 w-4" aria-hidden="true" />
                <span>Metrica e rime</span>
              </button>

              <div className="text-sm font-medium text-slate-600 tabular-nums">
                {fullTextView ? (
                  <>
                    Testo intero · {poet.stanzas.length}{' '}
                    {poet.unitLabel === 'Stanza' ? 'stanze' : 'strofe'} ·
                    Figure: {totalVisibleFigures.length}/{poet.figures.length}
                    {totalOpenedFigures > 0 &&
                      ` (${totalOpenedFigures} aperte)`}
                  </>
                ) : (
                  <>
                    {activeStanza.label} · {activeStanza.verseRange} · Figure:{' '}
                    {revealedCountInStanza}/{activeStanzaFigures.length}
                    {openedCountInStanza > 0 &&
                      ` (${openedCountInStanza} aperte)`}
                  </>
                )}
              </div>
            </div>
          </div>

          <div className={fullTextView ? 'space-y-8' : ''}>
            {stanzasToRender.map((stanzaItem, idx) =>
              renderStanzaPair(
                stanzaItem,
                fullTextView ? idx : stanzaIndex,
                !fullTextView
              )
            )}
          </div>

          {fullTextView && (poet.notes || poet.footnotes) && (
            <div className="mt-8">{renderNotesBlock()}</div>
          )}
        </div>
      ) : (
        /* COMMENTO ANALITICO SUBTAB */
        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-200 pb-4 mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                {poet.commentoTitle}
              </h2>
              <p className="text-sm font-medium text-blue-800">
                Tocca i riferimenti sottolineati per aprire strofa o verso nel testo
              </p>
            </div>

            <div className="space-y-6">
              {poet.commentoParagraphs.map((para) => {
                if (para.schemaImage) {
                  return (
                    <div
                      key={para.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start rounded-xl border border-slate-200 bg-slate-50/50 p-5 sm:p-6"
                    >
                      <p
                        className={`lg:col-span-6 text-slate-900 ${BODY_SCALE_CLASS[fontScale]}`}
                      >
                        <RichText
                          runs={para.runs}
                          onClickRef={onJumpToReference}
                        />
                      </p>

                      <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-sm font-bold text-slate-800">
                            {para.schemaImage.caption}
                          </span>
                          <button
                            type="button"
                            onClick={() => onZoomSchema(para.schemaImage!)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                          >
                            <ZoomIn
                              className="h-4 w-4 text-blue-700"
                              aria-hidden="true"
                            />
                            <span>Ingrandisci</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onZoomSchema(para.schemaImage!)}
                          className="block w-full overflow-hidden rounded border border-slate-100 bg-white hover:border-blue-500 transition-colors cursor-zoom-in"
                          aria-label={`Ingrandisci ${para.schemaImage.caption}`}
                        >
                          <img
                            src={para.schemaImage.src}
                            alt={para.schemaImage.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-contain"
                          />
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <p
                    key={para.id}
                    className={`max-w-4xl text-slate-900 ${BODY_SCALE_CLASS[fontScale]}`}
                  >
                    <RichText
                      runs={para.runs}
                      onClickRef={onJumpToReference}
                    />
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
