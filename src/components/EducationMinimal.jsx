import SectionFade from './SectionFade';
import { achievements, education } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

function EducationMinimal() {
  return (
    <SectionFade id="education" title="Education" Icon={GraduationCap}>
      <div className="relative pl-4">
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute left-0 top-0 h-full w-px origin-top bg-white/20"
          aria-hidden="true"
        />
        {education.map((item) => (
          <article key={item.title} className="card-hover-soft relative mb-4 rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 p-4 backdrop-blur-md last:mb-0">
            <span className="absolute -left-[1.05rem] top-6 h-2.5 w-2.5 rounded-full bg-[var(--primary)] shadow-[0_0_12px_rgba(249,115,22,0.55)]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-slate-300">{item.subtitle}</p>
            <p className="mt-1 text-sm text-[var(--secondary)]">{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="card-hover-soft mt-6 rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 p-4 backdrop-blur-md">
        <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Achievements</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
          {achievements.map((achievement) => (
            <li key={achievement.title}>
              <span className="font-medium text-white">{achievement.title}</span>
              <span className="text-slate-300"> - {achievement.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionFade>
  );
}

export default EducationMinimal;
