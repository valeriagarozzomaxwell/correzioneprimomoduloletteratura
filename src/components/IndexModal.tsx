import React, { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { POETS_DATA, SECTION_ORDER } from '../data/pdfContent';
import { PoetId, PoetSubtab, SectionId } from '../types/lesson';

interface IndexModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: SectionId;
  onNavigateSection: (section: SectionId) => void;
  onNavigatePoetDetail: (
    poetId: PoetId,
    subtab: PoetSubtab,
    stanzaIndex?: number
  ) => void;
  revealedCount: number;
  totalFiguresCount: number;
  onResetSession: () => void;
  hasRevealedAnswers: boolean;
}

export const IndexModal: React.FC<IndexModalProps> = ({
  isOpen,
  onClose,
  activeSection,
  onNavigateSection,
  onNavigatePoetDetail,
  revealedCount,
  totalFiguresCount,
  onResetSession,
  hasRevealedAnswers,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="indice-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="indice-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-950"
            >
              Indice della correzione
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Seleziona direttamente una scheda o una strofa · Figure esplorate:{' '}
              <span className="font-semibold tabular-nums text-slate-900">
                {revealedCount} / {totalFiguresCount}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer"
            aria-label="Chiudi indice"
          >
            <X className="h-5 w-5 mr-1.5" aria-hidden="true" />
            <span>Chiudi</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {SECTION_ORDER.map((section) => {
            const isCurrent = section.id === activeSection;
            const isPoet =
              section.id === 'iacopo' ||
              section.id === 'cavalcanti' ||
              section.id === 'guinizzelli';
            const poetData = isPoet ? POETS_DATA[section.id as PoetId] : null;

            return (
              <div
                key={section.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isCurrent
                    ? 'border-blue-600 bg-blue-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigateSection(section.id);
                    onClose();
                  }}
                  className="w-full text-left cursor-pointer group"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      <span className="tabular-nums text-blue-700 mr-2">
                        {section.numberLabel}.
                      </span>
                      {section.fullTitle}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-semibold text-blue-700 whitespace-nowrap">
                        Scheda attiva
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {section.subtitle}
                  </p>
                </button>

                {poetData && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
                    {poetData.stanzas.map((stanza, idx) => (
                      <button
                        key={stanza.id}
                        type="button"
                        onClick={() => {
                          onNavigatePoetDetail(poetData.id, 'testo', idx);
                          onClose();
                        }}
                        className="min-h-[40px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:border-blue-600 hover:text-blue-800 cursor-pointer whitespace-nowrap"
                      >
                        {poetData.unitLabel} {idx + 1}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        onNavigatePoetDetail(poetData.id, 'commento');
                        onClose();
                      }}
                      className="min-h-[40px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-blue-800 hover:border-blue-600 hover:bg-blue-50 cursor-pointer whitespace-nowrap"
                    >
                      Commento analitico
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {(revealedCount > 0 || hasRevealedAnswers) && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
            <span className="text-sm text-slate-600">
              Lo stato della correzione viene salvato automaticamente nel browser.
            </span>
            <button
              type="button"
              onClick={onResetSession}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Nuova sessione (ripristina tutto)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
