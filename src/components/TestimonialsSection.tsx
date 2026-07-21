import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export default function TestimonialsSection({ darkMode }: Props) {
  const testimonials = [
    {
      name: '[Customer_1]',
      text: '[Got my Discord Nitro within seconds! Amazing service and unbeatable prices. Highly recommend Mine Mart!]',
      rating: 5,
      product: 'Discord Nitro',
    },
    {
      name: '[Customer_2]',
      text: '[YouTube Premium at just ₹20? Unreal! Works perfectly and the support team is very responsive.]',
      rating: 5,
      product: 'YouTube Premium',
    },
    {
      name: '[Customer_3]',
      text: '[Bought CrunchyRoll 12 months and it worked instantly. Best prices I have ever seen. Will buy again!]',
      rating: 5,
      product: 'CrunchyRoll',
    },
    {
      name: '[Customer_4]',
      text: '[Instagram followers delivered quickly and they are real accounts. Great service overall!]',
      rating: 4,
      product: 'Instagram',
    },
    {
      name: '[Customer_5]',
      text: '[Server boosts were applied instantly. Prabhnoor is very professional and helpful. 10/10!]',
      rating: 5,
      product: 'Discord Boosts',
    },
    {
      name: '[Customer_6]',
      text: '[Spotify premium for 2 months at ₹35 is insane value. Everything works perfectly. Trusted seller!]',
      rating: 5,
      product: 'Spotify',
    },
  ];

  return (
    <section className="relative py-20 sm:py-28">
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
              Testimonials
            </span>
          </motion.div>
          <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            What Our <span className="text-cyan-primary text-glow">Clients Say</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            [Don't just take our word for it — hear from our satisfied customers!]
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative p-6 rounded-2xl transition-all duration-500 ${
                darkMode
                  ? 'bg-dark-card border border-cyan-primary/10 hover:border-cyan-primary/30'
                  : 'bg-white border border-gray-100 hover:border-cyan-dark/30 shadow-lg hover:shadow-xl'
              }`}
            >
              <Quote size={32} className="text-cyan-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className={j < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                  />
                ))}
              </div>

              <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {t.text}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-700/20">
                <div>
                  <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {t.name}
                  </p>
                  <p className="text-cyan-primary text-xs font-medium">{t.product}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-primary to-cyan-dark flex items-center justify-center text-dark-bg font-bold text-sm">
                  {t.name.charAt(1).toUpperCase()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
