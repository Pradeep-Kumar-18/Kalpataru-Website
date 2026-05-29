import { motion } from 'framer-motion';
import { Users, Rocket, Briefcase, Award, Video, Compass } from 'lucide-react';
import SectionHeading from './SectionHeading';
import GlassCard from './GlassCard';
import AnimatedCounter from './AnimatedCounter';
import { whyUsStats } from '../data/stats';

const features = [
  {
    id: 1,
    icon: Users,
    title: 'Industry Experts',
    description:
      'Learn from seasoned professionals with 10+ years of industry experience at top tech companies.',
    gradient: 'from-royal-blue to-soft-purple',
    bg: 'bg-royal-blue/10',
  },
  {
    id: 2,
    icon: Rocket,
    title: 'Real-Time Projects',
    description:
      'Work on live, industry-grade projects that build your portfolio and demonstrate practical expertise.',
    gradient: 'from-soft-purple to-lavender',
    bg: 'bg-soft-purple/10',
  },
  {
    id: 3,
    icon: Briefcase,
    title: 'Placement Support',
    description:
      'Dedicated placement cell with 95% placement rate, connecting you with top recruiters and companies.',
    gradient: 'from-indigo to-royal-blue',
    bg: 'bg-indigo/10',
  },
  {
    id: 4,
    icon: Award,
    title: 'Certification',
    description:
      'Earn industry-recognized certifications that validate your skills and boost your professional credibility.',
    gradient: 'from-lavender to-soft-purple',
    bg: 'bg-lavender/10',
  },
  {
    id: 5,
    icon: Video,
    title: 'Live Training',
    description:
      'Interactive live sessions with real-time doubt resolution, ensuring personalized attention for every student.',
    gradient: 'from-royal-blue to-indigo',
    bg: 'bg-royal-blue/10',
  },
  {
    id: 6,
    icon: Compass,
    title: 'Career Guidance',
    description:
      'One-on-one career counseling and mentorship to help you navigate your professional journey with clarity.',
    gradient: 'from-soft-purple to-royal-blue',
    bg: 'bg-soft-purple/10',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function WhyUs() {
  return (
    <section id="whyus" className="section-padding bg-ghost-white">
      <div className="container-custom">
        <SectionHeading
          title="Why Choose Us"
          subtitle="What makes Kalpataru Edu the preferred choice for aspiring tech professionals"
        />

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.id} variants={cardVariants}>
                <GlassCard
                  className="h-full text-center"
                  delay={0}
                  hover
                >
                  {/* Icon Circle */}
                  <div className="flex justify-center mb-5">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-outfit text-xl font-semibold text-deep-navy mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mt-20 rounded-2xl gradient-bg-dark p-8 sm:p-12 lg:p-16 relative overflow-hidden"
        >
          {/* Decorative blobs */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-royal-blue/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-soft-purple/20 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {whyUsStats.map((stat) => (
              <AnimatedCounter
                key={stat.id}
                end={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                light={true}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
