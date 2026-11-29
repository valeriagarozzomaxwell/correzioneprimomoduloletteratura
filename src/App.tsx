import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnnotationCanvas } from './components/AnnotationCanvas';
import { BottomNavBar } from './components/BottomNavBar';
import { ConfrontoView } from './components/ConfrontoView';
import { IndexModal } from './components/IndexModal';
import { PoetAnalysisView } from './components/PoetAnalysisView';
import { RiconoscimentoView } from './components/RiconoscimentoView';
import { RiepilogoFigureView } from './components/RiepilogoFigureView';
import { RiepilogoMetricaView } from './components/RiepilogoMetricaView';
import { SchemaLightbox } from './components/SchemaLightbox';
import { TopBar } from './components/TopBar';
import { TradizioneView } from './components/TradizioneView';
import { POETS_DATA, SECTION_ORDER } from './data/pdfContent';
import {
  FigureState,
  FontScale,
  PoetId,
  PoetSubtab,
  SectionId,
} from './types/lesson';

const STORAGE_KEY = 'correzione-poesia-origini-v2';

const POET_IDS: PoetId[] = ['iacopo', 'cavalcanti', 'guinizzelli'];

function isPoetSection(id: SectionId): id is PoetId {
  return POET_IDS.includes(id as PoetId);
}

interface PersistedState {
  activeSection: SectionId;
  poetSubtabs: Record<PoetId, PoetSubtab>;
  poetStanzaIndices: Record<PoetId, number>;
  fullTextView: boolean;
  figureStates: Record<string, FigureState>;
  hideAnswers: boolean;
  revealedAnswerIds: Record<string, boolean>;
  showMetrics: boolean;
  fontScale: FontScale;
}

