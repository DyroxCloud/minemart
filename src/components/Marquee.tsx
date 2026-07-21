import { motion } from 'framer-motion';

interface MarqueeProps {
  darkMode: boolean;
}

export default function Marquee({ darkMode }: MarqueeProps) {
  const items = [
    '🎮 Discord Nitro',
    '⚡ Instant Delivery',
    '🔒 100% Secure',
    '📱 Instagram Growth',
    '🎵 Spotify Premium',
    '📺 YouTube Premium',
    '🍿 Prime Video',
    '🎌 CrunchyRoll',
    '💎 Best Prices',
    '🛡️ Trusted Seller',
    '✅ 2K+ Orders',
    '🌟 1K+ Clients',
  ];

  const doubled = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden py-4 border-y ${
        darkMode
          ? 'bg-dark-card/50 border-cyan-primary/10'
          : 'bg-cyan-primary/5 border-cyan-dark/10'
      }`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex animate-marquee whitespace-nowrap"
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mx-8 text-sm font-medium ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
