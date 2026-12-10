import { motion } from 'motion/react';
import { Button } from './Button';

const steps = [
  {
    number: '01',
    title: 'Entendendo o seu corpo',
    description:
      'Antes de qualquer movimento, eu preciso conhecer você. Realizamos uma avaliação detalhada para entender seu histórico de saúde, dores, limitações e, claro, seus objetivos reais.',
  },
  {
    number: '02',
    title: 'Plano personalizado',
    description:
      'Com base na nossa conversa, eu desenho seu cronograma de treinos — seja para as aulas presenciais ou para a consultoria online. Nada de treinos prontos de internet. Tudo é pensado para o seu tipo de corpo e para a rotina que você realmente consegue cumprir.',
  },
  {
    number: '03',
    title: 'Acompanhamento e ajuste',
    description:
      'O treino é apenas o começo. Estarei ao seu lado com suporte via WhatsApp e avaliações mensais para ajustar o que for necessário. Se algo estiver difícil ou desconfortável, nós mudamos na hora.',
  },
];

export function Process() {
  return (
    <section className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-white">
              O seu caminho para uma vida mais ativa
            </h2>
            <p className="text-white/75 text-base sm:text-lg mb-8 max-w-md leading-relaxed">
              Três passos simples para começar sua transformação com segurança.
            </p>
            <Button
              variant="primary"
              className="bg-primary hover:bg-primary/90 focus-visible:ring-offset-[#121212]"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Começar a mudar minha vida
            </Button>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#242424] border border-white/10 p-6 sm:p-8 rounded-3xl group hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="text-white/70 font-display text-sm font-bold mb-3">
                  Passo {step.number}:
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-primary-soft transition-colors text-white">
                  {step.title}
                </h3>
                <p className="text-white/80 leading-relaxed text-sm sm:text-base">{step.description}</p>
              </motion.div>
            ))}

            {/* Image card in the grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-video rounded-3xl overflow-hidden border border-white/10 relative group"
            >
              <img
                src="/images/process_training.jpg"
                alt="Aluna realizando treino focado na academia"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
