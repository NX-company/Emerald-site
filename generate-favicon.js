import Replicate from "replicate";
import { writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import fetch from "node-fetch";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN
});

async function generateFavicon() {
    console.log("🎨 Генерирую фавикон EMERALD...\n");

    try {
        const prompt = "Elegant luxury logo with letter E, premium furniture brand, emerald green and gold colors, sophisticated minimalist design, square format, professional branding, high quality icon";

        console.log("📸 Промпт:", prompt.substring(0, 80) + "...\n");

        const output = await replicate.run("black-forest-labs/flux-schnell", {
            input: {
                prompt: prompt,
                num_outputs: 1,
                aspect_ratio: "1:1"
            }
        });

        if (output && output.length > 0) {
            // Скачиваем изображение по URL
            console.log("⬇️  Скачиваю логотип...");
            const imageUrl = output[0];
            const response = await fetch(imageUrl);
            const buffer = await response.buffer();

            const filename = "favicon.png";
            const filepath = join(__dirname, "public", filename);

            await writeFile(filepath, buffer);

            console.log(`✅ Фавикон сохранен: ${filename}`);
            console.log(`📁 Путь: public/${filename}\n`);
            console.log("🎉 Фавикон готов! Добавьте эту строку в <head>:\n");
            console.log('<link rel="icon" type="image/png" href="favicon.png">\n');

        } else {
            console.error("❌ Ошибка: Нет выходного изображения");
        }

    } catch (error) {
        console.error("❌ Ошибка при генерации фавикона:", error.message);
    }
}

generateFavicon();
