import { motion } from 'framer-motion';
import { MessageCircle, ExternalLink, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export default function ContactSection({ darkMode }: Props) {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-primary/30 bg-cyan-primary/10 mb-6"
          >
            <MessageCircle size={16} className="text-cyan-primary" />
            <span className={`text-sm font-medium ${darkMode ? 'text-cyan-light' : 'text-cyan-dark'}`}>
              Get In Touch
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Contact <span className="text-cyan-primary text-glow">Us</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            [Have questions? Want to place an order? Join our Discord server and connect with us directly!]
          </p>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`relative max-w-3xl mx-auto rounded-3xl overflow-hidden ${
            darkMode
              ? 'bg-dark-card border border-cyan-primary/20'
              : 'bg-white border border-gray-100 shadow-2xl'
          }`}
        >
          {/* Animated top border */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-primary via-blue-500 to-cyan-primary" />

          <div className="p-8 sm:p-12 text-center">
            {/* Discord logo circle */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#5865F2] to-[#7B68EE] mb-8 shadow-lg"
            >
              <MessageCircle size={40} className="text-white" />
            </motion.div>

            <h3 className={`font-orbitron text-2xl sm:text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Join Our Discord Server
            </h3>
            <p className={`text-base mb-8 max-w-lg mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              [All orders, support, and inquiries are handled through our Discord server. Join now to browse products, place orders, and get instant support from our team.]
            </p>

            {/* Features row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Zap, label: 'Fast Response' },
                { icon: ShieldCheck, label: 'Secure Orders' },
                { icon: HeartHandshake, label: 'Friendly Support' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl ${
                    darkMode
                      ? 'bg-dark-surface/50'
                      : 'bg-gray-50'
                  }`}
                >
                  <item.icon size={18} className="text-cyan-primary" />
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Big CTA button */}
            <motion.a
              href="https://discord.gg/XRygBNWg3z"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0,229,255,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-primary to-cyan-dark text-dark-bg font-bold rounded-2xl text-lg glow-cyan-strong transition-all"
            >
              <ExternalLink size={22} />
              Join Discord Server
            </motion.a>

            <p className={`mt-6 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              discord.gg/XRygBNWg3z
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
