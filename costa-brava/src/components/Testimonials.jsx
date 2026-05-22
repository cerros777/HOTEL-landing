import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Icon } from './Icons';

const testimonials = [
  {
    quote:
      'A property that gets every detail right and somehow still feels effortless. The kind of place you book once and start planning your return on the flight home.',
    name: 'Léa Marchetti',
    role: 'Condé Nast Traveler',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'We came for the surf and stayed for the food. Every meal was a love letter to El Salvador — and the suite felt like our own private wing of the coastline.',
    name: 'Daniel & Mei Okoye',
    role: 'Guests, March 2026',
    img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'I have stayed in twelve-room hotels from Tulum to Tofino. Costa Brava is in a different category. The hospitality is rooted, the design is quiet, the place is real.',
    name: 'Camille Roux',
    role: 'Architectural Digest',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
];

const press = ['Condé Nast', 'Architectural Digest', 'Travel + Leisure', 'Monocle', 'The New York Times'];

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative py-32 px-6 bg-sand-100/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="eyebrow justify-center mb-5">
            <span className="w-8 h-px bg-ember-500" />
            Guest Voices
            <span className="w-8 h-px bg-ember-500" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight">
            <em className="not-italic font-normal text-gradient">In their words.</em>
          </h2>
        </div>

        <div className="relative min-h-[280px]">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={false}
              animate={{
                opacity: i === idx ? 1 : 0,
                y: i === idx ? 0 : 20,
                pointerEvents: i === idx ? 'auto' : 'none',
              }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute inset-0 flex flex-col items-center text-center px-4"
            >
              <div className="text-ember-500 mb-6">
                <Icon name="quote" className="w-10 h-10" strokeWidth={1.25} />
              </div>
              <blockquote className="font-display text-2xl md:text-3xl leading-[1.4] text-ocean-700 italic max-w-3xl">
                "{t.quote}"
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                <div className="text-left">
                  <div className="text-sm font-medium text-ocean-700">{t.name}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-ocean-400 mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                i === idx ? 'w-10 bg-ocean-700' : 'w-1.5 bg-ocean-300 hover:bg-ocean-400'
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-24"
        >
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-ocean-400 mb-8">
            As featured in
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4">
            {press.map((p) => (
              <span
                key={p}
                className="font-display italic text-lg md:text-xl text-ocean-400 hover:text-ocean-600 transition-colors cursor-default"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
