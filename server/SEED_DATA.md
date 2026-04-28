# Seed Data for Grand Banquet

Этот файл содержит SQL-запросы для заполнения базы данных тестовыми данными.

## Gallery Items

```sql
-- Featured wedding
INSERT INTO gallery_items (event_type, title, guests_count, photo_urls, event_date, is_featured) VALUES
('wedding', 'Свадьба Анны и Михаила', 120, ARRAY['/photos/wedding1-1.jpg', '/photos/wedding1-2.jpg', '/photos/wedding1-3.jpg'], '2024-06-15', true),
('wedding', 'Свадьба в усадьбе', 80, ARRAY['/photos/wedding2-1.jpg', '/photos/wedding2-2.jpg'], '2024-07-20', true),

-- Corporate events
('corporate', 'Корпоратив Газпром', 350, ARRAY['/photos/corporate1-1.jpg', '/photos/corporate1-2.jpg', '/photos/corporate1-3.jpg'], '2024-05-25', true),
('corporate', 'Новогодний вечер Сбербанк', 200, ARRAY['/photos/corporate2-1.jpg', '/photos/corporate2-2.jpg'], '2023-12-20', true),

-- Jubilees
('jubilee', 'Юбилей 50 лет', 60, ARRAY['/photos/jubilee1-1.jpg', '/photos/jubilee1-2.jpg'], '2024-04-10', false),
('jubilee', 'Юбилей компании', 150, ARRAY['/photos/jubilee2-1.jpg', '/photos/jubilee2-2.jpg'], '2024-03-15', false),

-- Buffets
('buffet', 'Фуршет на конференции', 100, ARRAY['/photos/buffet1-1.jpg', '/photos/buffet1-2.jpg'], '2024-02-20', false),
('buffet', 'Презентация продукта', 50, ARRAY['/photos/buffet2-1.jpg'], '2024-01-25', false),

-- Birthdays
('birthday', 'День рождения на природе', 40, ARRAY['/photos/birthday1-1.jpg', '/photos/birthday1-2.jpg'], '2024-08-10', false);
```

## Pricing Configurations

```sql
-- Base pricing configurations
INSERT INTO pricing_config (event_type, base_price_per_guest, season_coefficient) VALUES
('wedding', 4500, '{"winter": 1.35, "spring": 1.0, "summer": 1.15, "autumn": 1.2}'::jsonb),
('corporate', 3800, '{"winter": 1.0, "spring": 1.0, "summer": 1.1, "autumn": 1.0}'::jsonb),
('jubilee', 4200, '{"winter": 1.0, "spring": 1.0, "summer": 1.15, "autumn": 1.0}'::jsonb),
('buffet', 2800, '{"winter": 0.9, "spring": 1.0, "summer": 1.1, "autumn": 1.0}'::jsonb),
('conference', 2500, '{"winter": 1.0, "spring": 1.0, "summer": 1.0, "autumn": 1.0}'::jsonb),
('birthday', 3500, '{"winter": 1.0, "spring": 1.0, "summer": 1.15, "autumn": 1.0}'::jsonb);
```

## Sample Event Requests

```sql
-- Sample requests for testing
INSERT INTO event_requests (event_type, guests_count, food_format, extras, event_date, price_min, price_max, contact_name, contact_phone, contact_email, company_name, status) VALUES
('wedding', 120, 'banquet', ARRAY['waiters', 'decor', 'alcohol', 'music'], '2024-12-25', 520000, 780000, 'Елена Петрова', '+79001234567', 'elena@example.com', NULL, 'new'),
('corporate', 200, 'buffet', ARRAY['waiters', 'music'], '2025-01-15', 280000, 420000, 'Иван Иванов', '+79009876543', 'ivan@company.ru', 'ООО Технологии', 'new'),
('jubilee', 80, 'banquet', ARRAY['decor', 'chef'], '2024-11-20', 380000, 520000, 'Мария Сидорова', '+79005554433', 'maria@example.com', NULL, 'new');
```

## Как запустить seed

### Вариант 1: Через Prisma Studio

```bash
cd server
npx prisma studio
```

Откройте http://localhost:5555 и добавьте данные вручную.

### Вариант 2: Через SQL-клиент

Подключитесь к PostgreSQL и выполните SQL-запросы выше.

### Вариант 3: Через seed-скрипт

Создайте файл `server/prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Add gallery items
  await prisma.galleryItem.createMany({
    data: [
      {
        eventType: 'wedding',
        title: 'Свадьба Анны и Михаила',
        guestsCount: 120,
        photoUrls: ['/photos/wedding1-1.jpg', '/photos/wedding1-2.jpg'],
        eventDate: new Date('2024-06-15'),
        isFeatured: true,
      },
      // ... more items
    ],
  });

  // Add pricing configs
  await prisma.pricingConfig.createMany({
    data: [
      {
        eventType: 'wedding',
        basePricePerGuest: 4500,
        seasonCoefficient: { winter: 1.35, spring: 1.0, summer: 1.15, autumn: 1.2 },
      },
      // ... more configs
    ],
  });

  console.log('Seed completed!');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
```

Запустите:
```bash
cd server
npx tsx prisma/seed.ts
```

## Placeholder Photos

Для разработки можно использовать placeholder-изображения. Замените пути на реальные фото:

- `/photos/wedding1-1.jpg` → реальные фото свадеб
- `/photos/corporate1-1.jpg` → реальные фото корпоративов
- и т.д.

Или используйте сервисы placeholder-изображений:
- `https://via.placeholder.com/800x600`
- `https://picsum.photos/800/600`
- `https://source.unsplash.com/800x600/?wedding`