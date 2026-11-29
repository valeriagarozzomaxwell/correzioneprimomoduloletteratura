import React from 'react';
import { RichRun } from '../types/lesson';

interface RichTextProps {
  runs: RichRun[];
  className?: string;
  onClickRef?: (stanzaIndex: number, verseNumber?: number) => void;
}

export const RichText: React.FC<RichTextProps> = ({
  runs,
  className,
  onClickRef,
}) => {
  return (
    <span className={className}>
      {runs.map((run, idx) => {
        let content: React.ReactNode = run.text;

        if (run.superscript) {
          content = (
            <>
              {content}
              <sup className="ml-0.5 text-[0.7em] font-semibold text-blue-800">
                {run.superscript}
              </sup>
            </>
          );
        }

        if (run.underline) {
          content = (
            <span className="underline decoration-2 underline-offset-4">
              {content}
            </span>
          );
        }

        if (run.italic) {
          content = <em className="italic">{content}</em>;
        }

        if (run.bold) {
          content = <strong className="font-bold text-slate-950">{content}</strong>;
        }

        if (typeof run.targetStanzaIndex === 'number' && onClickRef) {
          const targetStanza = run.targetStanzaIndex;
          const targetVerse = run.targetVerseNumber;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onClickRef(targetStanza, targetVerse)}
              title={
                typeof targetVerse === 'number'
                  ? `Vai al v. ${targetVerse} nel testo`
                  : 'Vai alla strofa nel testo'
              }
              className="inline text-left font-inherit text-blue-800 underline decoration-blue-400 decoration-2 underline-offset-4 hover:bg-blue-50 hover:text-blue-950 rounded-sm px-0.5 -mx-0.5 transition-colors cursor-pointer"
            >
              {content}
            </button>
          );
        }

        return <React.Fragment key={idx}>{content}</React.Fragment>;
      })}
    </span>
  );
};
