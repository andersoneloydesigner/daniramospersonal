import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonial() {
  return (
    <section className="py-20 md:py-24 bg-secondary relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-left"
        >
          <div className="flex justify-start gap-1 text-yellow-500 mb-8" aria-label="Avaliação 5 de 5 estrelas">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
            ))}
          </div>

          <blockquote className="font-display text-2xl md:text-4xl font-normal leading-snug mb-10 md:mb-12 text-black italic">
            "Depois de anos tentando dietas e academias onde eu me sentia perdida, finalmente encontrei o suporte da Dani. Ela respeitou meu ritmo e hoje me sinto forte e confiante novamente. É muito mais que um treino, é cuidado de verdade."
          </blockquote>

          <div className="flex items-center gap-4">
            <img
              src="/images/avatar_45.jpg"
              alt="Mariana Silva"
              className="w-16 h-16 rounded-full border-2 border-primary object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="font-semibold text-lg text-black">Mariana Silva</div>
              <div className="text-sm text-black/65">Consultoria Online — Janeiro 2026</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
