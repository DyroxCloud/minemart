import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProductItem {
  name: string;
  price: string;
  details?: string[];
}

interface ProductCardProps {
  title: string;
  icon: React.ReactNode;
  items: ProductItem[];
  darkMode: boolean;
  gradient: string;
  delay?: number;
}

export default function ProductCard({
  title,
  icon,
  items,
  darkMode,
  gradient,
  delay = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className={`relative group rounded-2xl overflow-hidden transition-all duration-500 ${
        darkMode
          ? 'bg-dark-card border border-cyan-primary/10 hover:border-cyan-primary/40'
          : 'bg-white border border-cyan-dark/10 hover:border-cyan-dark/40 shadow-lg hover:shadow-xl'
      }`}
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${gradient}`} />

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-cyan-primary/3 blur-xl" />
      </div>

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
            {icon}
          </div>
          <h3
            className={`font-orbitron text-lg font-bold ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            {title}
          </h3>
        </div>

        {/* Items */}
        <div className="space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + i * 0.05 }}
              className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                darkMode
                  ? 'bg-dark-surface/50 hover:bg-dark-surface'
                  : 'bg-gray-50 hover:bg-cyan-primary/5'
              }`}
            >
              <div className="flex-1">
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  {item.name}
                </span>
                {item.details && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {item.details.map((d, j) => (
                      <span
                        key={j}
                        className={`text-[10px] px-2 py-0.5 rounded-full ${
                          darkMode
                            ? 'bg-cyan-primary/10 text-cyan-light'
                            : 'bg-cyan-primary/10 text-cyan-dark'
                        }`}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <span className="font-orbitron text-sm font-bold text-cyan-primary whitespace-nowrap ml-3">
                {item.price}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Buy button */}
        <motion.a
          href="https://discord.gg/XRygBNWg3z"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
            darkMode
              ? 'bg-cyan-primary/10 text-cyan-primary hover:bg-cyan-primary/20 border border-cyan-primary/20 hover:border-cyan-primary/40'
              : 'bg-cyan-primary/10 text-cyan-dark hover:bg-cyan-primary/20 border border-cyan-dark/20 hover:border-cyan-dark/40'
          }`}
        >
          <ExternalLink size={16} />
          Buy Now
        </motion.a>
      </div>
    </motion.div>
  );
}
