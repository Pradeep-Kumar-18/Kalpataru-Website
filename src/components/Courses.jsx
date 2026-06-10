import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import GlassCard from './GlassCard';
import EnrollModal from './EnrollModal';
import { courses } from '../data/courses';

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section id="courses" className="section-padding gradient-bg-dark">
      <div className="container-custom">
        <SectionHeading
          title="Our Internships"
          subtitle="Industry-aligned internships designed to launch your tech career"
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

                {/* Level */}
                <p className="text-sm text-gray-400 mt-2">{course.level}</p>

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
                  onClick={() => setSelectedCourse(course)}
                  className={`w-full mt-auto py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${course.color} hover:opacity-90 transition-opacity mt-4`}
                  aria-label={`Apply for ${course.title} Internship`}
                >
                  Apply Now
                </motion.button>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Enrollment Modal */}
      {selectedCourse && (
        <EnrollModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </section>
  );
}
