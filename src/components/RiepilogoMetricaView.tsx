import React, { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { METRICA_SUMMARY_ENTRIES } from '../data/riepilogoData';
import {
  FontScale,
  MetricSummaryCategory,
  MetricSummaryEntry,
} from '../types/lesson';

interface RiepilogoMetricaViewProps {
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

type CategoryFilter = 'all' | MetricSummaryCategory;

const METRIC_GROUPS: {
  id: MetricSummaryCategory;
  heading: string;
  subtitle: string;
}[] = [
  {
    id: 'disposizione',
    heading: '1. SCHEMI DELLE RIME (DISPOSIZIONE DEI VERSI)',
    subtitle: 'Ordine di ricorrenza delle rime all’interno delle strofe',
  },
  {
    id: 'rime_imperfette',
    heading: '2. RIME PERFETTE, IMPERFETTE (ASSONANZE E CONSONANZE) E PARTICOLARI',
    subtitle: 'Qualità fonetica e posizione delle rime nella tradizione italiana',
  },
  {
    id: 'versi',
    heading: '3. VERSI DELLA TRADIZIONE ITALIANA E COMPUTO SILLABICO',
    subtitle: 'Principali misure sillabiche e regole sugli accenti finali',
  },
  {
    id: 'forme',
    heading: '4. PRINCIPALI FORME METRICHE E STROFICHE',
    subtitle: 'Strutture poetiche liriche, narrative e popolari',
  },
];

export const RiepilogoMetricaView: React.FC<RiepilogoMetricaViewProps> = ({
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
    return METRICA_SUMMARY_ENTRIES.filter((entry) => {
      if (filter !== 'all' && entry.category !== filter) return false;
      if (!normalizedQuery) return true;
      return (
        entry.name.toLowerCase().includes(normalizedQuery) ||
        (entry.schemaCode ?? '').toLowerCase().includes(normalizedQuery) ||
        entry.description.toLowerCase().includes(normalizedQuery) ||
        (entry.example ?? '').toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const allAnswerIds = useMemo(
    () => filteredEntries.map((e) => `${e.id}-desc`),
    [filteredEntries]
  );

  const unrevealedCount = allAnswerIds.filter((id) => !revealedIds[id]).length;

  const renderGroup = (
    group: (typeof METRIC_GROUPS)[number],
    entries: MetricSummaryEntry[]
  ) => {
    if (entries.length === 0) return null;

    return (
      <div key={group.id} className="space-y-4">
        <div className="border-b border-slate-200 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-900">
            {group.heading}
          </h2>
          <p className="mt-0.5 text-sm sm:text-base text-slate-600">
            {group.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {entries.map((entry) => {
            const descId = `${entry.id}-desc`;
            const isHidden = hideAnswers && !revealedIds[descId];

            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                      {entry.name}
                    </h3>
                    {entry.schemaCode && (
                      <span className="font-mono text-sm sm:text-base font-bold text-blue-800 tabular-nums">
                        {entry.schemaCode}
                      </span>
                    )}
                  </div>

                  {isHidden ? (
                    <button
                      type="button"
                      onClick={() => onRevealItem(descId)}
                      className="mt-4 flex w-full min-h-[72px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-4 py-3 text-base font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                    >
                      <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Tocca per scoprire definizione ed esempio</span>
                    </button>
                  ) : (
                    <>
                      <p
                        className={`mt-3 leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
                      >
                        {entry.description}
                      </p>
                      {entry.example && (
                        <p className="mt-3 rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 font-serif text-base sm:text-lg italic text-slate-800">
                          Es.: {entry.example}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8">
      <div className="mb-6">
        <p className="text-sm font-medium text-slate-500">
          Consultazione completa per la metrica italiana
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
          RIEPILOGO SCHEMI METRICI
        </h1>
      </div>

      {/* Filters & search */}
      <div className="mb-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
          {[
            { id: 'all' as const, label: 'Tutti' },
            { id: 'disposizione' as const, label: 'Schemi di rima' },
            {
              id: 'rime_imperfette' as const,
              label: 'Rime imperfette e speciali',
            },
            { id: 'versi' as const, label: 'Versi e sillabe' },
            { id: 'forme' as const, label: 'Forme metriche' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[42px] rounded-md px-3.5 py-1.5 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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
              placeholder="Cerca schema, rima, verso..."
              aria-label="Cerca schema metrico"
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
          Nessuno schema trovato per «{query}».
        </div>
      ) : (
        <div className="space-y-10">
          {METRIC_GROUPS.map((group) =>
            renderGroup(
              group,
              filteredEntries.filter((e) => e.category === group.id)
            )
          )}
        </div>
      )}
    </section>
  );
};
