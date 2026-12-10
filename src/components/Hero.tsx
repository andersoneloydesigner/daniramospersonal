import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from './Button';
import { Star } from 'lucide-react';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {
        // Autoplay fallback handled by poster image
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-start justify-center pt-20 overflow-hidden bg-[#121212]">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-treadmill-poster.jpg"
          className="w-full h-full object-cover object-[70%_center] md:object-center"
        >
          <source src="/videos/hero-treadmill.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24 relative z-10 w-full py-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="flex -space-x-3 shrink-0">
              <img
                src="/images/avatar_32.jpg"
                alt="Aluna da consultoria"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src="/images/avatar_45.jpg"
                alt="Aluna da consultoria"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-white/95 font-normal mb-1">
                Método aprovado por mais de 100 alunos
              </span>
              <div className="flex gap-0.5 text-yellow-400" aria-label="Avaliação 5 de 5 estrelas">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-light leading-[1.12] mb-12 md:mb-16 tracking-tight text-white">
            Recupere sua <span className="font-extrabold">saúde e autoestima</span> com um acompanhamento que <span className="font-extrabold">respeite seu ritmo.</span>
          </h1>

          <div className="flex">
            <Button
              size="lg"
              className="focus-visible:ring-offset-[#121212]"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Começar a mudar minha vida
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
