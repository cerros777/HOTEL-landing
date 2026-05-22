import { motion } from 'framer-motion';
import { useState } from 'react';
import { Icon } from './Icons';

export default function Reserve() {
  const [guests, setGuests] = useState(2);

  return (
    <section id="reserve" className="relative py-32 px-6 overflow-hidden bg-sand-50">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80"
          alt="Long beach at golden hour"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-50 via-sand-50/30 to-sand-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-sand-50/80 via-transparent to-sand-50/80" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="eyebrow justify-center mb-5">
            <span className="w-8 h-px bg-ember-500" />
            Reserve a Stay
            <span className="w-8 h-px bg-ember-500" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl leading-[1.0] tracking-tight">
            Begin your<br />
            <em className="text-gradient not-italic font-normal">slow week.</em>
          </h2>
          <p className="mt-6 text-ocean-500 leading-relaxed max-w-xl mx-auto">
            Two-night minimum. Suites are limited; we do not over-book.
            Our concierge will be in touch within 12 hours to confirm availability.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          onSubmit={(e) => e.preventDefault()}
          className="glass rounded-[2rem] p-6 md:p-8 max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ocean-200/50 rounded-2xl overflow-hidden">
            <Field label="Arrival" type="date" name="arrival" />
            <Field label="Departure" type="date" name="departure" />
            <div className="bg-white/70 p-5">
              <label htmlFor="suite" className="block text-[10px] uppercase tracking-[0.2em] text-ocean-400 mb-2">
                Suite Type
              </label>
              <select
                id="suite"
                name="suite"
                className="w-full bg-transparent text-ocean-700 font-display text-lg outline-none cursor-pointer"
              >
                <option>Ocean Casita</option>
                <option>Volcán Suite</option>
                <option>Pacific Villa</option>
                <option>Surprise me</option>
              </select>
            </div>
            <div className="bg-white/70 p-5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-ocean-400 mb-2">
                Guests
              </label>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Fewer guests"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-8 h-8 rounded-full border border-ocean-300 flex items-center justify-center text-ocean-500 hover:border-ember-500 hover:text-ember-500 cursor-pointer transition-colors"
                >
                  <Icon name="minus" className="w-3 h-3" strokeWidth={2} />
                </button>
                <span className="font-display text-lg text-ocean-700">{guests}</span>
                <button
                  type="button"
                  aria-label="More guests"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  className="w-8 h-8 rounded-full border border-ocean-300 flex items-center justify-center text-ocean-500 hover:border-ember-500 hover:text-ember-500 cursor-pointer transition-colors"
                >
                  <Icon name="plus" className="w-3 h-3" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-px bg-ocean-200/50 rounded-2xl overflow-hidden">
            <div className="bg-white/70 p-5">
              <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] text-ocean-400 mb-2">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Maria Sosa"
                className="w-full bg-transparent text-ocean-700 placeholder-ocean-300 font-display text-lg outline-none"
              />
            </div>
            <div className="bg-white/70 p-5">
              <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] text-ocean-400 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@elsewhere.com"
                className="w-full bg-transparent text-ocean-700 placeholder-ocean-300 font-display text-lg outline-none"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ocean-500/70 max-w-md">
              By submitting you agree to our gentle cancellation policy.
              No spam, ever — only a single, considered reply.
            </p>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Request Reservation
              <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, type, name }) {
  return (
    <div className="bg-white/70 p-5">
      <label htmlFor={name} className="block text-[10px] uppercase tracking-[0.2em] text-ocean-400 mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full bg-transparent text-ocean-700 font-display text-lg outline-none cursor-pointer"
      />
    </div>
  );
}
