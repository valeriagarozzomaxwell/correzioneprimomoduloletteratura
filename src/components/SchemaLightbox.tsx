import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface SchemaLightboxProps {
  image: {
    src: string;
    alt: string;
    caption: string;
  } | null;
  onClose: () => void;
}

export const SchemaLightbox: React.FC<SchemaLightboxProps> = ({
  image,
  onClose,
}) => {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl rounded-xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h3 className="text-lg sm:text-xl font-bold text-slate-950">
            {image.caption}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-base font-semibold text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
            <span>Chiudi</span>
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center rounded-lg border border-slate-200 bg-white p-4 max-h-[75vh] overflow-auto">
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="w-full max-w-5xl h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};
