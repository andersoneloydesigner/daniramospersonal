import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export function Results() {
  return (
    <section id="resultados" className="scroll-mt-24 py-20 md:py-24 bg-secondary">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-black/60 font-bold tracking-widest uppercase text-xs mb-4 block">
              Resultados
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 md:mb-8 leading-tight text-black">
              Transformações que você pode ver
            </h2>
            <p className="text-black/70 text-base sm:text-lg mb-10 md:mb-12 leading-relaxed">
              Cada história de sucesso é única. Meus programas são desenhados para te ajudar a se mover melhor, sentir-se mais forte e ter um progresso constante, longe dos extremos, do burnout ou de fórmulas mágicas de emagrecimento rápido.
            </p>

            <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/images/avatar_32.jpg"
                  alt="Joana Silveira"
                  className="w-12 h-12 rounded-full border-2 border-primary object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold text-black">Joana Silveira</div>
                  <div className="text-xs text-black/65">Consultoria Online — 12 Semanas</div>
                </div>
              </div>
              <div className="flex gap-0.5 text-yellow-500 mb-4" aria-label="Avaliação 5 de 5 estrelas">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-black/75 italic leading-relaxed text-sm sm:text-base">
                "Eu costumava me sentir exausta e frustrada, não importa o quanto eu tentasse. A Dani me ajudou a me reconectar com o meu corpo e reconstruir minha força respeitando meu tempo, sem me esgotar. Pela primeira vez na vida, eu realmente gosto de me exercitar de novo — e as mudanças não foram apenas físicas, foram mentais também."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <BeforeAfterSlider
              beforeImage="/images/antes_v2.jpg"
              afterImage="/images/depois.jpg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
