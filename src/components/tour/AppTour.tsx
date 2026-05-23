import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTour } from '../../context/TourContext';
import { Button } from '../ui/Button';

export const AppTour: React.FC = () => {
  const { isActive, currentStep, steps, endTour, nextStep, prevStep } = useTour();
  const [rect, setRect] = useState<DOMRect | null>(null);

  const step = steps[currentStep];

  useEffect(() => {
    if (!isActive || !step) {
      setRect(null);
      return;
    }

    const update = () => {
      const el = document.querySelector(step.target);
      if (el) {
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        setRect(el.getBoundingClientRect());
      } else {
        setRect(null);
      }
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    const id = setInterval(update, 300);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      clearInterval(id);
    };
  }, [isActive, step, currentStep]);

  if (!isActive || !step) return null;

  const tooltipStyle: React.CSSProperties = rect
    ? {
        position: 'fixed',
        top: Math.min(rect.bottom + 12, window.innerHeight - 200),
        left: Math.min(Math.max(rect.left, 16), window.innerWidth - 320),
        maxWidth: 300,
        zIndex: 10001,
      }
    : {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        maxWidth: 300,
        zIndex: 10001,
      };

  return createPortal(
    <>
      <div className="fixed inset-0 bg-black/50 z-[10000]" onClick={endTour} aria-hidden />
      {rect && (
        <div
          className="fixed rounded-xl ring-4 ring-primary-400 ring-offset-2 z-[10000] pointer-events-none transition-all duration-300"
          style={{
            top: rect.top - 4,
            left: rect.left - 4,
            width: rect.width + 8,
            height: rect.height + 8,
          }}
        />
      )}
      <div
        className="rounded-2xl bg-white shadow-xl border border-slate-200 p-5 animate-fade-in"
        style={tooltipStyle}
        role="dialog"
        aria-labelledby="tour-title"
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 id="tour-title" className="text-base font-bold text-slate-900">
            {step.title}
          </h3>
          <button
            type="button"
            onClick={endTour}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Close tour"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{step.content}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {currentStep + 1} / {steps.length}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={prevStep} disabled={currentStep === 0}>
              <ChevronLeft size={16} />
            </Button>
            <Button size="sm" onClick={nextStep} rightIcon={<ChevronRight size={16} />}>
              {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
};
