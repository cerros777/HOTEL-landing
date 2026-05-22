import { motion } from 'framer-motion';
import { Icon } from './Icons';

const experiences = [
  {
    icon: 'wave',
    title: 'Sunrise Surf Sessions',
    duration: '5:30 — 8:00 AM',
    body:
      'Private instruction at La Bocana — one of the most consistent point breaks in Central America. All levels welcome.',
    img: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    icon: 'mountain',
    title: 'Volcán Crater Hike',
    duration: 'Full day',
    body:
      'A guided trek to the rim of an active volcano, ending with lunch at a thousand-meter overlook of the coastal plain.',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    icon: 'sparkle',
    title: 'Coastal Spa Ritual',
    duration: '90 minutes',
    body:
      'A black-sand body scrub followed by a deep cacao-and-jade massage, performed in an open pavilion above the tide.',
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=80',
  },
  {
    icon: 'leaf',
    title: 'Coffee Finca Tasting',
    duration: 'Half day',
    body:
      'A tour of our partner farm in the Apaneca highlands. Cupping, roasting, and a long lunch beneath the shade trees.',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
  },
];

const card = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: i * 0.1 },
  }),
};

export default function Experiences() {
  return (
    <section id="experiences" className="relative py-32 px-6 bg-ocean-700 text-sand-50 overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] rounded-full bg-ember-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] rounded-full bg-ocean-300/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-12 gap-12 mb-20 items-end"
        >
          <div className="lg:col-span-7">
            <div className="eyebrow !text-sand-200 mb-5">
              <span className="w-8 h-px bg-ember-400" />
              Experiences
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight text-sand-50">
              The days you'll remember<br />
              <em className="not-italic font-normal text-ember-400">long after you leave.</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sand-200/80 leading-relaxed">
              Every guest is paired with a host who designs an itinerary
              shaped by the swell forecast, the local harvest, and your
              personal pace. Nothing is mandatory. Nothing is included
              that you didn't ask for.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((e, i) => (
            <motion.article
              key={e.title}
              variants={card}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              custom={i}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="group relative rounded-[2rem] overflow-hidden bg-ocean-600/40 backdrop-blur border border-white/10 cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={e.img}
                  alt={e.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-700 via-ocean-700/30 to-transparent" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl glass-dark flex items-center justify-center text-ember-400">
                    <Icon name={e.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-sand-200">
                    {e.duration}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-sand-50 leading-tight">
                  {e.title}
                </h3>
                <p className="mt-3 text-sand-200/80 text-sm leading-relaxed max-w-md">
                  {e.body}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-ember-400 group-hover:gap-3 transition-all duration-300">
                  Learn more <Icon name="arrow" className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
