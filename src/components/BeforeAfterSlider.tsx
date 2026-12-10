import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate, useReducedMotion } from 'motion/react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [isResizing, setIsResizing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [ariaPos, setAriaPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const sliderPos = useMotionValue(50);
  const springPos = useSpring(sliderPos, { stiffness: 300, damping: 30 });

  const clipPath = useTransform(springPos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const leftPos = useTransform(springPos, (v) => `${v}%`);

  const setPosition = (percent: number) => {
    const clamped = Math.min(Math.max(percent, 0), 100);
    sliderPos.set(clamped);
    setAriaPos(Math.round(clamped));
    if (!hasInteracted) setHasInteracted(true);
  };

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(x);
  };

  const onStart = (clientX?: number) => {
    setIsResizing(true);
    setHasInteracted(true);
    if (typeof clientX === 'number') {
      handleMove(clientX);
    }
  };

  const onEnd = () => setIsResizing(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition(sliderPos.get() - 5);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition(sliderPos.get() + 5);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  useEffect(() => {
    if (shouldReduceMotion || hasInteracted) return;

    let animation: ReturnType<typeof animate> | undefined;

    const timeout = setTimeout(() => {
      if (!hasInteracted) {
        animation = animate(sliderPos, [50, 35, 65, 50], {
          duration: 3,
          repeat: Infinity,
          repeatDelay: 1,
          ease: 'easeInOut',
        });
      }
    }, 1800);

    return () => {
      clearTimeout(timeout);
      if (animation) animation.stop();
    };
  }, [hasInteracted, sliderPos, shouldReduceMotion]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isResizing) handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isResizing && e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isResizing]);

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Comparador de transformação Antes e Depois. Arraste ou use as setas do teclado para comparar."
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={ariaPos}
      onKeyDown={handleKeyDown}
      className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-black/10 cursor-ew-resize select-none touch-pan-y group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      onMouseDown={(e) => onStart(e.clientX)}
      onTouchStart={(e) => onStart(e.touches[0]?.clientX)}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt="Resultado Depois — Semana 12"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />

      {/* Before Image (Overlay) */}
      <motion.div
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ clipPath }}
      >
        <img
          src={beforeImage}
          alt="Resultado Antes — Semana 01"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Subtle interaction cue */}
      {!hasInteracted && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 pointer-events-none z-20">
          <div className="bg-black/75 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 text-xs font-medium text-white whitespace-nowrap shadow-md">
            Arraste para comparar
          </div>
        </div>
      )}

      {/* Slider Handle */}
      <motion.div
        className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center z-10 touch-none"
        style={{ left: leftPos }}
      >
        <motion.div
          animate={
            !hasInteracted && !shouldReduceMotion
              ? {
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    '0 0 0px rgba(209, 61, 126, 0)',
                    '0 0 20px rgba(209, 61, 126, 0.5)',
                    '0 0 0px rgba(209, 61, 126, 0)',
                  ],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-11 h-11 bg-white rounded-full shadow-xl flex items-center justify-center -translate-x-1/2 cursor-grab active:cursor-grabbing touch-none"
        >
          <div className="flex gap-1.5" aria-hidden="true">
            <div className="w-0.5 h-4 bg-black/40 rounded-full" />
            <div className="w-0.5 h-4 bg-black/40 rounded-full" />
          </div>
        </motion.div>
      </motion.div>

      {/* Labels */}
      <div className="absolute bottom-5 left-5 pointer-events-none z-20">
        <div className="bg-black/75 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15">
          <div className="text-xs uppercase tracking-wider text-white/80 mb-0.5">Antes</div>
          <div className="text-xs font-bold text-white">Semana 01</div>
        </div>
      </div>
      <div className="absolute bottom-5 right-5 pointer-events-none z-20">
        <div className="bg-primary/95 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 text-right">
          <div className="text-xs uppercase tracking-wider text-white/90 mb-0.5">Depois</div>
          <div className="text-xs font-bold text-white">Semana 12</div>
        </div>
      </div>
    </div>
  );
}
