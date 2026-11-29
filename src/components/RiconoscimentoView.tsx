import React from 'react';
import { Eye } from 'lucide-react';
import {
  RICONOSCIMENTO_BLOCKS,
  RICONOSCIMENTO_HEADING,
} from '../data/pdfContent';
import { FontScale } from '../types/lesson';
import { RichText } from './RichText';

interface RiconoscimentoViewProps {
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

export const RiconoscimentoView: React.FC<RiconoscimentoViewProps> = ({
  hideAnswers,
  revealedIds,
  onRevealItem,
  onRevealMany,
  fontScale,
}) => {
  const allItemIds = RICONOSCIMENTO_BLOCKS.flatMap((block) => {
    const ids = block.paragraphs.map((_, idx) => `ric-${block.id}-p-${idx}`);
    if (block.notaBeneItems) {
      ids.push(`ric-${block.id}-nota`);
    }
    return ids;
  });

  const unrevealedCount = allItemIds.filter((id) => !revealedIds[id]).length;

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Correzione dell’esercizio metrico
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            {RICONOSCIMENTO_HEADING}
          </h1>
        </div>

        {hideAnswers && unrevealedCount > 0 && (
          <button
            type="button"
            onClick={() => onRevealMany(allItemIds)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
          >
            <Eye className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Scopri tutto</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {RICONOSCIMENTO_BLOCKS.map((block) => (
          <article
            key={block.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-red-700">
              {block.title}
            </h2>

            <p
              className={`mt-4 leading-relaxed text-slate-700 ${SCALE_CLASS[fontScale]}`}
            >
              <RichText runs={block.etymology} />
            </p>

            <div
              className={`mt-5 space-y-4 leading-relaxed text-slate-900 ${SCALE_CLASS[fontScale]}`}
            >
              {block.paragraphs.map((p, idx) => {
                const itemId = `ric-${block.id}-p-${idx}`;
                const isHidden = hideAnswers && !revealedIds[itemId];

                if (isHidden) {
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onRevealItem(itemId)}
                      className="flex w-full min-h-[72px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-5 py-4 text-base font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                    >
                      <Eye className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>Tocca per scoprire la spiegazione</span>
                    </button>
                  );
                }

                return (
                  <p key={idx}>
                    <RichText runs={p} />
                  </p>
                );
              })}
            </div>

            {block.notaBeneTitle && block.notaBeneItems && (
              <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
                <p
                  className={`font-semibold text-slate-950 ${SCALE_CLASS[fontScale]}`}
                >
                  {block.notaBeneTitle}
                </p>

                {hideAnswers && !revealedIds[`ric-${block.id}-nota`] ? (
                  <button
                    type="button"
                    onClick={() => onRevealItem(`ric-${block.id}-nota`)}
                    className="mt-3 flex w-full min-h-[60px] items-center justify-center gap-2 rounded-lg border border-dashed border-amber-400 bg-amber-50/70 px-4 py-3 text-base font-semibold text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
                  >
                    <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Tocca per scoprire lo schema delle rime</span>
                  </button>
                ) : (
                  <div
                    className={`mt-2 space-y-1.5 leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
                  >
                    {block.notaBeneItems.map((item, idx) => (
                      <p key={idx}>
                        <RichText runs={item} />
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
