import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center hero-gradient"
        >
          {/* Logo */}
          <motion.img
            src="/kalpataru-logo.png"
            alt="Kalpataru Edu"
            className="w-24 h-24 mb-6 object-contain"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />

          {/* Brand Name */}
          <motion.h1
            className="font-outfit text-2xl font-bold text-white mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Kalpataru{' '}
            <span className="gradient-text">Edu</span>
          </motion.h1>

          {/* Spinner */}
          <div className="loading-spinner" />

          {/* Floating decorative blobs */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-royal-blue/20 rounded-full blur-3xl blob-morph" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-soft-purple/15 rounded-full blur-3xl blob-morph" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
