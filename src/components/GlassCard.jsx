import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  dark = false,
  hover = true,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={
        hover
          ? { y: -8, transition: { duration: 0.3 } }
          : {}
      }
      className={`
        relative rounded-2xl p-6 overflow-hidden
        gradient-border card-shine
        transition-shadow duration-400
        ${
          dark
            ? 'glass bg-slate-dark/60 hover:shadow-[0_8px_40px_rgba(67,97,238,0.15)]'
            : 'glass-light hover:shadow-[0_8px_40px_rgba(67,97,238,0.12)]'
        }
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
