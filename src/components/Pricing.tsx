import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/src/lib/utils';

const plans = [
  {
    name: 'Consultoria Online',
    price: 'R$ 200',
    period: '/mês',
    description: 'O acompanhamento profissional onde você estiver.',
    features: [
      'Planejamento de acordo com suas restrições, necessidades e objetivos',
      'Vídeos demonstrativos de cada exercício',
      'Suporte direto via WhatsApp para dúvidas',
      'Histórico de treinos com acompanhamento e suporte',
      'Ideal para: Quem já treina ou quer liberdade de horário.',
    ],
    cta: 'Entrar neste Plano',
    highlight: false,
  },
  {
    name: 'Consultoria Presencial',
    price: 'R$ 640',
    period: '/mês',
    description: 'Atenção total e correção em tempo real.',
    features: [
      'Acompanhamento presencial individualizado',
      'Inclui uma avaliação física antropométrica completa',
      'Correção imediata de postura e carga',
      'Motivação constante ao seu lado',
      'Ideal para: Idosos, iniciantes ou quem busca máxima performance.',
    ],
    cta: 'Entrar neste Plano',
    highlight: true,
  },
  {
    name: 'Avaliação física antropométrica completa',
    price: 'R$ 100',
    period: '/avaliação',
    description: 'Entenda sua composição corporal e planeje seus próximos passos.',
    features: [
      'Acompanhar evolução em treinos ou dietas',
      'Avaliar composição corporal (gordura x massa magra)',
      'Identificar riscos à saúde',
      'Planejamento físico',
    ],
    cta: 'Agendar Avaliação',
    highlight: false,
  },
];

interface PricingProps {
  onSelectPlan?: (planName: string) => void;
}

export function Pricing({ onSelectPlan }: PricingProps) {
  const handleSelectPlan = (planName: string) => {
    onSelectPlan?.(planName);
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="planos" className="scroll-mt-24 py-20 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-black/60 font-bold tracking-widest uppercase text-xs mb-4 block">
            Para VOCÊ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold mb-6 text-black">
            Escolha o plano ideal para o seu momento
          </h2>
          <p className="text-black/65 max-w-2xl mx-auto text-base sm:text-lg">
            Sem taxas de adesão. Foco total nos seus resultados e na sua segurança.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                'relative p-6 sm:p-8 rounded-[2rem] border transition-all duration-300 flex flex-col',
                plan.highlight
                  ? 'bg-primary border-primary text-white lg:scale-105 z-10 shadow-xl'
                  : 'bg-secondary border-black/5 text-black hover:border-black/20'
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full whitespace-nowrap">
                  Mais Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
                {plan.highlight && (
                  <div className="text-xs uppercase tracking-wider text-white/90 mb-1">
                    A partir de
                  </div>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-semibold">{plan.price}</span>
                  <span className={cn('text-sm', plan.highlight ? 'text-white/90' : 'text-black/65')}>
                    {plan.period}
                  </span>
                </div>
                <p
                  className={cn(
                    'text-sm mt-4 leading-relaxed',
                    plan.highlight ? 'text-white/90' : 'text-black/65'
                  )}
                >
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                <div
                  className={cn(
                    'text-xs font-semibold uppercase tracking-wider',
                    plan.highlight ? 'text-white/85' : 'text-black/65'
                  )}
                >
                  O que está incluído?
                </div>
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-sm leading-snug">
                    <Check
                      className={cn(
                        'w-4 h-4 shrink-0 mt-0.5',
                        plan.highlight ? 'text-white' : 'text-primary'
                      )}
                      aria-hidden="true"
                    />
                    <span className={plan.highlight ? 'text-white/95' : 'text-black/80'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.highlight ? 'outline' : 'primary'}
                fullWidth
                className={cn(
                  plan.highlight
                    ? 'bg-white text-primary border-white hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-primary'
                    : ''
                )}
                onClick={() => handleSelectPlan(plan.name)}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
