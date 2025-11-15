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

async function generateDoorsImage() {
    console.log("🎨 Генерирую фото межкомнатных дверей...\n");

    try {
        const prompt = "Luxury interior design showcase with premium wooden interior doors, natural wood veneer doors in modern minimalist style, elegant door frames, professional interior photography, sophisticated color palette, soft lighting, empty hallway with premium doors, high-end residential design, 4k photography quality, luxury home interior";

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
            console.log("⬇️  Скачиваю изображение...");
            const imageUrl = output[0];
            const response = await fetch(imageUrl);
            const buffer = await response.buffer();

            const timestamp = Date.now();
            const filename = `emerald-category-doors-${timestamp}.jpg`;
            const filepath = join(__dirname, "public", "assets", "images", filename);

            await writeFile(filepath, buffer);

            console.log(`✅ Фото сохранено: ${filename}`);
            console.log(`📁 Путь: public/assets/images/${filename}\n`);
            console.log("🎉 Фото межкомнатных дверей готово!\n");
        } else {
            console.error("❌ Ошибка: Нет выходного изображения");
        }

    } catch (error) {
        console.error("❌ Ошибка при генерации изображения:", error.message);
    }
}

generateDoorsImage();
