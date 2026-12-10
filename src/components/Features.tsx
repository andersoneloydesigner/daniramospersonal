import { motion } from 'motion/react';
import { Button } from './Button';

const features = [
  {
    number: '01',
    title: 'Plano de Treino Individualizado',
    description:
      'Nada de treinos genéricos. Você terá um planejamento desenhado do zero para os seus objetivos, respeitando suas articulações, limitações e o tempo que você tem disponível.',
  },
  {
    number: '02',
    title: 'Suporte Próximo via WhatsApp',
    description:
      'Dúvidas sobre um exercício? Sentiu algum desconforto? Eu estou a um clique de distância. Você nunca estará sozinho na sua jornada; o suporte é direto comigo.',
  },
  {
    number: '03',
    title: 'Avaliação Mensal de Resultados',
    description:
      'Não trabalhamos no escuro. Todos os meses analisamos sua evolução (seja física, de mobilidade ou de resistência) para ajustar a estratégia e manter você motivado.',
  },
  {
    number: '04',
    title: 'Foco Total em Segurança',
    description:
      'Minha prioridade é sua integridade física. Cada exercício é escolhido para fortalecer seu corpo sem causar lesões, ideal para quem está recomeçando ou tem condições específicas de saúde.',
  },
];

export function Features() {
  return (
    <section id="servicos" className="scroll-mt-24 py-20 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 leading-tight text-black">
              O que está incluso no seu acompanhamento
            </h2>
            <p className="text-black/65 text-base sm:text-lg mb-8 leading-relaxed">
              Mais do que um treino, uma estrutura completa para você chegar onde deseja.
            </p>
            <Button
              variant="primary"
              className="mb-10 md:mb-12"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Entrar em contato agora
            </Button>

            <div className="aspect-square rounded-3xl overflow-hidden border border-black/10">
              <img
                src="/images/features_bg.jpg"
                alt="Treino personalizado com foco em segurança e bem-estar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <div className="space-y-8 sm:space-y-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="flex gap-5 sm:gap-6"
              >
                <div className="text-primary font-display text-lg font-bold shrink-0">
                  {feature.number}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-black">{feature.title}</h3>
                  <p className="text-black/65 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
