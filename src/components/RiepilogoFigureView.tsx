import React, { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import {
  FIGURE_SUMMARY_ENTRIES,
  FIGURE_SUMMARY_TITLE,
} from '../data/riepilogoData';
import {
  FigureSummaryCategory,
  FigureSummaryEntry,
  FontScale,
} from '../types/lesson';
import { RichText } from './RichText';

interface RiepilogoFigureViewProps {
  hideAnswers: boolean;
  revealedIds: Record<string, boolean>;
  onRevealItem: (id: string) => void;
  onRevealMany: (ids: string[]) => void;
  fontScale: FontScale;
}

const SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-base sm:text-lg',
  large: 'text-lg sm:text-xl',
  xlarge: 'text-xl sm:text-2xl',
};

type CategoryFilter = 'all' | FigureSummaryCategory;

const CATEGORY_GROUPS: {
  id: FigureSummaryCategory;
  heading: string;
}[] = [
  { id: 'suono', heading: 'FIGURE RETORICHE DI SUONO' },
  { id: 'posizione', heading: 'FIGURE RETORICHE DI POSIZIONE' },
  { id: 'significato', heading: 'FIGURE RETORICHE DI SIGNIFICATO' },
];

export const RiepilogoFigureView: React.FC<RiepilogoFigureViewProps> = ({
  hideAnswers,
  revealedIds,
  onRevealItem,
  onRevealMany,
  fontScale,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return FIGURE_SUMMARY_ENTRIES.filter((entry) => {
      if (filter !== 'all' && entry.category !== filter) return false;
      if (!normalizedQuery) return true;
      const inName = entry.name.toLowerCase().includes(normalizedQuery);
      const inDef = entry.definition
        .map((r) => r.text)
        .join('')
        .toLowerCase()
        .includes(normalizedQuery);
      const inEx = entry.examples
        .flat()
        .map((r) => r.text)
        .join('')
        .toLowerCase()
        .includes(normalizedQuery);
      return inName || inDef || inEx;
    });
  }, [filter, normalizedQuery]);

  const allAnswerIds = useMemo(
    () =>
      filteredEntries.flatMap((e) => [`${e.id}-def`, `${e.id}-ex`]),
    [filteredEntries]
  );

  const unrevealedCount = allAnswerIds.filter((id) => !revealedIds[id]).length;

  const renderGroupTable = (
    heading: string,
    entries: FigureSummaryEntry[]
  ) => {
    if (entries.length === 0) return null;

    let lastSubcategory: string | undefined;

    return (
      <div key={heading} className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-blue-900">
          {heading}
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100/80">
                <th
                  scope="col"
                  className="w-[22%] px-5 py-3.5 text-base font-bold text-slate-950"
                >
                  Figura retorica
                </th>
                <th
                  scope="col"
                  className="w-[41%] px-5 py-3.5 text-base font-bold text-slate-950"
                >
                  Definizione
                </th>
                <th
                  scope="col"
                  className="w-[37%] px-5 py-3.5 text-base font-bold text-slate-950"
                >
                  Esempio
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {entries.map((entry, idx) => {
                const showSubheader =
                  entry.subcategory && entry.subcategory !== lastSubcategory;
                lastSubcategory = entry.subcategory;

                const defId = `${entry.id}-def`;
                const exId = `${entry.id}-ex`;
                const isDefHidden = hideAnswers && !revealedIds[defId];
                const isExHidden = hideAnswers && !revealedIds[exId];

                return (
                  <React.Fragment key={entry.id}>
                    {showSubheader && (
                      <tr className="bg-slate-50">
                        <td
                          colSpan={3}
                          className="px-5 py-3 text-base font-semibold italic text-slate-800 border-b border-slate-200"
                        >
                          {entry.subcategory}
                        </td>
                      </tr>
                    )}
                    <tr className={idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}>
                      <td
                        className={`px-5 py-4 align-top font-bold text-slate-950 ${SCALE_CLASS[fontScale]}`}
                      >
                        {entry.name}
                      </td>
                      <td
                        className={`px-5 py-4 align-top leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
                      >
                        {isDefHidden ? (
                          <button
                            type="button"
                            onClick={() => onRevealItem(defId)}
                            className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                          >
                            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Tocca per scoprire</span>
                          </button>
                        ) : (
                          <RichText runs={entry.definition} />
                        )}
                      </td>
                      <td
                        className={`px-5 py-4 align-top leading-relaxed text-slate-900 ${SCALE_CLASS[fontScale]}`}
                      >
                        {isExHidden ? (
                          <button
                            type="button"
                            onClick={() => onRevealItem(exId)}
                            className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                          >
                            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Tocca per scoprire</span>
                          </button>
                        ) : (
                          <div className="space-y-1">
                            {entry.examples.map((exRuns, exIdx) => (
                              <p key={exIdx}>
                                <RichText runs={exRuns} />
                              </p>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8">
      <div className="mb-6">
        <p className="text-sm font-medium text-slate-500">
          RIEPILOGO FIGURE RETORICHE · {FIGURE_SUMMARY_ENTRIES.length} figure
        </p>
        <h1 className="mt-1 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
          {FIGURE_SUMMARY_TITLE}
        </h1>
      </div>

      {/* Category filters & search */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
          {[
            { id: 'all' as const, label: 'Tutte (33)' },
            { id: 'suono' as const, label: 'Suono (4)' },
            { id: 'posizione' as const, label: 'Posizione (13)' },
            { id: 'significato' as const, label: 'Significato (16)' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[42px] rounded-md px-4 py-1.5 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-blue-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cerca figura o esempio..."
              aria-label="Cerca figura retorica"
              className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          {hideAnswers && unrevealedCount > 0 && (
            <button
              type="button"
              onClick={() => onRevealMany(allAnswerIds)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>Scopri tutto</span>
            </button>
          )}
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-lg text-slate-600">
          Nessuna figura trovata per «{query}».
        </div>
      ) : (
        <div className="space-y-10">
          {CATEGORY_GROUPS.map((group) =>
            renderGroupTable(
              group.heading,
              filteredEntries.filter((e) => e.category === group.id)
            )
          )}
        </div>
      )}
    </section>
  );
};
