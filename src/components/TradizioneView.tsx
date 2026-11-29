import React from 'react';
import { Eye } from 'lucide-react';
import {
  TRADIZIONE_HEADING,
  TRADIZIONE_HEADERS,
  TRADIZIONE_ROWS,
} from '../data/pdfContent';
import { FontScale, RichRun } from '../types/lesson';
import { RichText } from './RichText';

interface TradizioneViewProps {
  hideAnswers: boolean;
  revealedIds: Record<string, boolean>;
  onRevealItem: (id: string) => void;
  onRevealMany: (ids: string[]) => void;
  fontScale: FontScale;
}

const SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-lg sm:text-xl',
  large: 'text-xl sm:text-2xl',
  xlarge: 'text-2xl sm:text-[26px]',
};

export const TradizioneView: React.FC<TradizioneViewProps> = ({
  hideAnswers,
  revealedIds,
  onRevealItem,
  onRevealMany,
  fontScale,
}) => {
  const allCellIds = TRADIZIONE_ROWS.flatMap((_, rIdx) => [
    `trad-${rIdx}-tradizione`,
    `trad-${rIdx}-dove`,
    `trad-${rIdx}-quando`,
  ]);

  const unrevealedCount = allCellIds.filter((id) => !revealedIds[id]).length;

  const renderRevealableCell = (
    cellId: string,
    lines: RichRun[][],
    extraClass = ''
  ) => {
    const isHidden = hideAnswers && !revealedIds[cellId];

    if (isHidden) {
      return (
        <button
          type="button"
          onClick={() => onRevealItem(cellId)}
          className="flex w-full min-h-[56px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-4 py-3 text-base font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
        >
          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Tocca per scoprire</span>
        </button>
      );
    }

    return (
      <div className={extraClass}>
        {lines.map((line, lIdx) => (
          <div key={lIdx} className={lIdx > 0 ? 'mt-2' : ''}>
            <RichText runs={line} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Quadro storico-letterario · Schermata iniziale
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            {TRADIZIONE_HEADING}
          </h1>
        </div>

        {hideAnswers && unrevealedCount > 0 && (
          <button
            type="button"
            onClick={() => onRevealMany(allCellIds)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
          >
            <Eye className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Scopri tutta la tabella</span>
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100/80">
              {TRADIZIONE_HEADERS.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-6 py-4 text-lg font-bold text-slate-950"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {TRADIZIONE_ROWS.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={rowIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}
              >
                <td
                  className={`px-6 py-5 align-top leading-relaxed text-slate-900 ${SCALE_CLASS[fontScale]}`}
                >
                  {row.autoriEOpera.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={lIdx === 0 ? 'font-semibold text-slate-950' : ''}
                    >
                      <RichText runs={line} />
                    </div>
                  ))}
                </td>
                <td
                  className={`px-6 py-5 align-top leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
                >
                  {renderRevealableCell(
                    `trad-${rowIdx}-tradizione`,
                    row.tradizione
                  )}
                </td>
                <td
                  className={`px-6 py-5 align-top leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
                >
                  {renderRevealableCell(`trad-${rowIdx}-dove`, row.dove)}
                </td>
                <td
                  className={`px-6 py-5 align-top leading-relaxed text-slate-800 tabular-nums ${SCALE_CLASS[fontScale]}`}
                >
                  {renderRevealableCell(`trad-${rowIdx}-quando`, row.quando)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
