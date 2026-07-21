import { motion } from 'framer-motion';
import { Zap, Shield, Clock, Headphones, CreditCard, Star } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export default function FeaturesSection({ darkMode }: Props) {
  const features = [
    {
      icon: Zap,
      title: 'Instant Delivery',
      desc: '[All digital products are delivered instantly after payment confirmation.]',
      color: 'from-yellow-400 to-amber-500',
    },
    {
      icon: Shield,
      title: '100% Secure',
      desc: '[Every transaction is encrypted and your data is fully protected.]',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Clock,
      title: '24/7 Available',
      desc: '[Our store is open round the clock. Buy anytime, anywhere.]',
      color: 'from-blue-400 to-indigo-500',
    },
    {
      icon: Headphones,
      title: 'Premium Support',
      desc: '[Get dedicated support via our Discord server for all queries.]',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: CreditCard,
      title: 'Best Prices',
      desc: '[We guarantee the lowest prices in the market for all products.]',
      color: 'from-cyan-primary to-cyan-dark',
    },
    {
      icon: Star,
      title: 'Trusted Seller',
      desc: '[2K+ orders delivered with 1K+ happy and active clients.]',
      color: 'from-orange-400 to-red-500',
    },
  ];

  return (
    <section id="products" className="relative py-20 sm:py-28">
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
            <Star size={16} className="text-cyan-primary" />
            <span className={`text-sm font-medium ${darkMode ? 'text-cyan-light' : 'text-cyan-dark'}`}>
              Why Choose Us
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Why <span className="text-cyan-primary text-glow">Mine Mart?</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            [We provide the best digital products with the fastest delivery and the most competitive prices in the market.]
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative p-8 rounded-2xl overflow-hidden group transition-all duration-500 ${
                darkMode
                  ? 'bg-dark-card border border-cyan-primary/10 hover:border-cyan-primary/30'
                  : 'bg-white border border-gray-100 hover:border-cyan-dark/30 shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Background glow on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${feature.color} blur-3xl`} style={{ opacity: 0 }} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                <div className={`w-full h-full bg-gradient-to-br ${feature.color}`} />
              </div>

              <div className="relative">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-5 shadow-lg`}>
                  <feature.icon size={28} />
                </div>
                <h3 className={`font-orbitron text-lg font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
