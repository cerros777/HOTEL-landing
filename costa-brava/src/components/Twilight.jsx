import { motion } from 'framer-motion';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { Icon } from './Icons';

export default function Twilight() {
  return (
    <section id="journal" className="relative">
      <AuroraBackground className="h-auto min-h-[80vh] py-32 bg-sand-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-10 flex flex-col items-center justify-center gap-6 px-6 max-w-3xl text-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="eyebrow"
          >
            <span className="w-8 h-px bg-ember-500" />
            A moment from the property
            <span className="w-8 h-px bg-ember-500" />
          </motion.div>

          <h2 className="font-display text-5xl md:text-7xl leading-[1.0] tracking-tight text-ocean-700">
            When the day<br />
            <em className="text-gradient not-italic font-normal">softens.</em>
          </h2>

          <p className="font-display italic text-lg md:text-xl text-ocean-500 leading-relaxed max-w-2xl">
            The hour after the surf calms and before the kitchen lights come on.
            The staff move quietly. The pelicans head south. The sky pours itself
            into the cove and everything is, for a few minutes, the same color.
          </p>

          <p className="text-sm uppercase tracking-[0.3em] text-ocean-400 mt-2">
            — From the Costa Brava journal · Entry no. 47
          </p>

          <motion.a
            href="#journal"
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="btn-ghost mt-6"
          >
            Read the journal
            <Icon name="arrow" className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </AuroraBackground>
    </section>
  );
}
