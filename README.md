# EMERALD - Премиальная корпусная мебель

Современный сайт для производителя премиальной корпусной мебели из натурального шпона.

![EMERALD](public/assets/images/emerald-hero-wardrobe-1763112113556.jpg)

## 🌟 Особенности

- **Премиальный дизайн** - современный, элегантный интерфейс
- **Fullscreen видео** на главной странице - cinematic презентация гардеробной
- **Адаптивная верстка** - оптимизация для мобильных устройств, планшетов и десктопов
- **Плавные анимации** - современные CSS transitions и animations
- **SEO оптимизация** - семантический HTML5, мета-теги
- **Accessibility** - aria-labels, keyboard navigation
- **Высокая производительность** - оптимизированные изображения и код

## 📋 Содержание

- [Демо](#демо)
- [Технологии](#технологии)
- [Установка](#установка)
- [Использование](#использование)
- [Структура проекта](#структура-проекта)
- [Разработка](#разработка)
- [Деплой](#деплой)
- [Лицензия](#лицензия)

## 🚀 Демо

Сайт включает:

- **Hero-секция** с premium видео гардеробной системы
- **О компании** - краткое описание EMERALD
- **7 категорий мебели**:
  - Кухни
  - Столовые
  - Гостиные
  - Кабинеты
  - Прихожие
  - Спальни
  - Детские
- **Новинки коллекции 2025**
- **Footer** с контактами и формой подписки

## 🛠 Технологии

- **Frontend:**
  - HTML5 (семантическая разметка)
  - CSS3 (Grid, Flexbox, Animations)
  - Vanilla JavaScript (ES6+)
  - Google Fonts (Inter)

- **Backend:**
  - Node.js
  - Express.js

- **Инструменты:**
  - Git
  - npm

## 📦 Установка

### Требования

- Node.js >= 18.0.0
- npm или yarn

### Шаги установки

1. **Клонируйте репозиторий:**

```bash
git clone https://github.com/yourusername/emerald-furniture.git
cd emerald-furniture
```

2. **Установите зависимости:**

```bash
npm install
```

3. **Настройте переменные окружения (опционально):**

```bash
cp .env.example .env
```

Отредактируйте `.env` файл по необходимости.

## 🎯 Использование

### Запуск в режиме разработки

```bash
npm run dev
```

Сайт будет доступен по адресу: `http://localhost:3000`

### Запуск в production режиме

```bash
npm start
```

## 📁 Структура проекта

```
emerald-furniture/
├── public/                     # Статические файлы
│   ├── index.html             # Главная страница
│   ├── css/
│   │   └── style.css          # Основные стили
│   ├── js/
│   │   └── main.js            # JavaScript логика
│   └── assets/
│       ├── images/            # Изображения (10 файлов)
│       └── videos/            # Видео (1 файл)
├── server.js                  # Express сервер
├── package.json               # Зависимости проекта
├── .gitignore                 # Git ignore файл
├── .env.example               # Пример переменных окружения
└── README.md                  # Документация
```

## 🎨 Дизайн

### Цветовая палитра

```css
--emerald-primary: #2c3e50    /* Темно-синий/графит */
--emerald-gold: #d4af37       /* Благородное золото */
--emerald-wood: #8b7355       /* Натуральный шпон */
--color-background: #ffffff   /* Белый */
--color-secondary: #f8f8f6    /* Светлый беж */
--color-accent: #3d5a45       /* Изумрудный */
```

### Типографика

- **Основной шрифт:** Inter (Google Fonts)
- **Вес:** 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)

## 💻 Разработка

### Добавление нового раздела

1. Откройте `public/index.html`
2. Добавьте новую секцию после существующих
3. Стилизуйте её в `public/css/style.css`
4. При необходимости добавьте интерактивность в `public/js/main.js`

### Добавление новых изображений

Разместите изображения в `public/assets/images/` и обновите пути в HTML.

### API endpoints

Сервер предоставляет следующие endpoints:

- `GET /` - главная страница
- `POST /api/contact` - обработка формы обратной связи

### Форма обратной связи

Для интеграции с email сервисом (например, SendGrid, Nodemailer):

1. Установите необходимые пакеты
2. Настройте переменные окружения в `.env`
3. Обновите `/api/contact` endpoint в `server.js`

## 🚀 Деплой

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Railway / Render / Heroku

1. Создайте новый проект
2. Подключите GitHub репозиторий
3. Укажите команду запуска: `npm start`
4. Установите переменные окружения (если требуется)

### VPS / Dedicated Server

```bash
# Установите зависимости
npm install --production

# Используйте PM2 для управления процессом
npm install -g pm2
pm2 start server.js --name emerald
pm2 save
pm2 startup
```

## 📝 TODO

- [ ] Интеграция с CMS (Strapi, Contentful)
- [ ] Многоязычность (i18n)
- [ ] Форма расчета стоимости мебели
- [ ] Галерея проектов с фильтрацией
- [ ] 3D конфигуратор мебели
- [ ] Интеграция с CRM системой
- [ ] Онлайн-консультант / чат
- [ ] Блог / новости
- [ ] Google Analytics / Yandex Metrika
- [ ] Оптимизация изображений (WebP, lazy loading)

## 🤝 Contributing

Contributions, issues и feature requests приветствуются!

## 📄 Лицензия

MIT License - см. файл [LICENSE](LICENSE)

## 👤 Автор

**EMERALD Team**

- Website: [emerald-furniture.com](https://emerald-furniture.com)
- GitHub: [@yourusername](https://github.com/yourusername)

## ⭐️ Поддержка

Поставьте ⭐️ если этот проект вам помог!

---

Сделано с ❤️ для EMERALD
