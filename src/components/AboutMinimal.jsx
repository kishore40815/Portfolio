import SectionFade from './SectionFade';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import { aboutIntro, aboutItems } from '../data/portfolioData';

function AboutMinimal() {
  return (
    <SectionFade id="about" title="About" Icon={BrainCircuit}>
      <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">{aboutIntro}</p>

      <div className="grid gap-5">
        {aboutItems.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="card-hover-soft grid items-center gap-4 rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 p-4 backdrop-blur-md md:grid-cols-2"
          >
            <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-44 w-full rounded-lg object-cover md:h-48"
              />
            </div>
            <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
              <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">{item.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionFade>
  );
}

export default AboutMinimal;
