import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import GlassCard from './GlassCard';
import { courses } from '../data/courses';

export default function Courses() {
  return (
    <section id="courses" className="section-padding gradient-bg-dark">
      <div className="container-custom">
        <SectionHeading
          title="Our Programs"
          subtitle="Industry-aligned courses designed to launch your tech career"
          light={true}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course, index) => {
            const IconComponent = course.icon;

            return (
              <GlassCard
                key={course.id}
                dark={true}
                delay={index * 0.08}
                className="flex flex-col"
              >
                {/* Top color bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl bg-gradient-to-r ${course.color}`}
                  aria-hidden="true"
                />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="font-outfit text-lg font-semibold text-white mt-4">
                  {course.title}
                </h3>

                {/* Duration badge */}
                <div className="inline-flex items-center gap-1 text-xs bg-white/10 rounded-full px-3 py-1 text-gray-300 mt-2 w-fit">
                  <Clock className="w-3 h-3" />
                  {course.duration}
                </div>

                {/* Level */}
                <p className="text-sm text-gray-400 mt-1">{course.level}</p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {course.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs bg-white/5 rounded-full px-2 py-1 text-gray-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Enroll button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-bg hover:opacity-90 transition-opacity mt-auto"
                  aria-label={`Enroll in ${course.title}`}
                >
                  Enroll Now
                </motion.button>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
