import { motion } from 'framer-motion';
import { hero } from '../data/portfolioData';

const textVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

function HeroMinimal() {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 md:pt-12">
      <div aria-hidden="true" className="hero-blob hero-blob-a" />
      <div aria-hidden="true" className="hero-blob hero-blob-b" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative rounded-2xl border border-white/10 bg-[var(--panel)] p-6 shadow-soft backdrop-blur-sm md:p-10"
      >
        <div className="grid items-center gap-7 md:grid-cols-2">
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <div className="profile-photo-wrap animate-float-slow">
              <img
                src={hero.photo}
                alt="Profile of R. Kishore"
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
              />
            </div>
          </div>

          <motion.div
            className="order-2 md:order-1"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >
            <motion.p variants={textVariants} className="text-sm uppercase tracking-[0.18em] text-[var(--secondary)]">
              Portfolio
            </motion.p>
            <motion.div variants={textVariants} className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-4xl font-bold text-white md:text-5xl">R. Kishore</h1>
              <span className="open-work-badge" aria-label="Open to work">
                Open to Work
              </span>
            </motion.div>
            <motion.p variants={textVariants} className="mt-3 text-lg text-slate-300">
              AI & Data Science Student / Developer
            </motion.p>
            <motion.p variants={textVariants} className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              {hero.intro}
            </motion.p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="hero-btn hero-btn-primary" aria-label="Go to contact section">
                Contact
              </a>
              <a href="#projects" className="hero-btn hero-btn-secondary" aria-label="Go to projects section">
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroMinimal;
