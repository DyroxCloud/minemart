import { motion } from 'framer-motion';
import { Shield, Code, Server, Globe, User } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export default function AboutSection({ darkMode }: Props) {
  const specialties = [
    { icon: Shield, label: 'Cyber Security', color: 'from-red-500 to-rose-600' },
    { icon: Shield, label: 'Ethical Hacker', color: 'from-green-500 to-emerald-600' },
    { icon: Code, label: 'MC Dev', color: 'from-purple-500 to-indigo-600' },
    { icon: Server, label: 'Pterodactyl Dev', color: 'from-blue-500 to-cyan-600' },
    { icon: Globe, label: 'Web Dev', color: 'from-cyan-primary to-cyan-dark' },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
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
            <User size={16} className="text-cyan-primary" />
            <span className={`text-sm font-medium ${darkMode ? 'text-cyan-light' : 'text-cyan-dark'}`}>
              Meet The Owner
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            About <span className="text-cyan-primary text-glow">The Owner</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, transparent, #00e5ff, transparent, #00e5ff, transparent)',
                  opacity: 0.3,
                }}
              />
              <div className={`relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-cyan-primary/30 ${
                darkMode ? 'bg-dark-card' : 'bg-white'
              }`}>
                <img
                  src="/images/owner-avatar.png"
                  alt="Prabhnoor Singh"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-primary to-cyan-dark text-dark-bg font-orbitron font-bold text-sm shadow-lg glow-cyan"
              >
                Owner & Founder
              </motion.div>
            </div>
          </motion.div>

          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={`font-orbitron text-2xl sm:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Prabhnoor Singh
            </h3>
            <p className="text-cyan-primary font-medium mb-6">
              Founder of Mine Mart
            </p>
            <p className={`text-base leading-relaxed mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              [A passionate developer and cybersecurity enthusiast with expertise in multiple domains. Dedicated to providing the best digital products and services to clients worldwide. Building trust, one order at a time.]
            </p>

            {/* Specialties */}
            <h4 className={`font-orbitron text-sm font-bold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              SPECIALTIES
            </h4>
            <div className="flex flex-wrap gap-3 mb-8">
              {specialties.map((spec, i) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all ${
                    darkMode
                      ? 'bg-dark-surface border-cyan-primary/15 hover:border-cyan-primary/40'
                      : 'bg-gray-50 border-gray-200 hover:border-cyan-dark/40'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg bg-gradient-to-br ${spec.color}`}>
                    <spec.icon size={14} className="text-white" />
                  </div>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    {spec.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className={`p-5 rounded-2xl text-center border transition-all ${
                  darkMode
                    ? 'bg-dark-card border-cyan-primary/15'
                    : 'bg-white border-gray-100 shadow-md'
                }`}
              >
                <div className="font-orbitron text-2xl font-bold text-cyan-primary text-glow">1K+</div>
                <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Active Clients</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className={`p-5 rounded-2xl text-center border transition-all ${
                  darkMode
                    ? 'bg-dark-card border-cyan-primary/15'
                    : 'bg-white border-gray-100 shadow-md'
                }`}
              >
                <div className="font-orbitron text-2xl font-bold text-cyan-primary text-glow">2K+</div>
                <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Orders Delivered</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
