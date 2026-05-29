import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronDown } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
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

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen hero-gradient flex items-center justify-center overflow-hidden"
    >
      {/* Particle Background */}
      <ParticleBackground />

      {/* Floating Decorative Blobs */}
      <div
        className="absolute top-10 -left-20 w-72 h-72 bg-gradient-to-br from-royal-blue/30 to-soft-purple/20 blob-morph blur-3xl opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 -right-16 w-96 h-96 bg-gradient-to-tr from-soft-purple/25 to-lavender/15 blob-morph blur-3xl opacity-50"
        style={{ animationDelay: '2s' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-1/4 w-56 h-56 bg-gradient-to-bl from-indigo/20 to-royal-blue/10 blob-morph blur-2xl opacity-40"
        style={{ animationDelay: '4s' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 left-1/4 w-40 h-40 bg-gradient-to-r from-lavender/20 to-soft-purple/10 blob-morph blur-2xl opacity-35"
        style={{ animationDelay: '6s' }}
        aria-hidden="true"
      />

      {/* Floating Geometric Shapes */}
      <div
        className="absolute top-20 right-[10%] w-16 h-16 border border-white/10 rotate-45 animate-float"
        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-32 left-[12%] w-12 h-12 rounded-full border border-white/10 animate-float-delayed"
        aria-hidden="true"
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Headline */}
        <motion.h1
          className="font-outfit text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight text-shadow-glow"
          variants={itemVariants}
        >
          Empowering Futures Through
          <br />
          <span className="gradient-text">Innovation &amp; Learning</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-white/70 font-inter max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Kalpataru Edu bridges the gap between academic knowledge and industry
          expertise with hands-on training, real-world projects, and
          career-focused mentorship.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={itemVariants}
        >
          <Link
            to="courses"
            smooth={true}
            duration={600}
            offset={-80}
            className="gradient-bg rounded-full px-8 py-3.5 text-white font-semibold font-inter text-base cursor-pointer
                       hover:shadow-lg hover:shadow-royal-blue/30 transition-all duration-300 hover:scale-105
                       focus:outline-none focus:ring-2 focus:ring-royal-blue/50 focus:ring-offset-2 focus:ring-offset-deep-navy"
            role="button"
            tabIndex={0}
            aria-label="Explore Programs"
          >
            Explore Programs
          </Link>

          <Link
            to="contact"
            smooth={true}
            duration={600}
            offset={-80}
            className="border border-white/30 rounded-full px-8 py-3.5 text-white font-semibold font-inter text-base cursor-pointer
                       hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-105
                       focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-deep-navy"
            role="button"
            tabIndex={0}
            aria-label="Get In Touch"
          >
            Get In Touch
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <Link
          to="services"
          smooth={true}
          duration={600}
          offset={-80}
          className="flex flex-col items-center gap-2 cursor-pointer group"
          aria-label="Scroll down"
          tabIndex={0}
        >
          <span className="text-white/50 text-xs font-inter tracking-widest uppercase group-hover:text-white/80 transition-colors">
            Scroll Down
          </span>
          <ChevronDown
            className="w-6 h-6 text-white/50 scroll-indicator group-hover:text-white/80 transition-colors"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
