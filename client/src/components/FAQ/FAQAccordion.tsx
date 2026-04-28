import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'За сколько времени нужно бронировать банкет?',
    answer: 'Рекомендуем бронировать минимум за 2-3 месяца, особенно для свадеб и крупных корпоративов. Для небольших мероприятий (до 50 гостей) возможно бронирование за 2-4 недели.',
  },
  {
    question: 'Что входит в стоимость?',
    answer: 'Базовая стоимость включает: выезд шеф-повара и официантов, меню согласно выбранному пакету, скатерти, приборы, сервировку. Дополнительно можно заказать: декор, алкоголь, живую музыку, ведущего, фотозону.',
  },
  {
    question: 'Работаете ли вы с нестандартными локациями?',
    answer: 'Да! Мы организуем банкеты в любом месте: на природе, в loft-пространствах, на крышах, в загородных домах. Наша команда адаптируется под любые условия.',
  },
  {
    question: 'Можно ли внести изменения в меню?',
    answer: 'Конечно! Меню можно адаптировать под ваши пожелания: учесть аллергии, диетические ограничения, предпочтения гостей. Шеф-подарок подготовит индивидуальное предложение.',
  },
  {
    question: 'Как работает оплата?',
    answer: 'Оплата производится в два этапа: 50% предоплаты при бронировании, остальные 50% — за 3 дня до мероприятия. Принимаем безналичный расчёт для юрлиц и перевод для физлиц.',
  },
  {
    question: 'Есть ли выезд на природу?',
    answer: 'Да, мы специализируемся на выездном обслуживании. Организуем банкеты на природе, в палатках, на открытом воздухе. Обеспечиваем всё необходимое оборудование.',
  },
  {
    question: 'Что если пойдёт дождь?',
    answer: 'Для мероприятий на природе всегда имеем запасной план: шатры, навесы, альтернативные локации. Предлагаем застраховаться от непогоды при бронировании.',
  },
  {
    question: 'Можно ли попробовать блюда перед заказом?',
    answer: 'Да, для крупных мероприятий (от 100 гостей) предлагаем дегустацию по предварительной записи. Это поможет убедиться в качестве и выбрать идеальное меню.',
  },
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-brown">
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
            Частые вопросы
          </h2>
          <p className="text-xl text-gold font-playfair">
            Всё, что вы хотели знать о нашем сервисе
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-chocolate rounded-xl border border-gold/20 overflow-hidden"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg font-playfair text-champagne pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-gold flex items-center justify-center text-gold"
                >
                  <span className="text-xl font-light">+</span>
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2">
                      <p className="text-champagne/80 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-champagne/70 mb-4">
            Не нашли ответ на свой вопрос?
          </p>
          <a
            href="tel:+78129442781"
            className="inline-flex items-center gap-2 text-gold hover:text-champagne transition-colors font-playfair text-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +7 (812) 944-27-81
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQAccordion;