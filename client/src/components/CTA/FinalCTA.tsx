import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const FinalCTA = () => {
  const [formData, setFormData] = useState({
    eventType: 'wedding',
    eventDate: '',
    guestsCount: '',
    contactPhone: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post('/api/requests/create', {
        ...formData,
        guestsCount: parseInt(formData.guestsCount) || 50,
        foodFormat: 'banquet',
        extras: [],
        contactName: 'Клиент',
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting request:', error);
    } finally {
      setLoading(false);
    }
  };

  const EVENT_TYPES = [
    { id: 'wedding', label: 'Свадьба' },
    { id: 'corporate', label: 'Корпоратив' },
    { id: 'jubilee', label: 'Юбилей' },
    { id: 'buffet', label: 'Фуршет' },
    { id: 'birthday', label: 'День рождения' },
  ];

  // Set minimum date (14 days from today)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 14);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate via-brown to-chocolate" />
        <div className="absolute inset-0 bg-chocolate/90" />
        
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNDOUE4NEMiIGZpbGwtb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==')] opacity-30" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-cormorant italic text-champagne mb-6">
              Ваш праздник заслуживает лучшего
            </h2>
            
            <p className="text-xl text-gold font-playfair mb-8">
              Оставьте заявку, и мы подготовим персональное предложение для вашего мероприятия
            </p>

            {/* Urgency Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="inline-block bg-gold/20 border border-gold/50 rounded-lg px-6 py-4 mb-8"
            >
              <p className="text-gold font-playfair">
                ⚡ Декабрь уже занят на 80%. Даты разбирают быстро.
              </p>
            </motion.div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-champagne/70 text-sm">Телефон</p>
                  <a href="tel:+78129442781" className="text-gold font-playfair text-lg hover:text-champagne transition-colors">
                    +7 (812) 944-27-81
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-champagne/70 text-sm">Email</p>
                  <a href="mailto:sokolova@grand-banket.ru" className="text-gold font-playfair text-lg hover:text-champagne transition-colors">
                    sokolova@grand-banket.ru
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="bg-brown p-8 rounded-2xl border border-gold/30 shadow-2xl">
                <h3 className="text-2xl font-cormorant italic text-gold mb-6 text-center">
                  Оставить заявку
                </h3>

                <div className="space-y-5">
                  {/* Event Type */}
                  <div>
                    <label className="block text-champagne mb-2 font-playfair">
                      Тип мероприятия
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-champagne mb-2 font-playfair">
                      Дата мероприятия
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      min={minDate.toISOString().split('T')[0]}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      required
                      className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                    />
                  </div>

                  {/* Guests Count */}
                  <div>
                    <label className="block text-champagne mb-2 font-playfair">
                      Количество гостей
                    </label>
                    <input
                      type="number"
                      min="30"
                      max="1000"
                      placeholder="Например: 100"
                      value={formData.guestsCount}
                      onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                      required
                      className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-champagne mb-2 font-playfair">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      value={formData.contactPhone}
                      onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                      required
                      className="w-full bg-chocolate text-champagne p-4 rounded-lg border-2 border-gold/30 focus:border-gold outline-none font-lato"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold hover:bg-gold/90 text-champagne py-4 rounded-lg font-playfair text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-gold/30"
                  >
                    {loading ? 'Отправка...' : 'Получить расчёт'}
                  </button>
                </div>

                <p className="text-champagne/40 text-xs text-center mt-6">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brown p-12 rounded-2xl border border-gold/30 text-center"
              >
                <div className="text-6xl mb-6">🥂</div>
                <h3 className="text-3xl font-cormorant italic text-gold mb-4">
                  Спасибо за заявку!
                </h3>
                <p className="text-champagne text-lg mb-6">
                  Мы свяжемся с вами в течение 2 часов
                </p>
                <p className="text-champagne/70">
                  Перезвоним: +7 (812) 944-27-81
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;