import { motion } from 'motion/react';
import { Heart, Zap, Crown } from 'lucide-react';

const philosophy = [
  {
    icon: Heart,
    title: 'Sua Jornada, seu Ritmo',
  },
  {
    icon: Zap,
    title: 'Equilíbrio sobre extremos',
  },
  {
    icon: Crown,
    title: 'Hábitos que libertam',
  },
];

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 py-20 md:py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-black/10">
              <img
                src="/images/about_left.jpg"
                alt="Dani Ramos acompanhando aluna durante treino personalizado"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/15 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-black/60 font-bold tracking-widest uppercase text-xs mb-4 block">
              Sobre mim
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-8 text-black">
              Eu sou Dani Ramos
            </h2>

            <div className="space-y-5 text-black/75 leading-relaxed text-base sm:text-lg">
              <p>
                Minha história começou com um desafio pessoal: venci a obesidade infantil que me levou aos 106kg aos 12 anos. Aos 13, descobri o movimento em casa e, aos 14, pisei em uma academia pela primeira vez. Foi ali que me apaixonei por superar limites, desenvolvendo a força e a coordenação que mudariam minha vida para sempre.
              </p>
              <p>
                Aos 16 anos, minha missão já estava clara: eu queria cuidar da autoestima e da saúde das pessoas, mostrando que se exercitar é vida. Passei por todas as áreas, da reabilitação à avaliação física, me especializando intensamente para entender como o corpo humano pode ser reconstruído através do cuidado e do respeito.
              </p>
              <p>
                Hoje, com quase 17 anos de experiência, foco meu trabalho em grupos especiais, idosos e mulheres. Meu objetivo é provar que a saúde é muito mais acessível do que se imagina. Se eu consegui transformar minha realidade, qualquer pessoa também consegue, e eu estou aqui para guiar você em cada passo dessa jornada.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-black/10">
              <h3 className="font-semibold text-xl mb-5 text-black">Minha filosofia</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {philosophy.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-secondary border border-black/5 p-5 rounded-2xl text-left flex sm:flex-col items-center sm:items-start gap-4 sm:gap-3"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider leading-snug text-black">
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
