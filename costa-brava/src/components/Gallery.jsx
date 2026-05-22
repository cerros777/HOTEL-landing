import { motion } from 'framer-motion';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Open-air dining pavilion with lanterns at dusk',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
    alt: 'Linen-draped bed with ocean view',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=80',
    alt: 'Coffee plantation at sunset',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1559599189-fe84dea4eb79?auto=format&fit=crop&w=900&q=80',
    alt: 'Surfer paddling out at dawn',
    span: 'md:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1574691250077-03a929faece5?auto=format&fit=crop&w=900&q=80',
    alt: 'Hand-thrown ceramic plate of grilled seafood',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
    alt: 'Stone path leading to a cliffside bath',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-32 px-6 bg-sand-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-xl">
            <div className="eyebrow mb-5">
              <span className="w-8 h-px bg-ember-500" />
              Gallery
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight">
              A slow look<br />
              <em className="text-gradient not-italic font-normal">around the property.</em>
            </h2>
          </div>
          <a href="#reserve" className="btn-ghost">View all images</a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ocean-700/0 group-hover:bg-ocean-700/10 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
