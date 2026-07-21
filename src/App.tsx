import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from './components/Particles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FeaturesSection from './components/FeaturesSection';
import DiscordSection from './components/DiscordSection';
import AppsSection from './components/AppsSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-dark-bg flex items-center justify-center"
    >
      <div className="text-center">
        {/* Animated logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
          className="mb-6"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-24 h-24 rounded-full border-2 border-transparent"
              style={{
                borderImage: 'conic-gradient(#00e5ff, transparent, #00e5ff) 1',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-cyan-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-orbitron text-4xl font-black text-cyan-primary text-glow-strong mb-3"
        >
          MINE MART
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-500 text-sm"
        >
          Premium Digital Products
        </motion.p>

        {/* Loading bar */}
        <motion.div className="mt-8 w-48 mx-auto h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-cyan-primary to-cyan-light rounded-full"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function BackToTop({ darkMode }: { darkMode: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 left-6 z-50 p-3 rounded-xl transition-all ${
        darkMode
          ? 'bg-dark-card border border-cyan-primary/20 text-cyan-primary hover:border-cyan-primary/50'
          : 'bg-white border border-gray-200 text-cyan-dark hover:border-cyan-dark/50 shadow-lg'
      }`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </motion.button>
  );
}

// Section divider component
function SectionDivider({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="relative h-px">
      <div
        className={`absolute inset-0 ${
          darkMode
            ? 'bg-gradient-to-r from-transparent via-cyan-primary/20 to-transparent'
            : 'bg-gradient-to-r from-transparent via-cyan-dark/15 to-transparent'
        }`}
      />
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-gray-800'
      }`}
    >
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Particles (dark mode only) */}
      {darkMode && <Particles />}

      {/* Navbar */}
      <Navbar darkMode={darkMode} />

      {/* Hero */}
      <Hero darkMode={darkMode} />

      {/* Marquee */}
      <Marquee darkMode={darkMode} />

      {/* Features */}
      <FeaturesSection darkMode={darkMode} />
      <SectionDivider darkMode={darkMode} />

      {/* Discord Products */}
      <DiscordSection darkMode={darkMode} />
      <SectionDivider darkMode={darkMode} />

      {/* Other Apps */}
      <AppsSection darkMode={darkMode} />
      <SectionDivider darkMode={darkMode} />

      {/* Testimonials */}
      <TestimonialsSection darkMode={darkMode} />
      <SectionDivider darkMode={darkMode} />

      {/* About Owner */}
      <AboutSection darkMode={darkMode} />
      <SectionDivider darkMode={darkMode} />

      {/* Contact */}
      <ContactSection darkMode={darkMode} />

      {/* Footer */}
      <Footer darkMode={darkMode} />

      {/* Theme Toggle (bottom right) */}
      <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Back to top (bottom left) */}
      <BackToTop darkMode={darkMode} />
    </div>
  );
}
