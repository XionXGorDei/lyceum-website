const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const OPENROUTER_API_KEY = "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";

// 🔥 ГЕНЕРАЦИЯ НОВОСТИ
app.post("/generate", async (req, res) => {
  const { title, description, mode } = req.body;

  let style = "";

  if (mode === "official") {
    style = "Пиши в официальном стиле, строго и информативно.";
  } else if (mode === "fun") {
    style = "Пиши как праздничный пост, живо, ярко и интересно.";
  } else if (mode === "short") {
    style = "Сделай короткий текст (2-3 предложения), как пост для соцсетей.";
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "School News App"
      },
      body: JSON.stringify({
        model: "google/gemma-3-4b-it:free",
        messages: [
          {
            role: "user",
            content: `
Ты редактор школьного сайта.

${style}

Событие: ${title}
Описание: ${description}

Требования:
- грамотный текст
- без лишней воды
            `
          }
        ]
      })
    });

    const data = await response.json();

    if (data.error) {
      console.error("Ошибка API:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    const text = data.choices?.[0]?.message?.content || "Ошибка генерации";

    res.json({ text });

  } catch (error) {
    console.error("Системная ошибка:", error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});


// ✨ ГЕНЕРАЦИЯ ЗАГОЛОВКА
app.post("/generate-title", async (req, res) => {
  const { description } = req.body;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemma-3-4b-it:free",
        messages: [
          {
            role: "user",
            content: `
Придумай короткий, цепляющий заголовок для новости:

${description}

Требования:
- максимум 6-8 слов
- без лишних символов
            `
          }
        ]
      })
    });

    const data = await response.json();

    if (data.error) {
      console.error("Ошибка API:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    const title = data.choices?.[0]?.message?.content || "Заголовок";

    res.json({ title });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});


// 🚀 СЕРВЕР
app.listen(3000, () => {
  console.log("Сервер запущен: http://localhost:3000");
});