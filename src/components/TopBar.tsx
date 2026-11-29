import React from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { SECTION_ORDER } from '../data/pdfContent';
import { SectionId } from '../types/lesson';

interface TopBarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const SHORT_NAV_LABELS: Record<SectionId, string> = {
  tradizione: 'Tradizione',
  riconoscimento: 'Riconoscimento',
  iacopo: 'Iacopo',
  cavalcanti: 'Cavalcanti',
  guinizzelli: 'Guinizzelli',
  confronto: 'Confronto',
  figure: 'Figure retoriche',
  metrica: 'Schemi metrici',
};

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onSelectSection,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3">
        <span className="font-serif text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0">
          Correzione verifica
        </span>

        <nav
          aria-label="Schede principali"
          className="hidden xl:flex items-center gap-5 overflow-x-auto"
        >
          {SECTION_ORDER.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative py-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-blue-800 font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="tabular-nums mr-1 text-slate-400">
                  {item.numberLabel}.
                </span>
                {SHORT_NAV_LABELS[item.id]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[3px] bg-blue-700"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            aria-pressed={isFullscreen}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
                <span>Esci schermo intero</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>Schermo intero</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
