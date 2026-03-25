import { motion } from 'framer-motion';

function SectionFade({ id, title, children, Icon }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="rounded-2xl border border-white/10 bg-[var(--panel)] p-6 shadow-soft backdrop-blur-sm md:p-8"
    >
      <div className="flex items-center gap-3">
        {Icon ? (
          <span className="section-icon-wrap" aria-hidden="true">
            <Icon size={18} />
          </span>
        ) : null}
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </motion.section>
  );
}

export default SectionFade;
