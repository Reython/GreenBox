import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import axios from 'axios';

interface CalculatorData {
  eventType: string;
  guestsCount: number;
  foodFormat: string;
  extras: string[];
  eventDate: string;
  contactName: string;
  contactPhone: string;
}

interface PriceEstimate {
  min: number;
  max: number;
}

const EVENT_TYPES = [
  { id: 'wedding', icon: '🥂', label: 'Свадьба' },
  { id: 'corporate', icon: '🏢', label: 'Корпоратив' },
  { id: 'jubilee', icon: '🎂', label: 'Юбилей' },
  { id: 'buffet', icon: '🍸', label: 'Фуршет' },
  { id: 'conference', icon: '🎓', label: 'Конференция' },
  { id: 'birthday', icon: '🎊', label: 'День рождения' },
];

const FOOD_FORMATS = [
  { id: 'banquet', label: 'Банкет' },
  { id: 'buffet', label: 'Фуршет' },
  { id: 'coffee-break', label: 'Кофе-брейк' },
  { id: 'combo', label: 'Комбо' },
];

const EXTRAS = [
  { id: 'waiters', label: 'Официанты' },
  { id: 'decor', label: 'Декор стола' },
  { id: 'alcohol', label: 'Алкоголь' },
  { id: 'chef', label: 'Шеф-повар' },
  { id: 'music', label: 'Живая музыка' },
  { id: 'host', label: 'Ведущий' },
];

const PriceCalculator = () => {
  const [formData, setFormData] = useState<CalculatorData>({
    eventType: 'wedding',
    guestsCount: 50,
    foodFormat: 'banquet',
    extras: [],
    eventDate: '',
    contactName: '',
    contactPhone: '',
  });

  const [estimate, setEstimate] = useState<PriceEstimate | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waitersCount, setWaitersCount] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const priceControls = useAnimation();

  // Calculate waiters based on guests
  useEffect(() => {
    const waiters = Math.ceil(formData.guestsCount / 12);
    setWaitersCount(waiters);
  }, [formData.guestsCount]);

  // Set minimum date (14 days from today)
  useEffect(() => {
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 14);
    setFormData(prev => ({
      ...prev,
      eventDate: prev.eventDate || minDate.toISOString().split('T')[0],
    }));
  }, []);

  // 3D Tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max 8deg
    const rotateY = ((x - centerX) / centerX) * 8; // Max 8deg

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  // Calculate price estimate
  const calculateEstimate = async () => {
    setLoading(true);
    try {
      const response = await axios.post<PriceEstimate>('/api/calculator/estimate', {
        eventType: formData.eventType,
        guestsCount: formData.guestsCount,
        foodFormat: formData.foodFormat,
        extras: formData.extras,
        eventDate: formData.eventDate,
      });
      setEstimate(response.data);
      
      // Animate price counter
      await priceControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
      });
    } catch (error) {
      console.error('Error calculating estimate:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update estimate when form data changes
  useEffect(() => {
    if (formData.eventType && formData.guestsCount && formData.foodFormat) {
      calculateEstimate();
    }
  }, [formData.eventType, formData.guestsCount, formData.foodFormat, formData.extras, formData.eventDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/requests/create', formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting request:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleExtra = (extraId: string) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.includes(extraId)
        ? prev.extras.filter(e => e !== extraId)
        : [...prev.extras, extraId],
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(Math.round(price));
  };

  return (
    <section id="calculator" className="py-20 bg-chocolate min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-cormorant italic text-champagne mb-4">
            Рассчитайте стоимость
          </h2>
          <p className="text-xl text-gold font-playfair">
            Получите предварительный расчёт за 30 секунд
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Event Type */}
            <div className="bg-brown p-6 rounded-lg">
              <label className="block text-champagne mb-4 font-playfair text-lg">
                Тип мероприятия
              </label>
              <select
                value={formData.eventType}
                onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Guests Count */}
            <div className="bg-brown p-6 rounded-lg">
              <label className="block text-champagne mb-4 font-playfair text-lg">
                Количество гостей
              </label>
              <input
                type="range"
                min="30"
                max="1000"
                step="10"
                value={formData.guestsCount}
                onChange={(e) => setFormData({ ...formData, guestsCount: parseInt(e.target.value) })}
                className="w-full h-2 bg-gold/30 rounded-lg appearance-none cursor-pointer accent-gold"
              />
              <div className="flex justify-between mt-2 text-champagne">
                <span className="font-oswald text-2xl">{formData.guestsCount} гостей</span>
                <span className="text-gold">~{waitersCount} официантов</span>
              </div>
            </div>

            {/* Food Format */}
            <div className="bg-brown p-6 rounded-lg">
              <label className="block text-champagne mb-4 font-playfair text-lg">
                Формат обслуживания
              </label>
              <div className="grid grid-cols-2 gap-3">
                {FOOD_FORMATS.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => setFormData({ ...formData, foodFormat: format.id })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.foodFormat === format.id
                        ? 'border-gold bg-gold/20 text-champagne'
                        : 'border-gold/30 text-champagne/70 hover:border-gold/60'
                    }`}
                  >
                    {format.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div className="bg-brown p-6 rounded-lg">
              <label className="block text-champagne mb-4 font-playfair text-lg">
                Дополнительные услуги
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {EXTRAS.map((extra) => (
                  <button
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm ${
                      formData.extras.includes(extra.id)
                        ? 'border-gold bg-gold/20 text-champagne'
                        : 'border-gold/30 text-champagne/70 hover:border-gold/60'
                    }`}
                  >
                    {formData.extras.includes(extra.id) ? '✓' : ''} {extra.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Date */}
            <div className="bg-brown p-6 rounded-lg">
              <label className="block text-champagne mb-4 font-playfair text-lg">
                Дата мероприятия
              </label>
              <input
                type="date"
                value={formData.eventDate}
                min={new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
              />
            </div>
          </div>

          {/* Sticky Sidebar with 3D Card */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="bg-gradient-to-br from-brown to-chocolate p-8 rounded-2xl border border-gold/30 shadow-2xl"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.1s ease-out',
              }}
            >
              <h3 className="text-2xl font-cormorant italic text-gold mb-6 text-center">
                Ориентировочная стоимость
              </h3>

              {estimate && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={priceControls}
                  className="text-center mb-6"
                >
                  <div className="space-y-2">
                    <p className="text-champagne/70 text-sm">от</p>
                    <p className="text-4xl md:text-5xl font-oswald text-gold">
                      {formatPrice(estimate.min)} ₽
                    </p>
                    <p className="text-champagne/70 text-sm">до</p>
                    <p className="text-4xl md:text-5xl font-oswald text-gold">
                      {formatPrice(estimate.max)} ₽
                    </p>
                  </div>
                </motion.div>
              )}

              <p className="text-champagne/60 text-center text-sm mb-8">
                Точный расчёт с меню — за 2 часа
              </p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    required
                    className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                  />
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    required
                    className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold hover:bg-gold/90 text-champagne py-4 rounded-lg font-playfair text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-gold/20"
                  >
                    {loading ? 'Отправка...' : 'Позвоним сегодня'}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="text-5xl mb-4">🥂</div>
                  <h4 className="text-2xl font-cormorant italic text-gold mb-2">
                    Спасибо!
                  </h4>
                  <p className="text-champagne">
                    Мы перезвоним вам в течение 2 часов
                  </p>
                </motion.div>
              )}

              <p className="text-champagne/40 text-xs text-center mt-6">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceCalculator;