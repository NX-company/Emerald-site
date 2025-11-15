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

const prompts = [
    "Premium luxury modern kitchen interior design with natural wood veneer cabinets, professional appliances, elegant design, award winning interior, high end furniture",
    "Exclusive luxury wardrobe closet system with premium wood veneer doors, sophisticated interior organization, professional photography, elegant modern design",
    "Luxury bedroom interior with premium wood veneer furniture, king size bed, elegant design, modern luxury bedroom, professional photography",
    "Elegant luxury office study room with premium wood veneer desk and shelving, sophisticated furniture, modern minimalist design, professional interior",
    "Premium luxury living room with high-end furniture, wood elements, comfortable seating, elegant modern design, professional photography"
];

async function generateImages() {
    console.log("🎨 Начинаю генерацию 5 изображений галереи работ...\n");

    for (let i = 0; i < prompts.length; i++) {
        try {
            console.log(`📸 Генерирую изображение ${i + 1}/5: ${prompts[i].substring(0, 50)}...`);

            const output = await replicate.run("google/nano-banana", {
                input: { prompt: prompts[i] }
            });

            // Скачиваем файл по URL
            const response = await fetch(output.url());
            const buffer = await response.buffer();

            const timestamp = Date.now();
            const filename = `emerald-gallery-work-${i + 1}-${timestamp}.jpg`;
            const filepath = join(__dirname, "public", "assets", "images", filename);

            await writeFile(filepath, buffer);

            console.log(`✅ Сохранено: ${filename}\n`);
        } catch (error) {
            console.error(`❌ Ошибка при генерации изображения ${i + 1}:`, error.message);
        }
    }

    console.log("🎉 Генерация галереи завершена!");
}

generateImages();
