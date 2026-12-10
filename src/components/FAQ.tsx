import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { Button } from './Button';

const faqs = [
  {
    question: 'Nunca treinei ou estou parado há muito tempo. Posso começar?',
    answer:
      'Com certeza! Meus programas são adaptados para o seu nível atual. Começaremos com exercícios fundamentais para garantir que você aprenda a técnica correta e evolua com segurança, sem pressa.',
  },
  {
    question: 'Tenho problemas de coluna ou articulações. É seguro?',
    answer:
      'Sim, desde que tenhamos a liberação do seu médico. Na avaliação inicial, analisamos suas limitações e eu desenho o treino focando em fortalecer as áreas necessárias e evitar movimentos que possam causar dor ou lesão.',
  },
  {
    question: 'Como funciona o suporte via WhatsApp?',
    answer:
      'Você terá um canal direto comigo. Pode enviar vídeos dos seus exercícios para correção técnica, tirar dúvidas sobre a rotina ou pedir ajustes no plano. Respondo em horário comercial com toda a atenção que você precisa.',
  },
  {
    question: 'Preciso de equipamentos caros para a consultoria online?',
    answer:
      'Não necessariamente. Posso montar seu treino para ser feito na academia (usando o que tem lá) ou em casa, usando apenas o peso do corpo ou acessórios simples como elásticos e halteres pequenos.',
  },
  {
    question: 'Como são feitas as avaliações mensais?',
    answer:
      'Na consultoria online, usamos fotos, medidas e o seu feedback sobre o desempenho nos treinos. No presencial, fazemos uma reavaliação física completa para comparar os resultados e traçar os próximos passos.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span className="text-black/60 font-bold tracking-widest uppercase text-xs mb-4 block">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-black">
              Perguntas Frequentes
            </h2>
            <p className="text-black/65 text-base sm:text-lg mb-8 max-w-md leading-relaxed">
              Tire suas dúvidas sobre como funciona o acompanhamento.
            </p>
            <Button
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Tirar mais dúvidas
            </Button>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div key={faq.question} className="border-b border-black/10 last:border-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                  >
                    <span className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors text-black">
                      {faq.question}
                    </span>
                    <div
                      className="bg-black/5 rounded-full w-10 h-10 flex items-center justify-center shrink-0 group-hover:bg-black/10 transition-colors"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-black" />
                      ) : (
                        <Plus className="w-4 h-4 text-black" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-black/70 leading-relaxed text-sm sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
