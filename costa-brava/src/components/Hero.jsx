import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Icon } from './Icons';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 + i * 0.08 },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-sand-50">
      {/* Background image with parallax */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 -top-20 -bottom-20"
      >
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=80"
          alt="Aerial view of Pacific coastline at sunset with palm trees"
          className="w-full h-full object-cover"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-50/70 via-sand-50/40 to-sand-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-sand-50/85 via-sand-50/30 to-transparent" />
        <div className="absolute inset-0 bg-sand-50/15" />
      </motion.div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-ember-400/20 blur-3xl animate-drift"
        style={{ opacity }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-[28rem] h-[28rem] rounded-full bg-ocean-300/30 blur-3xl animate-drift"
        style={{ opacity, animationDelay: '-7s' }}
      />

      {/* Content */}
      <motion.div
        style={{ y: yText }}
        className="relative z-10 max-w-6xl mx-auto px-6 pt-40 pb-24 min-h-[100svh] flex flex-col justify-center"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="eyebrow mb-6"
        >
          <span className="w-8 h-px bg-ember-500" />
          A Boutique Retreat · El Zonte, El Salvador
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.03em] text-ocean-700 max-w-5xl"
        >
          Where the <em className="text-gradient not-italic font-medium">Pacific</em>
          <br />
          meets the <span className="italic font-light">land of volcanoes.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-8 max-w-xl text-lg text-ocean-500 leading-relaxed"
        >
          Twelve hand-crafted suites perched above black-sand surf breaks.
          A quiet sanctuary shaped by the rhythm of the tide, the warmth of
          Salvadoran hospitality, and the slow ritual of arrival.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#reserve" className="btn-primary">
            Reserve Your Stay
            <Icon name="arrow" className="w-4 h-4" />
          </a>
          <a href="#story" className="btn-ghost">
            Discover Costa Brava
          </a>
        </motion.div>

        {/* Floating booking summary */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
          className="mt-16 hidden md:grid grid-cols-3 gap-px max-w-2xl rounded-3xl overflow-hidden glass"
        >
          {[
            { k: '12', l: 'Suites & Villas' },
            { k: '180m', l: 'To the Surf' },
            { k: '4.9★', l: 'Guest Rating' },
          ].map((s) => (
            <div key={s.l} className="px-6 py-5 bg-white/10">
              <div className="font-display text-3xl text-ocean-700">{s.k}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-ocean-500 mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ocean-500"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon name="arrowDown" className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
