import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Main route
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Contact form API (placeholder)
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        console.log('📧 Новая заявка:');
        console.log(`Имя: ${name}`);
        console.log(`Email: ${email}`);
        console.log(`Телефон: ${phone}`);
        console.log(`Сообщение: ${message}`);

        // TODO: Integrate with email service or database

        res.json({
            success: true,
            message: 'Заявка успешно отправлена'
        });

    } catch (error) {
        console.error('❌ Ошибка обработки заявки:', error);
        res.status(500).json({
            success: false,
            error: 'Ошибка обработки заявки'
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`
🚀 EMERALD сервер запущен!
📍 Адрес: http://localhost:${PORT}
🎨 Премиальная корпусная мебель
    `);
});
