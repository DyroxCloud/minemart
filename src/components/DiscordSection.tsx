import { motion } from 'framer-motion';
import { Crown, Sparkles, Rocket, Gift, Users } from 'lucide-react';
import ProductCard from './ProductCard';

interface Props {
  darkMode: boolean;
}

export default function DiscordSection({ darkMode }: Props) {
  const cards = [
    {
      title: 'Nitro IDs',
      icon: <Crown size={22} />,
      gradient: 'from-purple-500 to-indigo-600',
      items: [
        { name: '1 Month Nitro', price: '₹35' },
        { name: '2 Month Nitro', price: '₹45' },
        { name: '3 Month Nitro', price: '₹80' },
      ],
    },
    {
      title: 'Discord Products',
      icon: <Sparkles size={22} />,
      gradient: 'from-cyan-primary to-blue-600',
      items: [
        { name: 'Any Frame', price: '₹180/ea' },
        { name: 'Any Decor', price: '₹60/ea' },
        { name: 'Any Avatar', price: '₹60/ea' },
        { name: 'Any Nameplate', price: '₹60/ea' },
      ],
    },
    {
      title: 'Nitro Boost',
      icon: <Rocket size={22} />,
      gradient: 'from-pink-500 to-purple-600',
      items: [
        { name: '14× 1 Month Boosts', price: '₹230' },
        { name: '14× 3 Month Boosts', price: '₹430' },
      ],
    },
    {
      title: 'Nitro Giftlink',
      icon: <Gift size={22} />,
      gradient: 'from-amber-500 to-orange-600',
      items: [
        { name: '1 Month Giftlink', price: '₹500' },
      ],
    },
    {
      title: 'Real Members',
      icon: <Users size={22} />,
      gradient: 'from-green-500 to-emerald-600',
      items: [
        { name: '1K Real Members', price: '₹250' },
      ],
    },
  ];

  return (
    <section id="discord" className={`relative py-20 sm:py-28 ${darkMode ? '' : ''}`}>
      {/* Section header */}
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6"
          >
            <Crown size={16} className="text-purple-400" />
            <span className={`text-sm font-medium ${darkMode ? 'text-purple-300' : 'text-purple-600'}`}>
              Discord Products
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Discord <span className="text-cyan-primary text-glow">Collection</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            [Upgrade your Discord experience with premium Nitro, boosts, cosmetics & more at the lowest prices guaranteed.]
          </p>
        </motion.div>

        {/* Product image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="relative">
            <img
              src="/images/discord-icon.png"
              alt="Discord"
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-2xl animate-float"
            />
            <div className="absolute inset-0 bg-cyan-primary/10 blur-3xl rounded-full" />
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <ProductCard
              key={card.title}
              title={card.title}
              icon={card.icon}
              items={card.items}
              darkMode={darkMode}
              gradient={card.gradient}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
