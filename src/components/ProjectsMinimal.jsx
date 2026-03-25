import SectionFade from './SectionFade';
import { projects } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { FolderKanban } from 'lucide-react';

function ProjectsMinimal() {
  return (
    <SectionFade id="projects" title="Projects" Icon={FolderKanban}>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            whileHover={{ y: -3 }}
            className={`card-hover-soft rounded-xl border bg-[var(--panel-strong)]/60 p-4 backdrop-blur-md hover:shadow-soft ${
              project.featured ? 'border-[var(--secondary)]/45 md:col-span-2' : 'border-white/10'
            }`}
          >
            <div aria-hidden="true" className="mb-3 h-px w-full bg-gradient-to-r from-[var(--primary)]/70 via-[var(--secondary)]/70 to-transparent" />
            {project.featured && (
              <span className="mb-3 inline-flex rounded-full border border-[var(--secondary)]/40 bg-[var(--secondary)]/10 px-3 py-1 text-xs font-medium text-[var(--secondary)]">
                Featured Project
              </span>
            )}
            <div className="mb-4 overflow-hidden rounded-lg border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-44 w-full object-cover transition duration-300 hover:scale-[1.03]"
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
            {project.features?.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </SectionFade>
  );
}

export default ProjectsMinimal;
