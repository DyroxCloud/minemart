import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Users, ArrowDown } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Premium Digital Products at Unbeatable Prices';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: Users, value: '1K+', label: 'Active Clients' },
    { icon: ShieldCheck, value: '2K+', label: 'Orders Delivered' },
    { icon: Zap, value: '24/7', label: 'Support' },
  ];

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        darkMode ? 'animated-gradient' : 'animated-gradient-light'
      }`}
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />

      {/* Grid overlay */}
      <div className={`absolute inset-0 ${darkMode ? 'grid-bg' : 'grid-bg-light'}`} />

      {/* Scan line */}
      <div className="absolute inset-0 scan-line overflow-hidden" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-primary/30 bg-cyan-primary/10 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-primary animate-pulse" />
          <span className={`text-sm font-medium ${darkMode ? 'text-cyan-light' : 'text-cyan-dark'}`}>
            #1 Trusted Digital Store
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-orbitron text-4xl sm:text-5xl md:text-7xl font-black mb-6"
        >
          <span className="text-cyan-primary text-glow-strong">MINE</span>
          <span className={darkMode ? 'text-white' : 'text-gray-800'}> MART</span>
        </motion.h1>

        {/* Typed subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8 h-8"
        >
          <p className={`text-lg sm:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {typedText}
            <span className="cursor-blink text-cyan-primary">|</span>
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className={`text-base sm:text-lg max-w-2xl mx-auto mb-10 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
        >
          [Your one-stop destination for Discord Nitro, social media growth, streaming subscriptions & more. Fast delivery, unbeatable prices, trusted by thousands.]
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="https://discord.gg/XRygBNWg3z"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,229,255,0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-primary to-cyan-dark text-dark-bg font-bold rounded-2xl text-lg glow-cyan transition-all inline-flex items-center gap-2"
          >
            <Zap size={20} />
            Buy Now
          </motion.a>
          <motion.a
            href="https://discord.gg/XRygBNWg3z"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-2xl text-lg font-bold border-2 border-cyan-primary/50 hover:border-cyan-primary transition-all inline-flex items-center gap-2 ${
              darkMode ? 'text-cyan-primary hover:bg-cyan-primary/10' : 'text-cyan-dark hover:bg-cyan-primary/10'
            }`}
          >
            Inquiry
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.15 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`p-6 rounded-2xl backdrop-blur-sm border transition-all ${
                darkMode
                  ? 'bg-dark-card/50 border-cyan-primary/20 hover:border-cyan-primary/50'
                  : 'bg-white/60 border-cyan-dark/20 hover:border-cyan-dark/50'
              }`}
            >
              <stat.icon className="w-8 h-8 text-cyan-primary mx-auto mb-2" />
              <div className="font-orbitron text-3xl font-bold text-cyan-primary text-glow">
                {stat.value}
              </div>
              <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12"
        >
          <motion.a
            href="#products"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-block text-cyan-primary/60 hover:text-cyan-primary transition-colors"
          >
            <ArrowDown size={28} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
