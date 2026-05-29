import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Services', to: 'services' },
  { label: 'Courses', to: 'courses' },
  { label: 'Why Us', to: 'whyus' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full transition-all duration-500 ease-in-out ${
          scrolled
            ? 'glass-dark shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
        style={{ zIndex: 9999 }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-custom flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="hero"
            smooth={true}
            offset={-80}
            duration={600}
            className="flex items-center gap-2.5 cursor-pointer group"
            aria-label="Go to homepage"
          >
            <img
              src="/kalpataru-logo.png"
              alt="Kalpataru Edu logo"
              className="h-10 w-auto object-contain"
            />
            <span className="font-outfit font-bold text-xl text-white tracking-tight group-hover:gradient-text transition-all duration-300">
              Kalpataru Edu
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={600}
                activeClass="text-royal-blue"
                className="relative px-3.5 py-2 text-sm font-inter font-medium text-white/80 hover:text-white cursor-pointer transition-colors duration-300 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 gradient-bg rounded-full transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}

            {/* CTA */}
            <Link
              to="contact"
              smooth={true}
              offset={-80}
              duration={600}
              className="ml-4 gradient-bg rounded-full px-6 py-2 text-sm font-inter font-semibold text-white cursor-pointer hover:shadow-lg hover:shadow-[#4361EE]/30 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Join Us
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors duration-300"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <div
              className={`flex flex-col items-center justify-center gap-1.5 ${
                mobileOpen ? 'hamburger-open' : ''
              }`}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden"
            style={{ zIndex: 9998 }}
            onClick={closeMobile}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-[280px] sm:w-[320px] glass-dark lg:hidden overflow-y-auto"
            style={{ zIndex: 9999 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* Mobile Header */}
            <div className="flex items-center justify-between px-6 h-16">
              <span className="font-outfit font-bold text-lg text-white">
                Menu
              </span>
              <button
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors duration-300"
                onClick={closeMobile}
                aria-label="Close menu"
              >
                <div className="hamburger-open flex flex-col items-center justify-center gap-1.5">
                  <span className="hamburger-line" />
                  <span className="hamburger-line" />
                  <span className="hamburger-line" />
                </div>
              </button>
            </div>

            {/* Divider */}
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Mobile Nav Links */}
            <nav className="flex flex-col px-4 py-6 gap-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                >
                  <Link
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={600}
                    activeClass="text-royal-blue"
                    className="block px-4 py-3 text-base font-inter font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-all duration-300"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Divider */}
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Mobile CTA */}
            <div className="px-6 py-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
              >
                <Link
                  to="contact"
                  smooth={true}
                  offset={-80}
                  duration={600}
                  className="block text-center gradient-bg rounded-full px-6 py-3 text-base font-inter font-semibold text-white cursor-pointer hover:shadow-lg hover:shadow-[#4361EE]/30 transition-all duration-300"
                  onClick={closeMobile}
                >
                  Join Us
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
