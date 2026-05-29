import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';

const galleryItems = [
  { id: 1, src: '/gallery/1780038527331.png' },
  { id: 2, src: '/gallery/IMG_7247.jpg.jpeg' },
  { id: 3, src: '/gallery/IMG_7248 (1).jpg.jpeg' },
  { id: 4, src: '/gallery/IMG_7250.jpg.jpeg' },
  { id: 5, src: '/gallery/IMG_7262.jpg.jpeg' },
  { id: 6, src: '/gallery/IMG_7263 (1).jpg.jpeg' },
  { id: 7, src: '/gallery/1780038349934.png' },
  { id: 8, src: '/gallery/IMG_7244 (1).jpg.jpeg' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="section-padding gradient-bg-dark relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-royal-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading
          title="Our Gallery"
          subtitle="Glimpses of our vibrant learning community, practical training sessions, and student achievements"
          light={true}
        />

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-white/5 bg-zinc-900/50 hover:border-white/15 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300"
            >
              {/* Image */}
              <img
                src={item.src}
                alt={`Gallery visual ${item.id}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover overlay with only visual zoom icon */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <ZoomIn className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 z-50 text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="Close gallery lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Navigation */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 z-50 text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 p-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Navigation */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 z-50 text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 p-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[selectedIndex].src}
                alt={`Gallery image ${selectedIndex + 1}`}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-white/10"
              />
              
              {/* Simple Image Index Indicator (No text labels) */}
              <div className="text-white/50 text-sm font-inter mt-4 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5">
                {selectedIndex + 1} of {galleryItems.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
