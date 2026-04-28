# Гранд Банкет — Кейтеринг и банкеты

Полноценный лендинг для кейтеринговой компании «Гранд Банкет» (Санкт-Петербург) с интерактивным калькулятором стоимости и интеграциями.

## 🎨 Дизайн

**Стиль:** Dark Luxury Restaurant

**Цветовая палитра:**
- `#1C1108` — шоколад (фон)
- `#C9A84C` — матовое золото (акцент)
- `#F8F3EC` — шампань (текст)
- `#3D2B1A` — тёплый коричневый (карточки)
- `#8B6914` — бронза (secondary)

**Шрифты:**
- Cormorant Garamond — заголовки
- Playfair Display — подзаголовки
- Lato — основной текст
- Oswald — цены и цифры

## 🏗️ Стек

### Клиент
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (анимации)
- Axios (HTTP-запросы)

### Сервер
- Node.js + Express + TypeScript
- PostgreSQL + Prisma ORM
- Redis (кеширование)
- Nodemailer (email уведомления)
- node-telegram-bot-api (Telegram)
- Axios (AmoCRM webhook)

## 📁 Структура

```
grand-banquet/
├── client/                 # React-клиент
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero/      # Видео-герой
│   │   │   ├── Calculator/# Калькулятор стоимости
│   │   │   ├── Gallery/   # Галерея с Masonry
│   │   │   ├── Packages/  # Пакеты услуг
│   │   │   ├── Team/      # Команда (3D flip cards)
│   │   │   ├── Clients/   # Корпоративные клиенты
│   │   │   ├── FAQ/       # FAQ Accordion
│   │   │   └── CTA/       # Финальный CTA
│   │   └── App.tsx
│   └── package.json
│
└── server/                # Express-сервер
    ├── src/
    │   ├── routes/
    │   │   ├── calculator.ts    # Расчёт цен
    │   │   ├── requests.ts     # Заявки
    │   │   ├── gallery.ts      # Галерея
    │   │   └── admin.ts        # Админ-панель
    │   ├── services/
    │   │   ├── pricing.ts      # Бизнес-логика цен
    │   │   ├── amocrm.ts       # Интеграция AmoCRM
    │   │   ├── telegram.ts     # Telegram-уведомления
    │   │   └── email.ts        # Email-уведомления
    │   ├── prisma/
    │   │   └── schema.prisma   # БД-схема
    │   └── index.ts
    └── package.json
```

## 🚀 Установка и запуск

### Требования
- Node.js 18+
- PostgreSQL 14+
- Redis (опционально)

### 1. Клонирование и установка

```bash
# Клонировать репозиторий
git clone <repository-url>
cd grand-banquet

# Установить зависимости клиента
cd client
npm install

# Установить зависимости сервера
cd ../server
npm install
```

### 2. Настройка окружения

Скопировать и отредактировать `.env` файлы:

**Server `.env`:**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/grand_banquet"
REDIS_URL="redis://localhost:6379"
PORT=3001

# AmoCRM
AMOCRM_ACCESS_TOKEN="your_token"
AMOCRM_DOMAIN="grandbanquet"

# Telegram
TELEGRAM_BOT_TOKEN="your_bot_token"
TELEGRAM_CHAT_ID="your_chat_id"

# Email
SMTP_HOST="smtp.yandex.ru"
SMTP_PORT=587
SMTP_USER="your_email"
SMTP_PASSWORD="your_password"
SMTP_FROM="no-reply@grand-banket.ru"
```

### 3. Инициализация БД

```bash
cd server
# Генерация Prisma Client
npx prisma generate

# Миграции
npx prisma migrate dev

# (опционально) Prisma Studio
npx prisma studio
```

### 4. Запуск

```bash
# Терминал 1 — сервер
cd server
npm run dev

# Терминал 2 — клиент
cd client
npm run dev
```

Приложение будет доступно:
- Клиент: `http://localhost:5173`
- Сервер: `http://localhost:3001`
- API: `http://localhost:3001/api`

## 📡 API

### Calculator

**POST** `/api/calculator/estimate`
```json
{
  "eventType": "wedding",
  "guestsCount": 100,
  "foodFormat": "banquet",
  "extras": ["waiters", "decor"],
  "eventDate": "2024-12-25"
}
```

**Response:**
```json
{
  "min": 382500,
  "max": 517500,
  "breakdown": {
    "basePrice": 450000,
    "extrasPrice": 67500,
    "seasonCoefficient": 1.4
  }
}
```

### Requests

**POST** `/api/requests/create`
```json
{
  "eventType": "wedding",
  "guestsCount": 100,
  "foodFormat": "banquet",
  "extras": ["waiters"],
  "eventDate": "2024-12-25",
  "contactName": "Иван Иванов",
  "contactPhone": "+79001234567",
  "contactEmail": "ivan@example.com",
  "companyName": "ООО Ромашка"
}
```

**Response:**
```json
{
  "success": true,
  "requestId": 1,
  "estimate": {
    "min": 382500,
    "max": 517500
  }
}
```

### Gallery

**GET** `/api/gallery?type=wedding&page=1&limit=12`

**Response:**
```json
{
  "items": [...],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 45,
    "totalPages": 4
  }
}
```

### Admin

**GET** `/api/admin/pricing` — все конфигурации цен
**PUT** `/api/admin/pricing/:eventType` — обновить цены

## 💰 Логика расчёта цен

```
basePrice = BASE_PER_GUEST[eventType] × guests × FOOD_FORMAT_MULTIPLIER
extrasPrice = sum(selected_extras)
seasonCoefficient = getSeason(date) // 0.9–1.4

min = basePrice × 0.85 × seasonCoefficient
max = (basePrice + extrasPrice) × 1.15 × seasonCoefficient
```

**Сезонные коэффициенты:**
- Декабрь (20-31): 1.4
- Январь (1-10): 1.35
- Май-сентябрь: 1.15–1.25
- Февраль-март: 0.9
- Остальное: 1.0

## 🔔 Интеграции

При новой заявке автоматически:
1. ✅ Запись в PostgreSQL
2. ✅ Создание сделки в AmoCRM
3. ✅ Telegram-уведомление Елене
4. ✅ Email-подтверждение клиенту

## 🎯 Особенности

### Калькулятор
- Sticky sidebar на десктопе
- 3D perspective эффект (tilt)
- Real-time расчёт через API
- Валидация (минимум 14 дней до события)
- Range slider 30–1000 гостей

### Галерея
- Masonry grid (3/2/1 колонки)
- Фильтры по типу мероприятия
- Lightbox с навигацией
- Infinite scroll

### Команда
- 3D flip cards при hover
- Лицевая + оборотная сторона
- Анимация 0.6s

### Корпоративные клиенты
- Бесконечный marquee логотипов
- 3 отзыва с фото

## 🛠️ Сборка

```bash
# Клиент
cd client
npm run build

# Сервер
cd server
npm run build

# Продакшн
cd server
npm start
```

## 📄 Лицензия

Коммерческий проект для Гранд Банкет.

---

**Контакты:**
- 📞 +7 (812) 944-27-81
- 📧 sokolova@grand-banket.ru
- 📍 Санкт-Петербург