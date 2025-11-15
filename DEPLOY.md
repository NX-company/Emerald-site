# 🚀 Инструкция по развертыванию на GitHub

## Подготовка проекта

Проект EMERALD полностью готов к выгрузке на GitHub!

### ✅ Что уже сделано:

- Структура проекта создана
- Все файлы на своих местах
- `.gitignore` настроен
- `package.json` готов
- `README.md` с документацией
- Лицензия MIT добавлена
- Зависимости установлены

---

## 📦 Структура проекта

```
EMERALD/
├── public/
│   ├── index.html              # Главная страница
│   ├── css/style.css           # Стили
│   ├── js/main.js              # JavaScript
│   └── assets/
│       ├── images/             # 10 изображений
│       └── videos/             # 1 видео
├── server.js                   # Express сервер
├── package.json                # Зависимости
├── .gitignore                  # Git ignore
├── .env.example                # Пример переменных окружения
├── README.md                   # Документация
├── LICENSE                     # MIT лицензия
└── DEPLOY.md                   # Эта инструкция
```

---

## 🔧 Шаги для выгрузки на GitHub

### 1. Создайте новый репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Название репозитория: `emerald-furniture` (или любое другое)
3. Описание: "EMERALD - Премиальная корпусная мебель из натурального шпона"
4. **НЕ** выбирайте "Initialize with README" (у нас уже есть)
5. Нажмите "Create repository"

### 2. Инициализируйте Git в локальной папке

Откройте терминал в папке `EMERALD`:

```bash
cd "c:\Emerald SALE\EMERALD"
```

Инициализируйте Git:

```bash
git init
```

### 3. Добавьте все файлы

```bash
git add .
```

### 4. Создайте первый коммит

```bash
git commit -m "Initial commit: EMERALD furniture website"
```

### 5. Подключите удаленный репозиторий

Замените `yourusername` на ваше имя пользователя GitHub:

```bash
git remote add origin https://github.com/yourusername/emerald-furniture.git
```

### 6. Отправьте код на GitHub

```bash
git branch -M main
git push -u origin main
```

---

## 🌐 Деплой на хостинг

### Вариант 1: Vercel (рекомендуется)

**Преимущества:** Бесплатно, автоматический деплой при push

1. Зарегистрируйтесь на https://vercel.com
2. Подключите GitHub репозиторий
3. Vercel автоматически определит настройки
4. Нажмите "Deploy"

**Готово!** Сайт будет доступен по адресу `https://emerald-furniture.vercel.app`

### Вариант 2: Netlify

**Преимущества:** Простой интерфейс, CDN

1. Зарегистрируйтесь на https://netlify.com
2. Подключите GitHub репозиторий
3. Build command: `npm install`
4. Publish directory: `public`
5. Нажмите "Deploy"

### Вариант 3: Railway

**Преимущества:** Хорошо для Node.js приложений

1. Зарегистрируйтесь на https://railway.app
2. Создайте новый проект из GitHub репозитория
3. Railway автоматически определит Node.js
4. Добавьте переменную окружения `PORT=3000`
5. Деплой запустится автоматически

### Вариант 4: Render

1. Зарегистрируйтесь на https://render.com
2. Создайте новый Web Service
3. Подключите GitHub репозиторий
4. Build command: `npm install`
5. Start command: `npm start`
6. Нажмите "Create Web Service"

---

## 🔐 Переменные окружения

Если вам нужны переменные окружения (например, для email):

1. Создайте файл `.env` локально (он не загрузится на GitHub благодаря `.gitignore`)
2. На хостинге добавьте переменные через веб-интерфейс:
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Build & deploy → Environment
   - Railway: Variables tab
   - Render: Environment tab

---

## 📝 Обновление кода

Когда вы внесете изменения в код:

```bash
git add .
git commit -m "Описание изменений"
git push
```

Большинство хостингов автоматически задеплоят новую версию.

---

## 🎨 Дальнейшая разработка

### Рекомендации:

1. **Создайте ветку для разработки:**
   ```bash
   git checkout -b development
   ```

2. **Используйте feature branches:**
   ```bash
   git checkout -b feature/new-gallery
   ```

3. **Pull requests** для важных изменений

4. **Semantic versioning** для релизов:
   ```bash
   git tag v1.0.0
   git push --tags
   ```

---

## 📊 Аналитика (опционально)

### Google Analytics

1. Получите Tracking ID на https://analytics.google.com
2. Добавьте код в `public/index.html` перед `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Yandex Metrika

1. Создайте счетчик на https://metrika.yandex.ru
2. Добавьте код в `public/index.html`

---

## 🐛 Решение проблем

### Проблема: Изображения не загружаются

**Решение:** Проверьте пути к файлам. Они должны быть относительными:
```html
<img src="assets/images/filename.jpg">
```

### Проблема: Видео не воспроизводится

**Решение:**
1. Проверьте формат видео (должен быть MP4)
2. Убедитесь, что файл не слишком большой (< 50MB)
3. Рассмотрите возможность использования внешнего хостинга для видео (YouTube, Vimeo)

### Проблема: Port already in use

**Решение:** Измените порт в `.env`:
```
PORT=3001
```

---

## 📞 Поддержка

Если возникли вопросы:

1. Проверьте Issues на GitHub
2. Создайте новый Issue с описанием проблемы
3. Укажите версию Node.js и npm

---

## ✅ Чеклист перед деплоем

- [ ] Все файлы добавлены в Git
- [ ] `.env` файл НЕ добавлен в Git
- [ ] README.md заполнен
- [ ] package.json актуален
- [ ] Зависимости установлены
- [ ] Проект локально работает
- [ ] Изображения оптимизированы
- [ ] Мета-теги для SEO добавлены
- [ ] Тестирование на мобильных устройствах
- [ ] Переменные окружения настроены на хостинге

---

**Готово! Ваш сайт EMERALD готов к выгрузке на GitHub и деплою! 🚀**

Удачи!
