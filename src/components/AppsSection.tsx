import { motion } from 'framer-motion';
import { Camera, MonitorPlay, Music, Tv, Play, Globe, Users } from 'lucide-react';
import ProductCard from './ProductCard';

interface Props {
  darkMode: boolean;
}

export default function AppsSection({ darkMode }: Props) {
  const cards = [
    {
      title: 'Instagram',
      icon: <Camera size={22} />,
      gradient: 'from-pink-500 to-rose-600',
      items: [
        { name: '1K Followers', price: '₹210' },
        { name: '1K Likes', price: '₹50' },
        { name: '10K Views', price: '₹25' },
      ],
    },
    {
      title: 'Prime Video',
      icon: <Tv size={22} />,
      gradient: 'from-blue-500 to-blue-700',
      items: [
        { name: '1 Month Access', price: '₹150' },
        { name: 'Private Profile', price: '₹50' },
      ],
    },
    {
      title: 'CrunchyRoll',
      icon: <Play size={22} />,
      gradient: 'from-orange-500 to-red-600',
      items: [
        { name: '1 Month', price: '₹40' },
        { name: '6 Months', price: '₹190' },
        { name: '12 Months', price: '₹300' },
      ],
    },
    {
      title: 'Spotify',
      icon: <Music size={22} />,
      gradient: 'from-green-500 to-green-700',
      items: [
        { name: '2 Months Premium', price: '₹35' },
      ],
    },
    {
      title: 'YouTube Individual',
      icon: <MonitorPlay size={22} />,
      gradient: 'from-red-500 to-red-700',
      items: [
        {
          name: 'Individual (1 Device)',
          price: '₹20',
          details: ['1 Month Warranty', 'Instant', 'Ad-Free', 'Revoke Warranty'],
        },
      ],
    },
    {
      title: 'YouTube Family',
      icon: <Users size={22} />,
      gradient: 'from-red-600 to-orange-600',
      items: [
        {
          name: 'Family (5 Devices)',
          price: '₹40',
          details: ['1 Month Warranty', 'Instant', 'Ad-Free', 'Revoke Warranty'],
        },
      ],
    },
  ];

  return (
    <section id="apps" className={`relative py-20 sm:py-28`}>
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
            <Globe size={16} className="text-cyan-primary" />
            <span className={`text-sm font-medium ${darkMode ? 'text-cyan-light' : 'text-cyan-dark'}`}>
              Other Apps
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            App <span className="text-cyan-primary text-glow">Subscriptions</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            [Get premium subscriptions for all your favorite platforms. Instagram, YouTube, Spotify, Prime Video & CrunchyRoll — all at unbeatable rates.]
          </p>
        </motion.div>

        {/* Apps image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="relative">
            <img
              src="/images/apps-icon.png"
              alt="Apps"
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-2xl animate-float-delayed"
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
