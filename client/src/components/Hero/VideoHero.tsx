import { motion } from 'framer-motion';

const VideoHero = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Text reveal animation variants
  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const title = 'Банкет, который запомнят навсегда';

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-chocolate/90" />
        {/* Placeholder for video - in production replace with actual video */}
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate via-brown to-chocolate animate-pulse" />
        
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNDOUE4NEMiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30" />
      </div>

      {/* Golden Border Frame */}
      <motion.div
        className="absolute inset-4 border-2 border-gold/40 pointer-events-none"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="text-center max-w-5xl mx-auto">
          {/* Title with letter reveal animation */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-cormorant italic text-champagne mb-6 leading-tight"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            {title.split('').map((letter, index) => (
              <motion.span key={index} variants={letterVariants}>
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gold font-playfair mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Выездное обслуживание от 30 до 1000 гостей. Шеф-повар, официанты, декор — всё включено.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <button
              onClick={scrollToCalculator}
              className="px-8 py-4 bg-gold hover:bg-gold/90 text-champagne font-playfair text-lg rounded-lg transition-all shadow-lg hover:shadow-gold/30"
            >
              Рассчитать стоимость
            </button>
            <button
              onClick={scrollToGallery}
              className="px-8 py-4 border-2 border-gold text-gold font-playfair text-lg rounded-lg hover:bg-gold/10 transition-all"
            >
              Смотреть работы
            </button>
          </motion.div>
        </div>
      </div>

      {/* Animated Champagne Glass with Bubbles */}
      <motion.div
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        {/* Champagne Glass SVG */}
        <svg
          width="40"
          height="60"
          viewBox="0 0 40 60"
          className="text-gold animate-bounce"
          style={{ animationDuration: '2s' }}
        >
          <path
            d="M10 5 Q5 15 5 25 Q5 35 20 40 Q35 35 35 25 Q35 15 30 5 L20 0 L10 5"
            fill="currentColor"
            opacity="0.8"
          />
          <path
            d="M20 40 L20 55"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M15 55 Q20 60 25 55"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Bubbles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gold/60"
            style={{
              left: `${15 + Math.random() * 10}px`,
              bottom: `${5 + i * 8}px`,
            }}
            animate={{
              y: [0, -30 - i * 10],
              opacity: [0.6, 0],
              scale: [1, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeOut',
            }}
          />
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-gold rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default VideoHero;