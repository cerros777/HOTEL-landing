import { motion } from 'framer-motion';
import { useState } from 'react';
import { Icon } from './Icons';

const suites = [
  {
    name: 'Ocean Casita',
    tag: 'From $320 / night',
    size: '45 m²',
    sleeps: '2 guests',
    img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80',
    blurb:
      'A whitewashed retreat with a private terrace facing the break. Linen, terracotta, and the sound of waves.',
    features: ['Private terrace', 'Outdoor shower', 'King bed', 'Ocean view'],
  },
  {
    name: 'Volcán Suite',
    tag: 'From $480 / night',
    size: '68 m²',
    sleeps: '2 guests',
    img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80',
    blurb:
      'A two-story cliffside hideaway with a soaking tub overlooking the cove. The most private corner of the property.',
    features: ['Private plunge pool', 'Soaking tub', 'Sitting room', 'Sunrise & sunset views'],
  },
  {
    name: 'Pacific Villa',
    tag: 'From $890 / night',
    size: '120 m²',
    sleeps: '4 guests',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
    blurb:
      'A standalone villa with two bedrooms, a kitchenette, and an infinity edge that disappears into the horizon.',
    features: ['Two bedrooms', 'Private infinity pool', 'Outdoor kitchen', 'Direct beach path'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: i * 0.1 },
  }),
};

export default function Suites() {
  const [active, setActive] = useState(0);

  return (
    <section id="suites" className="relative py-32 px-6 bg-gradient-to-b from-sand-50 to-sand-100/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="eyebrow justify-center mb-5">
            <span className="w-8 h-px bg-ember-500" />
            The Suites
            <span className="w-8 h-px bg-ember-500" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight">
            Twelve rooms.<br />
            <em className="text-gradient not-italic font-normal">No two alike.</em>
          </h2>
          <p className="mt-6 text-ocean-500 leading-relaxed">
            Each suite is composed around a single feature of the landscape —
            a fig tree, a tidal pool, the silhouette of a distant volcano.
          </p>
        </motion.div>

        {/* Featured suite (large card) */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-8 mb-12"
        >
          <div className="lg:col-span-7 relative aspect-[16/11] rounded-[2rem] overflow-hidden group">
            <motion.img
              key={suites[active].img}
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
              src={suites[active].img}
              alt={`${suites[active].name} — boutique hotel suite interior`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-700/30 via-transparent to-transparent" />
            <div className="absolute top-6 left-6 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-ocean-700">
              {suites[active].tag}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-4xl md:text-5xl text-ocean-700 leading-tight">
                {suites[active].name}
              </h3>
              <div className="mt-3 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-ocean-400">
                <span>{suites[active].size}</span>
                <span className="w-1 h-1 rounded-full bg-ocean-300" />
                <span>{suites[active].sleeps}</span>
              </div>
              <p className="mt-6 text-ocean-500 leading-relaxed">{suites[active].blurb}</p>

              <ul className="mt-8 grid grid-cols-2 gap-3">
                {suites[active].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ocean-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex gap-3">
              <a href="#reserve" className="btn-primary">
                Reserve
                <Icon name="arrow" className="w-4 h-4" />
              </a>
              <button className="btn-ghost">View Details</button>
            </div>
          </div>
        </motion.div>

        {/* Selector strip */}
        <div className="grid grid-cols-3 gap-3 md:gap-5">
          {suites.map((s, i) => (
            <motion.button
              key={s.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              onClick={() => setActive(i)}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${
                active === i ? 'ring-2 ring-ember-500 ring-offset-4 ring-offset-sand-50' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img src={s.img} alt={s.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-700/80 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-left">
                <div className="font-display text-white text-base md:text-lg">{s.name}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/70 mt-0.5">{s.tag}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
