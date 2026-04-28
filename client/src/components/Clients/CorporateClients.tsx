import { motion } from 'framer-motion';

const CLIENT_LOGOS = [
  { name: 'Газпром', icon: '🔵' },
  { name: 'Сбербанк', icon: '🟢' },
  { name: 'ВТБ', icon: '🔵' },
  { name: 'Ростелеком', icon: '🟠' },
  { name: 'L\'Oreal', icon: '🔴' },
  { name: 'Яндекс', icon: '🟡' },
  { name: 'Сбер', icon: '🟢' },
  { name: 'Тинькофф', icon: '🟣' },
];

const TESTIMONIALS = [
  {
    name: 'Анна Михайлова',
    position: 'HR-директор',
    company: 'Газпром',
    photo: '/clients/gazprom.jpg',
    text: 'Гранд Банкет организовал наш корпоратив на 350 гостей. Всё было идеально! Еда превосходная, сервис на высшем уровне. Гости были в восторге.',
  },
  {
    name: 'Дмитрий Волков',
    position: 'Event-менеджер',
    company: 'Сбербанк',
    photo: '/clients/sberbank.jpg',
    text: 'Работаем с Гранд Банкетом уже 3 года. Каждый раз превышают ожидания. Особенно нравится авторский декор и живая музыка.',
  },
  {
    name: 'Елена Красникова',
    position: 'Директор по развитию',
    company: 'L\'Oreal',
    photo: '/clients/loreal.jpg',
    text: 'Прекрасный сервис и внимание к деталям. Шеф-подарил нам незабываемые гастрономические впечатления. Рекомендую!',
  },
];

const CorporateClients = () => {
  return (
    <section id="clients" className="py-20 bg-chocolate overflow-hidden">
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
            Нам доверяют
          </h2>
          <p className="text-xl text-gold font-playfair">
            Партнёрские отношения с ведущими компаниями
          </p>
        </motion.div>

        {/* Logo Marquee */}
        <div className="mb-20 overflow-hidden">
          <motion.div
            className="flex gap-12"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Duplicate logos for seamless loop */}
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className="w-24 h-24 rounded-full bg-brown flex items-center justify-center border-2 border-gold/30 group-hover:border-gold group-hover:shadow-gold/20 transition-all duration-300">
                  <span className="text-4xl">{client.icon}</span>
                </div>
                <span className="text-champagne/50 text-sm group-hover:text-gold transition-colors">
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-brown p-8 rounded-xl border border-gold/20 hover:border-gold/50 transition-colors"
            >
              {/* Quote Icon */}
              <div className="text-gold/30 text-6xl font-serif mb-4">"</div>
              
              {/* Text */}
              <p className="text-champagne/90 mb-6 leading-relaxed">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Photo Placeholder */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-brown flex items-center justify-center border border-gold/30">
                  <span className="text-2xl">👤</span>
                </div>
                
                {/* Info */}
                <div>
                  <h4 className="text-gold font-playfair">{testimonial.name}</h4>
                  <p className="text-champagne/70 text-sm">{testimonial.position}</p>
                  <p className="text-gold/60 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CorporateClients;