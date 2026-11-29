import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  List,
  Pen,
} from 'lucide-react';
import { FontScale } from '../types/lesson';

interface BottomNavBarProps {
  onOpenIndex: () => void;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  positionLabel: string;
  hideAnswers: boolean;
  onToggleHideAnswers: () => void;
  isPenActive: boolean;
  onTogglePen: () => void;
  fontScale: FontScale;
  onCycleFontScale: () => void;
}

const FONT_SCALE_LABEL: Record<FontScale, string> = {
  normal: 'Testo A',
  large: 'Testo A+',
  xlarge: 'Testo A++',
};

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  onOpenIndex,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
  positionLabel,
  hideAnswers,
  onToggleHideAnswers,
  isPenActive,
  onTogglePen,
  fontScale,
  onCycleFontScale,
}) => {
  return (
    <footer className="sticky bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenIndex}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <List className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <span>Indice</span>
          </button>

          <button
            type="button"
            onClick={onToggleHideAnswers}
            aria-pressed={hideAnswers}
            className={`inline-flex min-h-[46px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              hideAnswers
                ? 'border-amber-600 bg-amber-50 text-amber-900'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
            }`}
            title="Nascondi o mostra le risposte per svelarle al tocco sulla LIM"
          >
            {hideAnswers ? (
              <>
                <EyeOff className="h-4 w-4 text-amber-700" aria-hidden="true" />
                <span>Soluzioni nascoste</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span className="hidden sm:inline">Copri soluzioni</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onTogglePen}
            aria-pressed={isPenActive}
            className={`inline-flex min-h-[46px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isPenActive
                ? 'border-red-600 bg-red-50 text-red-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
            }`}
            title="Attiva la penna per annotare sullo schermo"
          >
            <Pen className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Penna</span>
          </button>

          <button
            type="button"
            onClick={onCycleFontScale}
            className="inline-flex min-h-[46px] items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm sm:text-base font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            title="Cambia la dimensione del testo per la LIM"
          >
            {FONT_SCALE_LABEL[fontScale]}
          </button>
        </div>

        <div className="hidden xl:block text-center text-sm font-medium text-slate-600 truncate px-2 tabular-nums">
          {positionLabel}
        </div>

        <div className="flex items-center gap-2.5 shrink-0 ml-auto xl:ml-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            className={`inline-flex min-h-[46px] items-center gap-1.5 rounded-lg border px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap shrink-0 ${
              canGoPrev
                ? 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100 cursor-pointer'
                : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span>Indietro</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className={`inline-flex min-h-[46px] items-center gap-1.5 rounded-lg px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap shrink-0 ${
              canGoNext
                ? 'bg-blue-700 text-white hover:bg-blue-800 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Avanti</span>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
