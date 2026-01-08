require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Route untuk serve HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Fungsi untuk call berbagai AI provider
const callAIProvider = async (message) => {
  const provider = process.env.PROVIDER || "mock";

  try {
    if (provider === "mock") {
      return await callMock(message);
    } else if (provider === "openai") {
      return await callOpenAI(message);
    } else if (provider === "deepseek") {
      return await callDeepSeek(message);
    } else if (provider === "gemini") {
      return await callGemini(message);
    } else if (provider === "ollama") {
      return await callOllama(message);
    }
  } catch (error) {
    console.error(`Error calling ${provider}:`, error.message);
    throw error;
  }
};

// Mock API - untuk testing tanpa AI provider
const callMock = async (message) => {
  const msg = message.toLowerCase();

  // Simulasi delay untuk terasa lebih real
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (msg.includes("hello") || msg.includes("halo") || msg.includes("hi")) {
    return "Halo! 👋 Saya adalah Simple AI Chatbot dalam mode testing/mock. Respon ini adalah simulasi. Untuk menggunakan AI sungguhan, silakan setup Ollama, OpenAI, DeepSeek, atau Gemini.";
  } else if (msg.includes("how are you") || msg.includes("apa kabar")) {
    return "Saya baik-baik saja! 😊 Terima kasih sudah bertanya. Saat ini saya dalam mode mock/testing. Coba setup provider AI seperti Ollama atau OpenAI untuk respons yang lebih cerdas.";
  } else if (msg.includes("help") || msg.includes("bantuan")) {
    return "Tentu! Saya bisa membantu Anda. Tapi saat ini saya dalam mode mock (simulasi). Untuk bantuan sebenarnya dari AI, setup salah satu provider: Ollama (lokal), OpenAI, DeepSeek, atau Gemini.";
  } else if (msg.includes("name") || msg.includes("nama")) {
    return "Saya adalah Simple AI Chatbot v1.0. Dalam mode mock ini, saya memberikan respon simulasi. Setup provider AI yang sebenarnya untuk pengalaman chat yang lebih baik! 🚀";
  } else if (msg.includes("what is") || msg.includes("apa itu")) {
    return "Pertanyaan menarik! Untuk jawaban yang detail dan akurat, silakan setup provider AI seperti OpenAI atau Gemini. Saat ini saya hanya dalam mode testing dengan respons simulasi.";
  } else {
    return `Anda bertanya: "${message}"\n\n✨ Ini adalah mode mock/testing. Respons ini adalah simulasi untuk demo.\n\nUntuk chat dengan AI sungguhan:\n1. Setup Ollama (gratis, lokal)\n2. Atau gunakan OpenAI, DeepSeek, Gemini\n\nLihat SETUP.md atau PROVIDER_SETUP.md untuk panduan lengkap! 📚`;
  }
};

// OpenAI API
const callOpenAI = async (message) => {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
      max_tokens: 500,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
    }
  );

  return response.data.choices[0].message.content;
};

// DeepSeek API
const callDeepSeek = async (message) => {
  const response = await axios.post(
    "https://api.deepseek.com/v1/chat/completions",
    {
      model: "deepseek-chat",
      messages: [{ role: "user", content: message }],
      max_tokens: 500,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
};

// Google Gemini API
const callGemini = async (message) => {
  console.log("🔍 Gemini Debug: API Key exists?", !!process.env.GEMINI_API_KEY);
  console.log("🔍 Gemini Debug: Sending message:", message);

  try {
    // Try multiple Gemini models - newer ones first
    const models = [
      "gemini-2.0-flash",
      "gemini-1.5-pro",
      "gemini-1.5-flash",
      "gemini-pro",
    ];

    let response;
    let lastError;

    for (const model of models) {
      try {
        console.log(`🔍 Trying model: ${model}`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

        response = await axios.post(
          url,
          {
            contents: [
              {
                parts: [{ text: message }],
              },
            ],
          },
          {
            timeout: 30000,
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        console.log(`✅ Model ${model} worked!`);
        break;
      } catch (err) {
        console.log(`❌ Model ${model} failed:`, err.response?.status);
        lastError = err;
        continue;
      }
    }

    if (!response) {
      throw lastError || new Error("No working model found");
    }

    if (response.data.candidates && response.data.candidates[0]) {
      return response.data.candidates[0].content.parts[0].text;
    } else {
      throw new Error("No response from Gemini");
    }
  } catch (error) {
    console.error("❌ Gemini Error Status:", error.response?.status);
    console.error(
      "❌ Gemini Error Data:",
      JSON.stringify(error.response?.data)
    );
    console.error("❌ Gemini Error Message:", error.message);

    if (error.response?.status === 404) {
      throw new Error(
        "Gemini API: All models returned 404. Check your account/region."
      );
    } else if (error.response?.status === 400) {
      throw new Error(
        "Gemini API: Bad request - " +
          JSON.stringify(error.response?.data?.error?.message)
      );
    } else if (error.response?.status === 429) {
      throw new Error("Gemini API: Rate limit exceeded");
    } else if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      throw new Error("Gemini API: Invalid API key or permission denied");
    }
    throw error;
  }
};

// Ollama API (Local)
const callOllama = async (message) => {
  const response = await axios.post(
    `${process.env.OLLAMA_BASE_URL}/api/generate`,
    {
      model: process.env.OLLAMA_MODEL || "llama2",
      prompt: message,
      stream: false,
    }
  );

  return response.data.response;
};

// Endpoint untuk chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: "Pesan tidak boleh kosong" });
    }

    const aiResponse = await callAIProvider(message);

    res.json({
      success: true,
      response: aiResponse,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({
      error: "Gagal mendapatkan respon dari AI",
      details: error.message,
    });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", provider: process.env.PROVIDER });
});

app.listen(PORT, () => {
  console.log(`🚀 Chatbot berjalan di http://localhost:${PORT}`);
  console.log(`📡 Menggunakan provider: ${process.env.PROVIDER}`);
});
