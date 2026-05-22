import { motion } from 'framer-motion';
import { Icon } from './Icons';

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } },
};

const pillars = [
  {
    icon: 'wave',
    title: 'Of the Sea',
    body: 'Suites oriented to the swell. Open-air showers fed by harvested rainwater. Surfboards waiting at the door.',
  },
  {
    icon: 'mountain',
    title: 'Of the Land',
    body: 'A property carved into the cliffside between coffee plantations and the dormant cone of San Salvador.',
  },
  {
    icon: 'leaf',
    title: 'Of the People',
    body: 'Family-run since 2014. Every meal sourced within 40 kilometers. A staff drawn from our village.',
  },
];

export default function Story() {
  return (
    <section id="story" className="relative py-32 px-6 bg-sand-50 overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-[0.04] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start"
        >
          {/* Image column */}
          <motion.div variants={reveal} className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 border border-ember-400/40 rounded-full" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80"
                  alt="Open-air pavilion with linen drapes overlooking the ocean"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-700/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-6 w-40 aspect-square rounded-[1.5rem] overflow-hidden hidden md:block shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=600&q=80"
                  alt="Hands holding a ceramic cup of locally grown coffee"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div variants={reveal} className="space-y-6">
              <div className="eyebrow">
                <span className="w-8 h-px bg-ember-500" />
                Our Story
              </div>
              <h2 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight text-ocean-700">
                Built on basalt.<br />
                <em className="text-gradient not-italic font-normal">Tuned to the tide.</em>
              </h2>
              <p className="text-lg text-ocean-500 leading-relaxed max-w-xl">
                We are a twelve-suite hideaway forty minutes from the capital,
                tucked into a bend of coast where the surf breaks long and
                the sky empties into the Pacific. There is nothing to do here —
                which is the point.
              </p>
              <p className="text-base text-ocean-500/90 leading-relaxed max-w-xl">
                The buildings are old. We restored them with lime plaster, local
                hardwood, and the patience of people who have lived beside
                this ocean for generations. The result is a place that feels
                inevitable — as if it had always been here, waiting.
              </p>
            </motion.div>

            <motion.div variants={reveal} className="grid sm:grid-cols-3 gap-px bg-ocean-100/60 rounded-3xl overflow-hidden">
              {pillars.map((p) => (
                <div key={p.title} className="bg-sand-50 p-7 group">
                  <div className="w-11 h-11 rounded-2xl bg-ocean-700/5 flex items-center justify-center text-ocean-500 mb-5 group-hover:bg-ember-500/10 group-hover:text-ember-500 transition-colors duration-300">
                    <Icon name={p.icon} className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl text-ocean-700 mb-2">{p.title}</h3>
                  <p className="text-sm text-ocean-500 leading-relaxed">{p.body}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={reveal} className="flex items-center gap-6 pt-4">
              <div className="hairline flex-1" />
              <p className="font-display italic text-ocean-500 text-sm whitespace-nowrap">
                "El mar siempre vuelve." — A Salvadoran proverb
              </p>
              <div className="hairline flex-1" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
