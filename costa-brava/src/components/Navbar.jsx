import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from './Icons';

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#suites', label: 'Suites' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#journal', label: 'Journal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-4 left-4 right-4 z-50 flex justify-center"
    >
      <nav
        className={`w-full max-w-6xl flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg' : 'bg-white/30 backdrop-blur-md border border-white/30'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 cursor-pointer group">
          <span className="font-display italic text-xl text-ocean-700 tracking-tight">
            Costa Brava
          </span>
          <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] text-ocean-400 border-l border-ocean-300 pl-2 group-hover:text-ember-500 transition-colors">
            El Salvador
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm text-ocean-600 hover:text-ocean-700 transition-colors duration-200 cursor-pointer group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-ember-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#reserve" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 text-sm">
            Reserve
            <Icon name="arrow" className="w-4 h-4" />
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center cursor-pointer text-ocean-700"
          >
            <Icon name={open ? 'close' : 'menu'} className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-20 left-0 right-0 glass rounded-3xl p-6 mx-2"
          >
            <ul className="flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-base text-ocean-700 hover:text-ember-500 cursor-pointer transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#reserve" onClick={() => setOpen(false)} className="btn-primary w-full mt-2">
                  Reserve a Stay
                  <Icon name="arrow" className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
