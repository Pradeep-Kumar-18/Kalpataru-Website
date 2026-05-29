import { motion } from 'framer-motion';
import { Target, Eye, Sparkles, Users, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { stats } from '../data/stats';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const floatingVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

const floatingVariantsSlow = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
  },
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-ghost-white relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-royal-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-soft-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading
          title="Who We Are"
          subtitle="Discover the vision and mission behind Kalpataru Edu"
        />

        {/* Main split layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col lg:flex-row gap-12 items-center"
        >
          {/* LEFT — Decorative image area */}
          <motion.div variants={itemVariants} className="lg:w-1/2 w-full">
            <div className="relative flex items-center justify-center">
              {/* Main gradient box */}
              <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl gradient-bg-dark flex items-center justify-center shadow-2xl overflow-hidden">
                {/* Inner glow rings */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-royal-blue/20 via-transparent to-soft-purple/20" />
                <div className="absolute w-48 h-48 rounded-full bg-royal-blue/10 blur-2xl" />

                {/* Logo / brand icon */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-2">
                    <img
                      src="/kalpataru-logo.png"
                      alt="Kalpataru Edu Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-outfit text-2xl sm:text-3xl font-bold text-white tracking-wide text-shadow-glow leading-none mb-1.5">
                    Kalpataru Edu
                  </span>
                  <span className="text-sm text-gray-300 tracking-widest uppercase leading-none">
                    Since 2014
                  </span>
                </div>

                {/* Decorative floating accent blobs */}
                <motion.div
                  className="absolute top-6 right-6 w-16 h-16 rounded-full bg-lavender/30 blur-xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute bottom-10 left-8 w-20 h-20 rounded-full bg-royal-blue/25 blur-xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                />
              </div>

              {/* Floating stat card — top-left */}
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="absolute -top-4 -left-2 sm:top-0 sm:left-0 z-20"
              >
                <div className="glass-light rounded-xl px-4 py-3 shadow-lg border border-white/40 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-deep-navy text-lg leading-none">10+</p>
                    <p className="text-xs text-gray-500">Years Exp.</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat card — bottom-right */}
              <motion.div
                variants={floatingVariantsSlow}
                animate="animate"
                className="absolute -bottom-4 -right-2 sm:bottom-2 sm:right-0 z-20"
              >
                <div className="glass-light rounded-xl px-4 py-3 shadow-lg border border-white/40 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-soft-purple to-lavender flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-deep-navy text-lg leading-none">50+</p>
                    <p className="text-xs text-gray-500">Mentors</p>
                  </div>
                </div>
              </motion.div>

              {/* Small sparkle accent — top-right */}
              <motion.div
                className="absolute -top-2 right-16 sm:top-4 sm:right-20 z-20"
                animate={{ rotate: [0, 180, 360], scale: [0.8, 1.1, 0.8] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-6 h-6 text-lavender/60" />
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT — Content */}
          <motion.div variants={itemVariants} className="lg:w-1/2 w-full">
            <motion.h3
              variants={itemVariants}
              className="font-outfit text-2xl font-bold text-deep-navy mb-4"
            >
              Shaping Tomorrow's Tech Leaders
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 leading-relaxed mb-8"
            >
              Founded with a vision to democratize quality tech education, Kalpataru Edu
              has grown into a premier institution that empowers students and professionals
              with industry-relevant skills. Our unique approach combines rigorous academics
              with practical, project-based learning.
            </motion.p>

            {/* Mission & Vision cards */}
            <div className="grid sm:grid-cols-2 gap-5">
              <GlassCard className="!p-5" delay={0.1}>
                <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-outfit font-semibold text-deep-navy text-lg mb-2">
                  Our Mission
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  To provide accessible, high-quality technology education that equips
                  learners with the skills and confidence to thrive in the digital economy.
                </p>
              </GlassCard>

              <GlassCard className="!p-5" delay={0.25}>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-soft-purple to-lavender flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-outfit font-semibold text-deep-navy text-lg mb-2">
                  Our Vision
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  To become India's most trusted EdTech platform, fostering a generation
                  of innovative thinkers and skilled professionals.
                </p>
              </GlassCard>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
        >
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.id}
              end={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
