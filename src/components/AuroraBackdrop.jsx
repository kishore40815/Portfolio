import { motion } from 'framer-motion';

function AuroraBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(249,115,22,0.16),transparent_34%),radial-gradient(circle_at_86%_14%,rgba(56,189,248,0.14),transparent_32%),linear-gradient(160deg,#080808,#0b0b0d)]" />

      <motion.div
        className="aurora-blob aurora-blob-a"
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="aurora-blob aurora-blob-b"
        animate={{ x: [0, -22, 0], y: [0, 16, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="aurora-blob aurora-blob-c"
        animate={{ x: [0, 18, 0], y: [0, 12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-[0.16]" />
    </div>
  );
}

export default AuroraBackdrop;