const DEFAULT_STATE: PersistedState = {
  activeSection: 'tradizione',
  poetSubtabs: {
    iacopo: 'testo',
    cavalcanti: 'testo',
    guinizzelli: 'testo',
  },
  poetStanzaIndices: {
    iacopo: 0,
    cavalcanti: 0,
    guinizzelli: 0,
  },
  fullTextView: false,
  figureStates: {},
  hideAnswers: true,
  revealedAnswerIds: {},
  showMetrics: false,
  fontScale: 'normal',
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      activeSection: parsed.activeSection ?? DEFAULT_STATE.activeSection,
      poetSubtabs: {
        ...DEFAULT_STATE.poetSubtabs,
        ...(parsed.poetSubtabs ?? {}),
      },
      poetStanzaIndices: {
        ...DEFAULT_STATE.poetStanzaIndices,
        ...(parsed.poetStanzaIndices ?? {}),
      },
      fullTextView: Boolean(parsed.fullTextView),
      figureStates: parsed.figureStates ?? DEFAULT_STATE.figureStates,
      hideAnswers: parsed.hideAnswers ?? DEFAULT_STATE.hideAnswers,
      revealedAnswerIds: parsed.revealedAnswerIds ?? {},
      showMetrics: Boolean(parsed.showMetrics),
      fontScale: parsed.fontScale ?? 'normal',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [initial] = useState<PersistedState>(loadInitialState);

  const [activeSection, setActiveSection] = useState<SectionId>(
    initial.activeSection
  );
  const [poetSubtabs, setPoetSubtabs] = useState<Record<PoetId, PoetSubtab>>(
    initial.poetSubtabs
  );
  const [poetStanzaIndices, setPoetStanzaIndices] = useState<
    Record<PoetId, number>
  >(initial.poetStanzaIndices);
  const [fullTextView, setFullTextView] = useState<boolean>(
    initial.fullTextView
  );
  const [highlightedVerse, setHighlightedVerse] = useState<number | null>(null);

  // Session-persistent rhetorical figure states: 'hidden' -> 'named' -> 'open'
  const [figureStates, setFigureStates] = useState<
    Record<string, FigureState>
  >(initial.figureStates);

  // Progressive reveal & LIM tools
  const [hideAnswers, setHideAnswers] = useState<boolean>(initial.hideAnswers);
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<
    Record<string, boolean>
  >(initial.revealedAnswerIds);
  const [showMetrics, setShowMetrics] = useState<boolean>(initial.showMetrics);
  const [fontScale, setFontScale] = useState<FontScale>(initial.fontScale);

  const [isPenActive, setIsPenActive] = useState(false);
  const [hasPenStrokes, setHasPenStrokes] = useState(false);

  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [zoomedSchema, setZoomedSchema] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-clear transient verse highlight after 5s
  useEffect(() => {
    if (highlightedVerse === null) return;
    const timer = window.setTimeout(() => {
      setHighlightedVerse(null);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [highlightedVerse]);

  // Auto-save state to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        activeSection,
        poetSubtabs,
        poetStanzaIndices,
        fullTextView,
        figureStates,
        hideAnswers,
        revealedAnswerIds,
        showMetrics,
        fontScale,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [
    activeSection,
    poetSubtabs,
    poetStanzaIndices,
    fullTextView,
    figureStates,
    hideAnswers,
    revealedAnswerIds,
    showMetrics,
    fontScale,
  ]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectSection = useCallback(
    (section: SectionId) => {
      setActiveSection(section);
      setHighlightedVerse(null);
      scrollToTop();
    },
    [scrollToTop]
  );

  const handleNavigatePoetDetail = useCallback(
    (poetId: PoetId, subtab: PoetSubtab, stanzaIndex?: number) => {
      setActiveSection(poetId);
      setPoetSubtabs((prev) => ({ ...prev, [poetId]: subtab }));
      setHighlightedVerse(null);
      if (typeof stanzaIndex === 'number') {
        setFullTextView(false);
        setPoetStanzaIndices((prev) => ({ ...prev, [poetId]: stanzaIndex }));
      }
      scrollToTop();
    },
    [scrollToTop]
  );

  const handleJumpToReference = useCallback(
    (poetId: PoetId, targetStanzaIndex: number, targetVerseNumber?: number) => {
      setFullTextView(false);
      setPoetSubtabs((prev) => ({ ...prev, [poetId]: 'testo' }));
      setPoetStanzaIndices((prev) => ({
        ...prev,
        [poetId]: targetStanzaIndex,
      }));
      if (typeof targetVerseNumber === 'number') {
        setHighlightedVerse(targetVerseNumber);
      } else {
        setHighlightedVerse(null);
        scrollToTop();
      }
    },
    [scrollToTop]
  );

  // Step 1: First tap on a highlighted verse passage -> reveal ONLY the figure name(s)
  const handleRevealPassage = useCallback((figureIds: string[]) => {
    setFigureStates((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const id of figureIds) {
        if (!next[id] || next[id] === 'hidden') {
          next[id] = 'named';
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, []);

  // Step 2: Second tap on the revealed figure name -> open the full PDF entry
  const handleOpenFigure = useCallback((figureId: string) => {
    setFigureStates((prev) => {
      if (prev[figureId] === 'open') return prev;
      return { ...prev, [figureId]: 'open' };
    });
  }, []);

  const handleRevealAnswer = useCallback((id: string) => {
    setRevealedAnswerIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const handleRevealManyAnswers = useCallback((ids: string[]) => {
    setRevealedAnswerIds((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        next[id] = true;
      }
      return next;
    });
  }, []);

  const handleResetSession = useCallback(() => {
    setFigureStates({});
    setRevealedAnswerIds({});
  }, []);

  const handleCycleFontScale = useCallback(() => {
    setFontScale((prev) => {
      if (prev === 'normal') return 'large';
      if (prev === 'large') return 'xlarge';
      return 'normal';
    });
  }, []);

  const totalFiguresCount = useMemo(
    () =>
      POETS_DATA.iacopo.figures.length +
      POETS_DATA.cavalcanti.figures.length +
      POETS_DATA.guinizzelli.figures.length,
    []
  );

  const revealedCount = useMemo(
    () =>
      Object.values(figureStates).filter(
        (state) => state === 'named' || state === 'open'
      ).length,
    [figureStates]
  );

  const hasRevealedAnswers = useMemo(
    () => Object.keys(revealedAnswerIds).length > 0,
    [revealedAnswerIds]
  );

  const currentSectionIndex = SECTION_ORDER.findIndex(
    (s) => s.id === activeSection
  );

  const canGoPrev = useMemo(() => {
    if (currentSectionIndex > 0) return true;
    if (isPoetSection(activeSection)) {
      const subtab = poetSubtabs[activeSection];
      const stanzaIdx = poetStanzaIndices[activeSection];
      return subtab === 'commento' || (!fullTextView && stanzaIdx > 0);
    }
    return false;
  }, [
    activeSection,
    currentSectionIndex,
    fullTextView,
    poetStanzaIndices,
    poetSubtabs,
  ]);

  const canGoNext = useMemo(() => {
    if (currentSectionIndex < SECTION_ORDER.length - 1) return true;
    if (isPoetSection(activeSection)) {
      const subtab = poetSubtabs[activeSection];
      const stanzaIdx = poetStanzaIndices[activeSection];
      const stanzasLen = POETS_DATA[activeSection].stanzas.length;
      return !fullTextView && subtab === 'testo' && stanzaIdx < stanzasLen - 1;
    }
    return false;
  }, [
    activeSection,
    currentSectionIndex,
    fullTextView,
    poetStanzaIndices,
    poetSubtabs,
  ]);

  const handlePrev = useCallback(() => {
    setHighlightedVerse(null);
    if (isPoetSection(activeSection)) {
      const subtab = poetSubtabs[activeSection];
      const stanzaIdx = poetStanzaIndices[activeSection];
      if (subtab === 'commento') {
        setPoetSubtabs((prev) => ({ ...prev, [activeSection]: 'testo' }));
        scrollToTop();
        return;
      }
      if (!fullTextView && stanzaIdx > 0) {
        setPoetStanzaIndices((prev) => ({
          ...prev,
          [activeSection]: stanzaIdx - 1,
        }));
        scrollToTop();
        return;
      }
    }
    if (currentSectionIndex > 0) {
      const prevSection = SECTION_ORDER[currentSectionIndex - 1].id;
      setActiveSection(prevSection);
      scrollToTop();
    }
  }, [
    activeSection,
    currentSectionIndex,
    fullTextView,
    poetStanzaIndices,
    poetSubtabs,
    scrollToTop,
  ]);

  const handleNext = useCallback(() => {
    setHighlightedVerse(null);
    if (isPoetSection(activeSection)) {
      const subtab = poetSubtabs[activeSection];
      const stanzaIdx = poetStanzaIndices[activeSection];
      const stanzasLen = POETS_DATA[activeSection].stanzas.length;
      if (!fullTextView && subtab === 'testo' && stanzaIdx < stanzasLen - 1) {
        setPoetStanzaIndices((prev) => ({
          ...prev,
          [activeSection]: stanzaIdx + 1,
        }));
        scrollToTop();
        return;
      }
    }
    if (currentSectionIndex < SECTION_ORDER.length - 1) {
      const nextSection = SECTION_ORDER[currentSectionIndex + 1].id;
      setActiveSection(nextSection);
      scrollToTop();
    }
  }, [
    activeSection,
    currentSectionIndex,
    fullTextView,
    poetStanzaIndices,
    poetSubtabs,
    scrollToTop,
  ]);

  // Keyboard shortcuts for presenter / LIM navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape') {
        if (isPenActive) {
          setIsPenActive(false);
        }
        return;
      }

      if (isIndexOpen || zoomedSchema) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' && canGoPrev) {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight' && canGoNext) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    canGoNext,
    canGoPrev,
    handleNext,
    handlePrev,
    isIndexOpen,
    isPenActive,
    zoomedSchema,
  ]);

  const positionLabel = useMemo(() => {
    const sec = SECTION_ORDER[currentSectionIndex];
    const base = `${sec.numberLabel} / ${SECTION_ORDER.length} · ${sec.fullTitle}`;
    if (isPoetSection(activeSection)) {
      const poet = POETS_DATA[activeSection];
      const subtab = poetSubtabs[activeSection];
      if (subtab === 'commento') {
        return `${base} · Commento analitico`;
      }
      if (fullTextView) {
        return `${base} · Testo intero`;
      }
      const stanzaIdx = poetStanzaIndices[activeSection];
      const stanza = poet.stanzas[stanzaIdx];
      return `${base} · ${stanza.label} (${stanzaIdx + 1}/${poet.stanzas.length})`;
    }
    return base;
  }, [
    activeSection,
    currentSectionIndex,
    fullTextView,
    poetStanzaIndices,
    poetSubtabs,
  ]);

  const clearTrigger = useMemo(() => {
    if (isPoetSection(activeSection)) {
      return `${activeSection}-${poetSubtabs[activeSection]}-${
        fullTextView ? 'full' : poetStanzaIndices[activeSection]
      }`;
    }
    return activeSection;
  }, [activeSection, fullTextView, poetStanzaIndices, poetSubtabs]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <main className="flex-1 pb-6">
        {activeSection === 'tradizione' && (
          <TradizioneView
            hideAnswers={hideAnswers}
            revealedIds={revealedAnswerIds}
            onRevealItem={handleRevealAnswer}
            onRevealMany={handleRevealManyAnswers}
            fontScale={fontScale}
          />
        )}
        {activeSection === 'riconoscimento' && (
          <RiconoscimentoView
            hideAnswers={hideAnswers}
            revealedIds={revealedAnswerIds}
            onRevealItem={handleRevealAnswer}
            onRevealMany={handleRevealManyAnswers}
            fontScale={fontScale}
          />
        )}
        {isPoetSection(activeSection) && (
          <PoetAnalysisView
            key={activeSection}
            poet={POETS_DATA[activeSection]}
            subtab={poetSubtabs[activeSection]}
            onChangeSubtab={(subtab) => {
              setHighlightedVerse(null);
              setPoetSubtabs((prev) => ({
                ...prev,
                [activeSection]: subtab,
              }));
              scrollToTop();
            }}
            stanzaIndex={poetStanzaIndices[activeSection]}
            onChangeStanzaIndex={(idx) => {
              setFullTextView(false);
              setHighlightedVerse(null);
              setPoetStanzaIndices((prev) => ({
                ...prev,
                [activeSection]: idx,
              }));
              scrollToTop();
            }}
            fullTextView={fullTextView}
            onToggleFullTextView={() => {
              setHighlightedVerse(null);
              setFullTextView((prev) => !prev);
              scrollToTop();
            }}
            highlightedVerse={highlightedVerse}
            onJumpToReference={(targetStanzaIdx, targetVerse) =>
              handleJumpToReference(activeSection, targetStanzaIdx, targetVerse)
            }
            figureStates={figureStates}
            onRevealPassage={handleRevealPassage}
            onOpenFigure={handleOpenFigure}
            onZoomSchema={setZoomedSchema}
            showMetrics={showMetrics}
            onToggleMetrics={() => setShowMetrics((prev) => !prev)}
            hideAnswers={hideAnswers}
            revealedAnswerIds={revealedAnswerIds}
            onRevealAnswer={handleRevealAnswer}
            fontScale={fontScale}
          />
        )}
        {activeSection === 'confronto' && (
          <ConfrontoView fontScale={fontScale} />
        )}
        {activeSection === 'figure' && (
          <RiepilogoFigureView
            hideAnswers={hideAnswers}
            revealedIds={revealedAnswerIds}
            onRevealItem={handleRevealAnswer}
            onRevealMany={handleRevealManyAnswers}
            fontScale={fontScale}
          />
        )}
        {activeSection === 'metrica' && (
          <RiepilogoMetricaView
            hideAnswers={hideAnswers}
            revealedIds={revealedAnswerIds}
            onRevealItem={handleRevealAnswer}
            onRevealMany={handleRevealManyAnswers}
            fontScale={fontScale}
          />
        )}
      </main>

      <BottomNavBar
        onOpenIndex={() => setIsIndexOpen(true)}
        onPrev={handlePrev}
        onNext={handleNext}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        positionLabel={positionLabel}
        hideAnswers={hideAnswers}
        onToggleHideAnswers={() => setHideAnswers((prev) => !prev)}
        isPenActive={isPenActive}
        onTogglePen={() => setIsPenActive((prev) => !prev)}
        fontScale={fontScale}
        onCycleFontScale={handleCycleFontScale}
      />

      <AnnotationCanvas
        isActive={isPenActive}
        onClose={() => setIsPenActive(false)}
        clearTrigger={clearTrigger}
        hasStrokes={hasPenStrokes}
        onStrokesChange={setHasPenStrokes}
      />

      <IndexModal
        isOpen={isIndexOpen}
        onClose={() => setIsIndexOpen(false)}
        activeSection={activeSection}
        onNavigateSection={handleSelectSection}
        onNavigatePoetDetail={handleNavigatePoetDetail}
        revealedCount={revealedCount}
        totalFiguresCount={totalFiguresCount}
        onResetSession={handleResetSession}
        hasRevealedAnswers={hasRevealedAnswers}
      />

      <SchemaLightbox
        image={zoomedSchema}
        onClose={() => setZoomedSchema(null)}
      />
    </div>
  );
}
