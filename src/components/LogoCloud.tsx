import { motion } from 'motion/react';

const logos = [
  { name: 'POWER GYM', subtitle: 'Fitness Center' },
  { name: 'PRATIQUE', subtitle: 'Academia & Fitness' },
  { name: 'RF', subtitle: 'Training Studio' },
];

export function LogoCloud() {
  const logoSet = [...logos, ...logos, ...logos, ...logos, ...logos, ...logos];
  
  return (
    <section className="py-12 bg-white border-b border-black/5 overflow-hidden w-full">
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            duration: 40, 
            ease: 'linear' 
          }}
          className="flex gap-16 items-center whitespace-nowrap"
        >
          {[...logoSet, ...logoSet].map((logo, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-black/[0.02] border border-black/5 opacity-40 hover:opacity-100 hover:border-primary/30 transition-all duration-300 shrink-0 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-display font-extrabold text-xs tracking-wider group-hover:bg-primary transition-colors">
                {logo.name.slice(0, 2)}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-lg tracking-wider text-black group-hover:text-primary transition-colors">
                  {logo.name}
                </span>
                <span className="text-[9px] uppercase tracking-widest text-black/40 font-medium">
                  {logo.subtitle}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
