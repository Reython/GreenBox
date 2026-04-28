import nodemailer from 'nodemailer';

const SMTP_HOST = process.env.SMTP_HOST || 'smtp.yandex.ru';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASSWORD = process.env.SMTP_PASSWORD || '';
const SMTP_FROM = process.env.SMTP_FROM || 'no-reply@grand-banket.ru';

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
}

// Create email transporter
const createTransporter = () => {
  if (!SMTP_USER || !SMTP_PASSWORD) {
    console.warn('Email not configured, skipping');
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: false, // TLS
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASSWORD,
    },
  });
};

// Send confirmation email to client
export const sendConfirmationEmail = async (data: EventRequestData): Promise<void> => {
  try {
    const transporter = createTransporter();
    if (!transporter || !data.contactEmail) {
      console.warn('Email not configured or no email provided, skipping');
      return;
    }

    const html = generateEmailTemplate(data);

    await transporter.sendMail({
      from: SMTP_FROM,
      to: data.contactEmail,
      subject: 'Ваша заявка на банкет — Гранд Банкет',
      html,
    });

    console.log('Confirmation email sent to:', data.contactEmail);
  } catch (error) {
    console.error('Email sending error:', error);
    // Don't throw error - we don't want to break the main flow
  }
};

// Generate beautiful HTML email template
const generateEmailTemplate = (data: EventRequestData): string => {
  const eventType = getEventTypeName(data.eventType);
  const priceRange = `${formatPrice(data.priceMin)} — ${formatPrice(data.priceMax)} ₽`;
  const extras = data.extras.length > 0 
    ? data.extras.map(e => getExtraName(e)).join(', ') 
    : 'Без дополнительных услуг';

  return `
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Georgia', serif;
      background-color: #1C1108;
      color: #F8F3EC;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    .header {
      text-align: center;
      padding: 40px 0;
      border-bottom: 1px solid #C9A84C;
    }
    .logo {
      font-size: 32px;
      color: #C9A84C;
      font-style: italic;
      margin-bottom: 10px;
    }
    .tagline {
      color: #8B6914;
      font-size: 14px;
      letter-spacing: 2px;
    }
    .content {
      padding: 40px 0;
    }
    .greeting {
      font-size: 24px;
      color: #C9A84C;
      margin-bottom: 20px;
    }
    .message {
      line-height: 1.8;
      font-size: 16px;
      color: #F8F3EC;
    }
    .details {
      background-color: #3D2B1A;
      padding: 30px;
      margin: 30px 0;
      border-left: 3px solid #C9A84C;
    }
    .detail-item {
      margin: 15px 0;
      font-size: 16px;
    }
    .detail-label {
      color: #C9A84C;
      font-weight: bold;
    }
    .detail-value {
      color: #F8F3EC;
    }
    .price {
      font-size: 28px;
      color: #C9A84C;
      font-weight: bold;
      margin-top: 20px;
    }
    .cta {
      text-align: center;
      padding: 40px 0;
    }
    .phone {
      font-size: 24px;
      color: #C9A84C;
      text-decoration: none;
    }
    .footer {
      text-align: center;
      padding: 30px 0;
      border-top: 1px solid #C9A84C;
      font-size: 12px;
      color: #8B6914;
    }
    .signature {
      margin-top: 30px;
      font-style: italic;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">Гранд Банкет</div>
      <div class="tagline">КАЖДЫЙ ПРАЗДНИК — ШЕДЕВР</div>
    </div>
    
    <div class="content">
      <h2 class="greeting">Уважаемая(ый), ${data.contactName}!</h2>
      
      <p class="message">
        Благодарим вас за интерес к нашему сервису. Мы получили вашу заявку на ${eventType.toLowerCase()} 
        и уже начали подготовку персонализированного предложения.
      </p>
      
      <div class="details">
        <div class="detail-item">
          <span class="detail-label">Тип мероприятия:</span>
          <span class="detail-value">${eventType}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Количество гостей:</span>
          <span class="detail-value">${data.guestsCount} человек</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Формат обслуживания:</span>
          <span class="detail-value">${getFoodFormatName(data.foodFormat)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Дата мероприятия:</span>
          <span class="detail-value">${formatDate(data.eventDate)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Дополнительные услуги:</span>
          <span class="detail-value">${extras}</span>
        </div>
        
        <div class="price">
          Ориентировочная стоимость: ${priceRange}
        </div>
      </div>
      
      <p class="message">
        Наш менеджер свяжется с вами в течение 2 часов для уточнения деталей и обсуждения меню. 
        Мы подготовим для вас точный расчёт с учётом всех ваших пожеланий.
      </p>
      
      <div class="cta">
        <p style="color: #C9A84C; margin-bottom: 10px;">По любым вопросам:</p>
        <a href="tel:+78129442781" class="phone">+7 (812) 944-27-81</a>
        <p style="margin-top: 10px; color: #8B6914;">Елена Соколова</p>
      </div>
      
      <div class="signature">
        С уважением,<br>
        команда Гранд Банкет
      </div>
    </div>
    
    <div class="footer">
      <p>Выездное ресторанное обслуживание | Санкт-Петербург</p>
      <p>От 30 до 1000 гостей</p>
      <p style="margin-top: 20px;">
        <a href="mailto:sokolova@grand-banket.ru" style="color: #8B6914; text-decoration: none;">sokolova@grand-banket.ru</a>
      </p>
    </div>
  </div>
</body>
</html>
`;
};

// Helper functions
const getEventTypeName = (type: string): string => {
  const names: Record<string, string> = {
    wedding: 'Свадьба',
    corporate: 'Корпоратив',
    jubilee: 'Юбилей',
    buffet: 'Фуршет',
    conference: 'Конференция',
    birthday: 'День рождения',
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

const getExtraName = (extra: string): string => {
  const names: Record<string, string> = {
    waiters: 'Официанты',
    decor: 'Декор стола',
    alcohol: 'Алкоголь',
    chef: 'Шеф-повар',
    music: 'Живая музыка',
    host: 'Ведущий',
  };
  return names[extra] || extra;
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