import { motion } from 'framer-motion';
import { ShieldCheck, Heart } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export default function Footer({ darkMode }: Props) {
  return (
    <footer
      className={`relative py-12 border-t ${
        darkMode
          ? 'bg-dark-bg border-cyan-primary/10'
          : 'bg-white border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 justify-center md:justify-start"
          >
            <ShieldCheck className="w-8 h-8 text-cyan-primary" />
            <span className="font-orbitron text-xl font-bold text-cyan-primary">Mine Mart</span>
          </motion.div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {['Home', 'Products', 'Discord', 'Apps', 'About', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`text-sm transition-colors hover:text-cyan-primary ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className={`text-center md:text-right text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            <p className="flex items-center justify-center md:justify-end gap-1">
              Made with <Heart size={14} className="text-red-500" /> by Mine Mart
            </p>
            <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
