import TelegramBot from 'node-telegram-bot-api';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

let bot: TelegramBot | null = null;

// Initialize bot if token is provided
if (TELEGRAM_BOT_TOKEN) {
  bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: false });
}

interface EventRequestData {
  eventType: string;
  guestsCount: number;
  foodFormat: string;
  extras: string[];
  eventDate: string;
  priceMin: number;
  priceMax: number;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  companyName?: string;
}

// Send notification to Telegram
export const sendTelegramNotification = async (data: EventRequestData): Promise<void> => {
  try {
    if (!bot || !TELEGRAM_CHAT_ID) {
      console.warn('Telegram not configured, skipping notification');
      return;
    }

    const message = formatTelegramMessage(data);
    
    await bot.sendMessage(TELEGRAM_CHAT_ID, message, {
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    });

    console.log('Telegram notification sent');
  } catch (error) {
    console.error('Telegram notification error:', error);
    // Don't throw error - we don't want to break the main flow
  }
};

// Format message for Telegram
const formatTelegramMessage = (data: EventRequestData): string => {
  const eventType = getEventTypeName(data.eventType);
  const priceRange = `${formatPrice(data.priceMin)} — ${formatPrice(data.priceMax)}`;
  const extras = data.extras.length > 0 ? data.extras.join(', ') : 'Без допуслуг';
  
  let message = `
🥂 <b>Новая заявка на банкет!</b>

━━━━━━━━━━━━━━━━━━

📋 <b>Тип:</b> ${eventType}
👥 <b>Гостей:</b> ${data.guestsCount}
🍽️ <b>Формат:</b> ${getFoodFormatName(data.foodFormat)}
📅 <b>Дата:</b> ${formatDate(data.eventDate)}
💰 <b>Бюджет:</b> ${priceRange} ₽

<b>Допуслуги:</b>
${extras}

━━━━━━━━━━━━━━━━━━

👤 <b>Клиент:</b> ${data.contactName}
📞 <b>Телефон:</b> ${data.contactPhone}
`;

  if (data.contactEmail) {
    message += `📧 <b>Email:</b> ${data.contactEmail}\n`;
  }

  if (data.companyName) {
    message += `🏢 <b>Компания:</b> ${data.companyName}\n`;
  }

  message += `
━━━━━━━━━━━━━━━━━━

⚡ <i>Позвоните в течение 2 часов!</i>
`;

  return message;
};

// Helper functions
const getEventTypeName = (type: string): string => {
  const names: Record<string, string> = {
    wedding: 'Свадьба 💒',
    corporate: 'Корпоратив 🏢',
    jubilee: 'Юбилей 🎂',
    buffet: 'Фуршет 🍸',
    conference: 'Конференция 🎓',
    birthday: 'День рождения 🎊',
  };
  return names[type] || type;
};

const getFoodFormatName = (format: string): string => {
  const names: Record<string, string> = {
    banquet: 'Банкет',
    buffet: 'Фуршет',
    'coffee-break': 'Кофе-брейк',
    combo: 'Комбо',
  };
  return names[format] || format;
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU').format(Math.round(price));
};

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};