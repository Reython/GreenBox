import { useState } from 'react';
import { motion } from 'framer-motion';

interface Package {
  id: string;
  name: string;
  description: string;
  features: string[];
  prices: {
    guests50: number;
    guests100: number;
    guests200: number;
  };
  popular?: boolean;
}

const PACKAGES: Package[] = [
  {
    id: 'start',
    name: 'Старт',
    description: 'Идеально для небольших праздников и неформальных мероприятий',
    features: [
      'Фуршет формат',
      'Базовое меню (3 горячих + 2 закуски)',
      'Официанты (1 на 15 гостей)',
      'Скатерти и приборы',
      'Базовый декор',
    ],
    prices: {
      guests50: 150000,
      guests100: 280000,
      guests200: 520000,
    },
  },
  {
    id: 'celebration',
    name: 'Праздник',
    description: 'Полноценный банкет с расширенным меню и напитками',
    features: [
      'Банкет формат',
      'Расширенное меню (5 горячих + 4 закуски)',
      'Официанты (1 на 12 гостей)',
      'Премиум скатерти и декор',
      'Вино и шампанское',
      'Фотозона',
    ],
    prices: {
      guests50: 250000,
      guests100: 450000,
      guests200: 820000,
    },
    popular: true,
  },
  {
    id: 'luxury',
    name: 'Люкс',
    description: 'Премиальный сервис для особых случаев',
    features: [
      'Банкет формат',
      'Премиум меню (шеф-серия)',
      'Официанты (1 на 10 гостей)',
      'Шеф-повар на мероприятии',
      'Премиум алкоголь',
      'Живая музыка',
      'Профессиональный ведущий',
      'Авторский декор',
      'Фотозона и видеосъёмка',
    ],
    prices: {
      guests50: 450000,
      guests100: 800000,
      guests200: 1450000,
    },
  },
];

const PackageCards = () => {
  const [guestsCount, setGuestsCount] = useState<50 | 100 | 200>(100);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  return (
    <section id="packages" className="py-20 bg-chocolate">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-cormorant italic text-champagne mb-4">
            Пакеты услуг
          </h2>
          <p className="text-xl text-gold font-playfair">
            Выберите идеальный формат для вашего мероприятия
          </p>
        </motion.div>

        {/* Guests Count Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-brown rounded-lg p-1">
            {([50, 100, 200] as const).map((count) => (
              <button
                key={count}
                onClick={() => setGuestsCount(count)}
                className={`px-6 py-3 rounded-lg font-playfair transition-all ${
                  guestsCount === count
                    ? 'bg-gold text-champagne'
                    : 'text-champagne/70 hover:text-champagne'
                }`}
              >
                {count} гостей
              </button>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative p-8 rounded-2xl ${
                pkg.popular
                  ? 'bg-gradient-to-br from-gold/20 to-brown border-2 border-gold'
                  : 'bg-brown border border-gold/30'
              }`}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Popular Ribbon */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gold text-champagne px-6 py-1 rounded-full text-sm font-playfair shadow-lg">
                    Хит сезона
                  </div>
                </div>
              )}

              {/* Package Name */}
              <h3 className="text-3xl font-cormorant italic text-gold mb-3">
                {pkg.name}
              </h3>

              {/* Description */}
              <p className="text-champagne/70 mb-6 text-sm">
                {pkg.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-oswald text-gold mb-1">
                  {formatPrice(pkg.prices[`guests${guestsCount}`])} ₽
                </div>
                <p className="text-champagne/50 text-sm">
                  за {guestsCount} гостей
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-champagne/90 text-sm">
                    <span className="text-gold mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-lg font-playfair transition-all ${
                  pkg.popular
                    ? 'bg-gold hover:bg-gold/90 text-champagne shadow-lg hover:shadow-gold/30'
                    : 'border-2 border-gold text-gold hover:bg-gold/10'
                }`}
                onClick={() => {
                  const calculator = document.getElementById('calculator');
                  calculator?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Выбрать пакет
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackageCards;