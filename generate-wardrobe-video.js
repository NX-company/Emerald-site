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

async function generateWardrobeVideo() {
    console.log("🎬 Генерирую hero видео гардеробной...\n");

    try {
        const prompt = "Slow smooth cinematic camera dolly movement through luxury walk-in wardrobe closet, premium natural wood veneer cabinets and shelving, elegant organization system, soft LED ambient lighting, empty room no people, sophisticated minimalist design, warm atmosphere, gentle smooth camera pan, professional interior videography, 4k cinematic quality, luxury interior showcase";

        console.log("📹 Промпт:", prompt.substring(0, 80) + "...\n");

        const output = await replicate.run("kwaivgi/kling-v2.5-turbo-pro", {
            input: {
                prompt: prompt,
                duration: 10
            }
        });

        // Скачиваем видео по URL
        console.log("⬇️  Скачиваю видео...");
        const response = await fetch(output.url());
        const buffer = await response.buffer();

        const timestamp = Date.now();
        const filename = `emerald-hero-wardrobe-${timestamp}.mp4`;
        const filepath = join(__dirname, "public", "assets", "videos", filename);

        await writeFile(filepath, buffer);

        console.log(`✅ Видео сохранено: ${filename}`);
        console.log(`📁 Путь: public/assets/videos/${filename}\n`);
        console.log("🎉 Hero видео гардеробной готово!\n");

    } catch (error) {
        console.error("❌ Ошибка при генерации видео:", error.message);
    }
}

generateWardrobeVideo();
