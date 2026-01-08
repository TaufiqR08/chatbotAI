# 🤖 Simple AI Chatbot

Chatbot sederhana yang terintegrasi dengan berbagai provider AI (OpenAI, DeepSeek, Gemini, Ollama).

## 🚀 Fitur

- ✨ UI yang clean dan modern
- 🔄 Support multiple AI providers
- 🚀 Real-time chat response
- 📱 Responsive design
- ⚡ Lightweight dan simple

## 📋 Persyaratan

- Node.js v14+
- npm atau yarn
- API Key dari salah satu AI provider (atau Ollama untuk local)

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variable

Buat file `.env` dari `.env.example`:

```bash
cp .env.example .env
```

### 3. Pilih AI Provider

Edit file `.env` dan uncomment provider yang ingin digunakan:

#### **Option A: OpenAI**

```env
PROVIDER=openai
OPENAI_API_KEY=sk-your-api-key-here
PORT=3000
```

#### **Option B: DeepSeek**

```env
PROVIDER=deepseek
DEEPSEEK_API_KEY=your-api-key-here
PORT=3000
```

#### **Option C: Google Gemini**

```env
PROVIDER=gemini
GEMINI_API_KEY=your-api-key-here
PORT=3000
```

#### **Option D: Ollama (Local - Recommended for Testing)**

```env
PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama2
PORT=3000
```

Untuk Ollama, pastikan sudah ter-install dan running:

```bash
ollama serve
```

Di terminal lain, download model:

```bash
ollama pull llama2
```

### 4. Jalankan Server

```bash
# Development
npm run dev

# Production
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📖 Cara Penggunaan

1. Buka browser dan akses `http://localhost:3000`
2. Ketik pesan di input box
3. Tekan "Kirim" atau Ctrl+Enter
4. Tunggu respon dari AI

## 🔄 Berpindah Provider

Untuk berpindah ke provider lain:

1. Edit file `.env`
2. Ubah `PROVIDER` ke provider yang diinginkan
3. Set API key atau config yang sesuai
4. Restart server

## 📝 Struktur Project

```
chatbot/
├── public/
│   ├── index.html      # Frontend HTML
│   ├── style.css       # Styling
│   └── script.js       # Frontend JavaScript
├── src/
│   └── server.js       # Express server
├── .env.example        # Environment template
├── package.json        # Dependencies
└── README.md          # Ini
```

## 🛠️ Troubleshooting

### Error: "Gagal terhubung ke server"

- Pastikan server sedang running
- Cek console untuk error message

### Error: "API Key tidak valid"

- Periksa API key di file `.env`
- Pastikan API key sudah ter-setup dengan benar di platform provider

### Ollama tidak connect

- Pastikan Ollama sudah ter-install dan running
- Check base URL di `.env` (default: http://localhost:11434)

## 💡 Tips Development

- Gunakan `npm run dev` untuk auto-reload saat development
- Check browser console (F12) untuk debug client-side errors
- Check terminal untuk debug server-side errors

## 📄 License

MIT

## 🙏 Credits

Built with ❤️ for simplicity
