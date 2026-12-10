import { motion, useMotionValue, animate, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const stats = [
  {
    value: 100,
    prefix: '+',
    suffix: '',
    label: 'Vidas Transformadas',
    description: 'Entre consultoria online e presencial, com foco em resultados reais.',
  },
  {
    value: 98,
    prefix: '',
    suffix: '%',
    label: 'Taxa de Fidelidade',
    description: 'Alunos que se sentem seguros e mantêm a constância nos treinos.',
  },
  {
    value: 16,
    prefix: '+',
    suffix: '',
    label: 'Anos de Experiência',
    description: 'Formada pela Unisul, transformando vidas através do movimento seguro.',
  },
  {
    value: 100,
    prefix: '',
    suffix: '%',
    label: 'Personalizado',
    description: 'Treinos desenhados do zero para o seu corpo, sem métodos genéricos.',
  },
];

function Counter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 1,
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, count, value]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-black/5">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="text-left"
            >
              <div className="font-display text-4xl md:text-5xl font-semibold text-black mb-2">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="font-semibold text-lg mb-2 text-black">{stat.label}</div>
              <p className="text-sm text-black/65 leading-relaxed max-w-[240px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
