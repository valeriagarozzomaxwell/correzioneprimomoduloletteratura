import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import {
  CONFRONTO_HEADING,
  CONFRONTO_INTRO_BULLETS,
  CONFRONTO_INTRO_LEAD,
  CONFRONTO_SECTIONS,
} from '../data/pdfContent';
import { FontScale, RichRun } from '../types/lesson';
import { RichText } from './RichText';

interface ConfrontoViewProps {
  fontScale: FontScale;
}

interface SpeechChunk {
  id: string;
  blockId: string;
  blockLabel: string;
  text: string;
}

const SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-lg sm:text-xl',
  large: 'text-xl sm:text-2xl',
  xlarge: 'text-2xl sm:text-[26px]',
};

const RATE_OPTIONS = [0.85, 1, 1.15] as const;

function runsToSpeechText(runs: RichRun[]): string {
  return runs
    .map((r) => r.text)
    .join('')
    .replace(/^-\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const ConfrontoView: React.FC<ConfrontoViewProps> = ({ fontScale }) => {
  const isSpeechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [playbackStatus, setPlaybackStatus] = useState<
    'idle' | 'playing' | 'paused'
  >('idle');
  const [activeChunkId, setActiveChunkId] = useState<string | null>(null);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [rate, setRate] = useState<number>(1);
  const [italianVoices, setItalianVoices] = useState<SpeechSynthesisVoice[]>(
    []
  );
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);

  const sessionTokenRef = useRef(0);
  const currentIndexRef = useRef<number>(0);

  const chunks: SpeechChunk[] = useMemo(() => {
    const list: SpeechChunk[] = [
      {
        id: 'intro-lead',
        blockId: 'intro',
        blockLabel: 'Introduzione',
        text: CONFRONTO_INTRO_LEAD,
      },
      ...CONFRONTO_INTRO_BULLETS.map((bullet, idx) => ({
        id: `intro-bullet-${idx}`,
        blockId: 'intro',
        blockLabel: 'Introduzione',
        text: runsToSpeechText(bullet),
      })),
    ];

    CONFRONTO_SECTIONS.forEach((sec, secIdx) => {
      const label = `${secIdx + 1}. ${sec.title}`;
      list.push({
        id: `${sec.id}-title`,
        blockId: sec.id,
        blockLabel: label,
        text: sec.title,
      });
      sec.paragraphs.forEach((p, pIdx) => {
        list.push({
          id: `${sec.id}-p-${pIdx}`,
          blockId: sec.id,
          blockLabel: label,
          text: runsToSpeechText(p),
        });
      });
    });

    return list;
  }, []);

  // Load available Italian voices
  useEffect(() => {
    if (!isSpeechSupported) return;

    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const it = all.filter((v) => v.lang.toLowerCase().startsWith('it'));
      setItalianVoices(it);
      if (it.length > 0) {
        setSelectedVoiceUri((prev) =>
          prev && it.some((v) => v.voiceURI === prev) ? prev : it[0].voiceURI
        );
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [isSpeechSupported]);

  // Cancel speech cleanly when leaving ConfrontoView
  useEffect(() => {
    return () => {
      sessionTokenRef.current += 1;
      if (isSpeechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeechSupported]);

  // Keep active spoken chunk visible on screen
  useEffect(() => {
    if (!activeChunkId || playbackStatus !== 'playing') return;
    const el = document.getElementById(`confronto-chunk-${activeChunkId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeChunkId, playbackStatus]);

  const stopPlayback = useCallback(() => {
    sessionTokenRef.current += 1;
    if (isSpeechSupported) {
      window.speechSynthesis.cancel();
    }
    setPlaybackStatus('idle');
    setActiveChunkId(null);
    setActiveBlockId(null);
    currentIndexRef.current = 0;
  }, [isSpeechSupported]);

  const speakFromIndex = useCallback(
    (
      startIndex: number,
      targetRate: number,
      voiceUri: string,
      onlyBlockId?: string
    ) => {
      if (!isSpeechSupported) return;

      const token = ++sessionTokenRef.current;
      window.speechSynthesis.cancel();
      setSpeechError(null);

      const selectedVoice = italianVoices.find((v) => v.voiceURI === voiceUri);

      const playStep = (idx: number) => {
        if (sessionTokenRef.current !== token) return;
        const item = chunks[idx];
        if (!item || (onlyBlockId && item.blockId !== onlyBlockId)) {
          setPlaybackStatus('idle');
          setActiveChunkId(null);
          setActiveBlockId(null);
          currentIndexRef.current = 0;
          return;
        }

        currentIndexRef.current = idx;
        setActiveChunkId(item.id);
        setActiveBlockId(item.blockId);
        setPlaybackStatus('playing');

        const utterance = new SpeechSynthesisUtterance(item.text);
        utterance.lang = selectedVoice?.lang ?? 'it-IT';
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
        utterance.rate = targetRate;

        utterance.onend = () => {
          if (sessionTokenRef.current !== token) return;
          playStep(idx + 1);
        };

        utterance.onerror = (event) => {
          if (sessionTokenRef.current !== token) return;
          if (event.error === 'interrupted' || event.error === 'canceled') {
            return;
          }
          setSpeechError(
            'Riproduzione audio non disponibile su questo dispositivo.'
          );
          setPlaybackStatus('idle');
          setActiveChunkId(null);
          setActiveBlockId(null);
        };

        window.speechSynthesis.speak(utterance);
      };

      playStep(startIndex);
    },
    [chunks, isSpeechSupported, italianVoices]
  );

  const handlePrimaryPlayPause = () => {
    if (!isSpeechSupported) return;

    if (playbackStatus === 'playing') {
      window.speechSynthesis.pause();
      setPlaybackStatus('paused');
      return;
    }

    if (playbackStatus === 'paused') {
      window.speechSynthesis.resume();
      setPlaybackStatus('playing');
      return;
    }

    speakFromIndex(0, rate, selectedVoiceUri);
  };

  const handlePlayBlock = (blockId: string) => {
    if (!isSpeechSupported) return;

    if (activeBlockId === blockId && playbackStatus === 'playing') {
      window.speechSynthesis.pause();
      setPlaybackStatus('paused');
      return;
    }
    if (activeBlockId === blockId && playbackStatus === 'paused') {
      window.speechSynthesis.resume();
      setPlaybackStatus('playing');
      return;
    }

    const startIdx = chunks.findIndex((c) => c.blockId === blockId);
    if (startIdx >= 0) {
      speakFromIndex(startIdx, rate, selectedVoiceUri, blockId);
    }
  };

  const handleChangeRate = (nextRate: number) => {
    setRate(nextRate);
    if (playbackStatus === 'playing') {
      speakFromIndex(currentIndexRef.current, nextRate, selectedVoiceUri);
    } else if (playbackStatus === 'paused') {
      stopPlayback();
    }
  };

  const handleChangeVoice = (nextUri: string) => {
    setSelectedVoiceUri(nextUri);
    if (playbackStatus === 'playing') {
      speakFromIndex(currentIndexRef.current, rate, nextUri);
    } else if (playbackStatus === 'paused') {
      stopPlayback();
    }
  };

  const activeChunk = chunks.find((c) => c.id === activeChunkId) ?? null;

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8">
      <div className="mb-6 max-w-5xl">
        <p className="text-sm font-medium text-slate-500">
          Sintesi comparativa · Pagina 12
        </p>
        <h1 className="mt-1 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
          {CONFRONTO_HEADING}
        </h1>
      </div>

      {/* Audio player bar for LIM */}
      <div className="mb-8 max-w-5xl rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        {!isSpeechSupported ? (
          <p className="text-base font-medium text-slate-600">
            La sintesi vocale non è supportata da questo browser.
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrimaryPlayPause}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  playbackStatus === 'playing'
                    ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                    : 'border-blue-700 bg-blue-50 text-blue-900 hover:bg-blue-100'
                }`}
              >
                {playbackStatus === 'playing' ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pausa</span>
                  </>
                ) : playbackStatus === 'paused' ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Riprendi</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Ascolta tutto</span>
                  </>
                )}
              </button>

              {playbackStatus !== 'idle' && (
                <button
                  type="button"
                  onClick={stopPlayback}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Square className="h-4 w-4" aria-hidden="true" />
                  <span>Ferma</span>
                </button>
              )}

              <div className="text-sm font-medium text-slate-600">
                {activeChunk ? (
                  <span>
                    {playbackStatus === 'paused' ? 'In pausa: ' : 'In lettura: '}
                    <strong className="font-semibold text-slate-900">
                      {activeChunk.blockLabel}
                    </strong>
                  </span>
                ) : (
                  <span>Ascolto guidato · Introduzione e 3 sezioni</span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-1"
                role="group"
                aria-label="Velocità di lettura"
              >
                {RATE_OPTIONS.map((opt) => {
                  const isActive = rate === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChangeRate(opt)}
                      aria-pressed={isActive}
                      className={`min-h-[36px] rounded-md px-2.5 py-1 text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-blue-800 shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {opt}x
                    </button>
                  );
                })}
              </div>

              {italianVoices.length > 1 && (
                <select
                  aria-label="Voce italiana"
                  value={selectedVoiceUri}
                  onChange={(e) => handleChangeVoice(e.target.value)}
                  className="min-h-[40px] max-w-[200px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  {italianVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        )}

        {speechError && (
          <p className="mt-2 text-sm font-medium text-rose-700">{speechError}</p>
        )}
      </div>

      <div className="space-y-8 max-w-5xl">
        <div
          className={`rounded-xl border bg-white p-6 sm:p-8 shadow-sm transition-colors ${
            activeBlockId === 'intro'
              ? 'border-blue-400 ring-1 ring-blue-300/60'
              : 'border-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-lg font-bold text-slate-900">Introduzione</h2>
            {isSpeechSupported && (
              <button
                type="button"
                onClick={() => handlePlayBlock('intro')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeBlockId === 'intro' && playbackStatus === 'playing'
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {activeBlockId === 'intro' && playbackStatus === 'playing' ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>In lettura</span>
                  </>
                ) : activeBlockId === 'intro' && playbackStatus === 'paused' ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Riprendi</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    <span>Ascolta</span>
                  </>
                )}
              </button>
            )}
          </div>

          <p
            id="confronto-chunk-intro-lead"
            className={`leading-relaxed text-slate-900 transition-colors ${SCALE_CLASS[fontScale]} ${
              activeChunkId === 'intro-lead'
                ? 'rounded-lg bg-blue-50/90 px-3 py-1.5 -mx-3'
                : ''
            }`}
          >
            {CONFRONTO_INTRO_LEAD}
          </p>
          <div
            className={`mt-4 space-y-3 leading-relaxed text-slate-800 ${SCALE_CLASS[fontScale]}`}
          >
            {CONFRONTO_INTRO_BULLETS.map((bullet, idx) => {
              const chunkId = `intro-bullet-${idx}`;
              const isSpoken = activeChunkId === chunkId;
              return (
                <p
                  key={idx}
                  id={`confronto-chunk-${chunkId}`}
                  className={`transition-colors ${
                    isSpoken
                      ? 'rounded-lg bg-blue-50/90 px-3 py-1.5 -mx-3 text-slate-950'
                      : ''
                  }`}
                >
                  <RichText runs={bullet} />
                </p>
              );
            })}
          </div>
        </div>

        {CONFRONTO_SECTIONS.map((sec, idx) => {
          const isBlockActive = activeBlockId === sec.id;
          const isBlockPlaying = isBlockActive && playbackStatus === 'playing';
          const isBlockPaused = isBlockActive && playbackStatus === 'paused';

          return (
            <article
              key={sec.id}
              className={`rounded-xl border bg-white p-6 sm:p-8 shadow-sm transition-colors ${
                isBlockActive
                  ? 'border-blue-400 ring-1 ring-blue-300/60'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <h2
                  id={`confronto-chunk-${sec.id}-title`}
                  className={`text-xl sm:text-2xl font-bold text-blue-900 transition-colors ${
                    activeChunkId === `${sec.id}-title`
                      ? 'rounded-md bg-blue-50/90 px-2.5 py-1 -mx-2.5'
                      : ''
                  }`}
                >
                  <span className="tabular-nums mr-2 text-blue-600">
                    {idx + 1}.
                  </span>
                  {sec.title}
                </h2>

                {isSpeechSupported && (
                  <button
                    type="button"
                    onClick={() => handlePlayBlock(sec.id)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isBlockPlaying
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {isBlockPlaying ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>In lettura</span>
                      </>
                    ) : isBlockPaused ? (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Riprendi</span>
                      </>
                    ) : (
                      <>
                        <Volume2
                          className="h-4 w-4 text-blue-700"
                          aria-hidden="true"
                        />
                        <span>Ascolta sezione</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div
                className={`mt-5 space-y-5 leading-[1.75] text-slate-900 ${SCALE_CLASS[fontScale]}`}
              >
                {sec.paragraphs.map((p, pIdx) => {
                  const chunkId = `${sec.id}-p-${pIdx}`;
                  const isSpoken = activeChunkId === chunkId;
                  return (
                    <p
                      key={pIdx}
                      id={`confronto-chunk-${chunkId}`}
                      className={`transition-colors ${
                        isSpoken
                          ? 'rounded-lg bg-blue-50/90 px-3 py-1.5 -mx-3 text-slate-950'
                          : ''
                      }`}
                    >
                      <RichText runs={p} />
                    </p>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
