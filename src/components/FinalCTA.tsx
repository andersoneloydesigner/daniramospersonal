import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const interestOptions = [
  'Consultoria Online',
  'Consultoria Presencial',
  'Avaliação física antropométrica completa',
];

interface FinalCTAProps {
  selectedPlan?: string | null;
  onSelectPlan?: (plan: string | null) => void;
}

export function FinalCTA({ selectedPlan = null, onSelectPlan }: FinalCTAProps) {
  const shouldReduceMotion = useReducedMotion();

  const message = selectedPlan
    ? `Olá Dani! Vi seu site e tenho interesse em saber mais sobre: ${selectedPlan}.`
    : 'Olá Dani! Vi seu site e gostaria de conversar sobre o acompanhamento personalizado.';

  const whatsappUrl = `https://wa.me/5548996119892?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="contato"
      className="scroll-mt-24 py-24 md:py-32 bg-[#121212] relative overflow-hidden"
    >
      {/* Background Glow with Animation */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.7, 0.4],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-soft/30 blur-[120px] rounded-full z-0 pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-white/65 font-bold tracking-widest uppercase text-xs mb-4 block">
            Contato
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold mb-6 md:mb-8 leading-tight text-white">
            Sua jornada para uma vida mais saudável e segura começa aqui.
          </h2>
          <p className="text-white/75 text-base sm:text-lg mb-8 leading-relaxed">
            Estou pronta para ajudar você a alcançar seus objetivos com um acompanhamento humano e especializado. Escolha seu interesse ou chame direto no WhatsApp:
          </p>

          {/* Optional quick plan selector to pre-fill WhatsApp message */}
          <div
            role="group"
            aria-label="Selecionar assunto para a conversa no WhatsApp"
            className="flex flex-wrap justify-center gap-2.5 mb-10"
          >
            {interestOptions.map((option) => {
              const isSelected = selectedPlan === option;
              const shortLabel =
                option === 'Avaliação física antropométrica completa'
                  ? 'Avaliação Física'
                  : option;

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectPlan?.(isSelected ? null : option)}
                  className={cn(
                    'min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]',
                    isSelected
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-white/5 text-white/85 border-white/15 hover:bg-white/10 hover:border-white/30'
                  )}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full font-semibold leading-none whitespace-nowrap select-none transition-all duration-200 cursor-pointer bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-md min-h-[54px] px-8 py-4 text-[15px] sm:text-base w-full sm:w-auto sm:min-w-[280px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
