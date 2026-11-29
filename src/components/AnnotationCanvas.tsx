import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Highlighter, Pen, X } from 'lucide-react';

export type PenTool = 'red' | 'blue' | 'highlight';

interface AnnotationCanvasProps {
  isActive: boolean;
  onClose: () => void;
  clearTrigger: string;
  hasStrokes: boolean;
  onStrokesChange: (hasStrokes: boolean) => void;
}

export const AnnotationCanvas: React.FC<AnnotationCanvasProps> = ({
  isActive,
  onClose,
  clearTrigger,
  hasStrokes,
  onStrokesChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [tool, setTool] = useState<PenTool>('red');

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onStrokesChange(false);
  }, [onStrokesChange]);

  // Resize canvas cleanly to match viewport
  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        onStrokesChange(false);
      }
    };
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [onStrokesChange]);

  // Clear strokes automatically when navigating to a different stanza or section
  useEffect(() => {
    clearCanvas();
  }, [clearTrigger, clearCanvas]);

  const getStrokeStyle = (currentTool: PenTool) => {
    if (currentTool === 'highlight') {
      return {
        color: 'rgba(250, 204, 21, 0.38)',
        width: 22,
        composite: 'multiply' as GlobalCompositeOperation,
      };
    }
    if (currentTool === 'blue') {
      return {
        color: '#2563EB',
        width: 4,
        composite: 'source-over' as GlobalCompositeOperation,
      };
    }
    return {
      color: '#DC2626',
      width: 4,
      composite: 'source-over' as GlobalCompositeOperation,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = { x: e.clientX, y: e.clientY };
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const style = getStrokeStyle(tool);
    ctx.globalCompositeOperation = style.composite;
    ctx.fillStyle = style.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, style.width / 2, 0, Math.PI * 2);
    ctx.fill();
    if (!hasStrokes) onStrokesChange(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive || !isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = { x: e.clientX, y: e.clientY };
    const style = getStrokeStyle(tool);

    ctx.globalCompositeOperation = style.composite;
    ctx.strokeStyle = style.color;
    ctx.lineWidth = style.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`fixed inset-0 z-40 ${
          isActive
            ? 'pointer-events-auto cursor-crosshair touch-none'
            : 'pointer-events-none'
        }`}
        aria-hidden={!isActive}
      />

      {isActive && (
        <div
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 shadow-xl"
          role="toolbar"
          aria-label="Strumenti penna LIM"
        >
          <button
            type="button"
            onClick={() => setTool('red')}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tool === 'red'
                ? 'border-red-600 bg-red-50 text-red-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Pen className="h-4 w-4 text-red-600" aria-hidden="true" />
            <span>Rosso</span>
          </button>

          <button
            type="button"
            onClick={() => setTool('blue')}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tool === 'blue'
                ? 'border-blue-600 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Pen className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>Blu</span>
          </button>

          <button
            type="button"
            onClick={() => setTool('highlight')}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tool === 'highlight'
                ? 'border-amber-500 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Highlighter className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>Evidenzia</span>
          </button>

          <div className="h-6 w-px bg-slate-200 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={clearCanvas}
            disabled={!hasStrokes}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap ${
              hasStrokes
                ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 cursor-pointer'
                : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Eraser className="h-4 w-4" aria-hidden="true" />
            <span>Pulisci</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Fatto</span>
          </button>
        </div>
      )}
    </>
  );
};
