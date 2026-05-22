import { motion } from 'framer-motion';
import { Icon } from './Icons';

const cols = [
  {
    title: 'Visit',
    items: ['Suites & Villas', 'Experiences', 'Dining & Bar', 'Spa & Wellness'],
  },
  {
    title: 'Property',
    items: ['Our Story', 'Sustainability', 'Press & Awards', 'Journal'],
  },
  {
    title: 'Plan',
    items: ['Arrival Guide', 'Weather & Surf', 'Gallery', 'FAQ'],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-ocean-700 text-sand-50 pt-24 pb-10 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] rounded-full bg-ember-500/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="grid lg:grid-cols-12 gap-12 pb-20 border-b border-white/10"
        >
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-display italic text-3xl text-sand-50">Costa Brava</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-sand-200/60">
                Hotel · El Salvador
              </span>
            </div>
            <p className="mt-6 text-sand-200/80 leading-relaxed max-w-md">
              Calle El Tunco, Km 42 · La Libertad · El Salvador, C.A.
              <br />A 50-minute drive from San Salvador International (SAL).
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="mailto:hola@costabrava.sv" className="inline-flex items-center gap-2 text-sm text-sand-200 hover:text-ember-400 transition-colors cursor-pointer group">
                <Icon name="mail" className="w-4 h-4" />
                hola@costabrava.sv
                <Icon name="arrow" className="w-3 h-3 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
              <a href="tel:+50321234567" className="inline-flex items-center gap-2 text-sm text-sand-200 hover:text-ember-400 transition-colors cursor-pointer">
                <Icon name="phone" className="w-4 h-4" />
                +503 2123 4567
              </a>
            </div>

            <div className="mt-10 flex gap-3">
              <SocialIcon name="instagram" href="https://instagram.com" label="Instagram" />
              <SocialIcon name="mail" href="mailto:hola@costabrava.sv" label="Email" />
              <SocialIcon name="map" href="#" label="Map" />
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h4 className="text-[10px] uppercase tracking-[0.25em] text-sand-200/60 mb-5">
                {c.title}
              </h4>
              <ul className="space-y-3">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-sand-200/90 hover:text-ember-400 transition-colors duration-200 cursor-pointer">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1" />
        </motion.div>

        {/* Massive wordmark */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="py-12 text-center"
        >
          <div className="font-display italic text-[clamp(4rem,14vw,12rem)] leading-none tracking-tighter bg-gradient-to-b from-sand-50/90 to-sand-50/10 bg-clip-text text-transparent">
            Costa Brava
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-xs text-sand-200/60">
          <p>© 2026 Costa Brava Hotel · All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-sand-50 transition-colors cursor-pointer">Privacy</a>
            <a href="#" className="hover:text-sand-50 transition-colors cursor-pointer">Terms</a>
            <a href="#" className="hover:text-sand-50 transition-colors cursor-pointer">Press kit</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name, href, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-sand-200 hover:text-ember-400 hover:scale-105 transition-all duration-300 cursor-pointer"
    >
      <Icon name={name} className="w-4 h-4" />
    </a>
  );
}
