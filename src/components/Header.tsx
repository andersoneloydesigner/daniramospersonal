import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Serviços', href: '#servicos' },
  { name: 'Planos', href: '#planos' },
  { name: 'Resultados', href: '#resultados' },
  { name: 'Contato', href: '#contato' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const link = navLinks.find((l) => l.href === `#${id}`);
          if (link) {
            setActiveSection(link.name);
          } else if (window.scrollY < 100) {
            setActiveSection('Home');
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      if (link.href.startsWith('#') && link.href.length > 1) {
        const element = document.getElementById(link.href.substring(1));
        if (element) observer.observe(element);
      }
    });

    const handleHomeActive = () => {
      if (window.scrollY < 100) {
        setActiveSection('Home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleHomeActive);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleHomeActive);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4',
        isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-black/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 lg:px-24 flex items-center justify-between gap-4">
        <a
          href="#"
          aria-label="Dani Ramos Personal Trainer - Ir para o topo"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        >
          <img
            src={isScrolled ? '/images/logo_horizontal.png' : '/images/logo_vertical.png'}
            alt="Dani Ramos Personal Trainer"
            className="h-[58px] w-auto transition-all duration-300"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-1 whitespace-nowrap',
                activeSection === link.name && link.name !== 'Home'
                  ? 'text-primary font-semibold'
                  : isScrolled
                    ? 'text-black/80'
                    : 'text-white/90'
              )}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            className="inline-flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary/90 min-h-[44px] px-6 text-sm font-semibold whitespace-nowrap transition-all duration-200 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Agendar conversa
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          className={cn(
            'md:hidden w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            isScrolled ? 'text-black hover:bg-black/5' : 'text-white hover:bg-white/10'
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-black/10 p-6 md:hidden shadow-xl"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-base font-medium transition-colors hover:text-primary py-2.5 px-3 rounded-xl',
                    activeSection === link.name && link.name !== 'Home'
                      ? 'text-primary bg-primary/5 font-semibold'
                      : 'text-black/80 hover:bg-black/5'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center w-full rounded-full bg-primary text-white hover:bg-primary/90 min-h-[50px] px-6 text-base font-semibold whitespace-nowrap transition-colors"
              >
                Agendar conversa
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
