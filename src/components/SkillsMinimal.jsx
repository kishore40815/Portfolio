import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { Braces, MonitorCog } from 'lucide-react';
import SectionFade from './SectionFade';
import { skills, tools } from '../data/portfolioData';

const getToolIcon = (tool) => {
  if (tool.toLowerCase().includes('vs code')) return Braces;
  return MonitorCog;
};

function SkillsMinimal() {
  return (
    <SectionFade id="skills" title="Skills" Icon={Code2}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Programming Languages</h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="mt-3 flex flex-wrap gap-3"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="card-hover-soft inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 px-4 py-2 text-sm text-slate-200 backdrop-blur-md hover:border-[var(--secondary)]/45 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.2)]"
              >
                <skill.Icon size={18} className="text-[var(--primary)]" />
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Tools</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {tools.map((tool) => (
              <motion.span
                key={tool}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="card-hover-soft inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 px-4 py-2 text-sm text-slate-200 backdrop-blur-md hover:border-[var(--secondary)]/45"
              >
                {(() => {
                  const Icon = getToolIcon(tool);
                  return <Icon size={16} className="text-[var(--secondary)]" />;
                })()}
                {tool}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </SectionFade>
  );
}

export default SkillsMinimal;
