# 🧬 ContentDNA — Your Creative Fingerprint Engine

> Upload any image, video, or audio. Get a deep creative analysis — mood, style, pacing, audience, and cultural references — instantly.

**Built for the AMD Developer Hackathon 2026 · Track: Vision & Multimodal AI**

---

## 🎯 What is ContentDNA?

ContentDNA is a multimodal AI application that generates a unique **creative fingerprint** for any media content. Like a DNA profile for humans, ContentDNA reveals the hidden identity of your creative work — what emotions it triggers, what style it embodies, who it speaks to, and which iconic creative references it echoes.

### Who is it for?
- 🎬 **Filmmakers & directors** — understand the emotional DNA of their scenes
- 📱 **Content creators** — know exactly who their content targets and where to publish
- 🏢 **Brand teams & agencies** — benchmark creative against industry references
- 🎵 **Musicians & audio producers** — decode the mood and cinematic quality of their tracks

---

## ✨ Features

- **Multimodal analysis** — supports image (JPG, PNG, WebP), video (MP4, WebM), and audio (MP3, WAV, OGG)
- **DNA Score** — a single 0–100 creativity distinctiveness score
- **Mood Profile** — 5-dimensional emotional analysis (energetic, optimistic, cinematic, melancholic, intense)
- **Pacing & Rhythm** — cut rate, BPM estimation, visual density
- **Style Fingerprint** — 5–8 descriptive style tags extracted from the content
- **Color Palette** — dominant color, tone, and saturation analysis
- **Creative References** — top 3 real-world creative works it resembles, with match scores
- **Target Audience** — predicted age range, lifestyle segment, and best publishing platform
- **AI Summary** — 2–3 sentence plain-language creative brief

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────┐
│              User Browser                    │
│        React 18 + Vite + Tailwind            │
└──────────────────┬───────────────────────────┘
                   │ POST /api/analyze
                   ▼
┌──────────────────────────────────────────────┐
│           Node.js + Express API              │
│  1. Multer — file upload                     │
│  2. MediaProcessor — ffmpeg + Sharp          │
│  3. GeminiService — Vision AI call           │
│  4. ParseAnalysis — structure output         │
└──────────────────┬───────────────────────────┘
                   ▼
┌──────────────────────────────────────────────┐
│       Google Gemini 1.5 Flash (Vision)       │
│  Frames + metadata → ContentDNA JSON         │
│                                              │
│  AMD upgrade: Qwen-VL on MI300X via ROCm     │
└──────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- ffmpeg (`brew install ffmpeg` / `apt install ffmpeg`)
- Free Gemini API key at [aistudio.google.com](https://aistudio.google.com)

### 1. Clone
```bash
git clone https://github.com/YOUR_USERNAME/contentdna.git
cd contentdna
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
```

### 3. Frontend
```bash
cd ../frontend
npm install
```

### 4. Run
```bash
# Terminal 1
cd backend && node index.js

# Terminal 2
cd frontend && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🔧 Environment Variables

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
FRONTEND_URL=http://localhost:5173
MAX_FILE_SIZE_MB=100
```

---

## 📁 Project Structure

```
contentdna/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── UploadPage.jsx
│       │   └── ResultPage.jsx
│       └── components/
│           ├── DNALogo.jsx
│           ├── ScoreRing.jsx
│           ├── MoodBar.jsx
│           └── ReferenceRow.jsx
├── backend/
│   ├── routes/analyze.js
│   ├── services/
│   │   ├── geminiService.js
│   │   └── mediaProcessor.js
│   └── utils/parseAnalysis.js
├── Dockerfile
├── .gitignore
└── README.md
```

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express, Multer |
| Media processing | ffmpeg, Sharp |
| AI Vision | Google Gemini 1.5 Flash |
| GPU upgrade path | AMD Instinct MI300X + Qwen-VL (ROCm) |
| Deployment | Hugging Face Spaces (Docker) |

---

## 🔮 AMD GPU Upgrade Path

Swap to Qwen-VL on AMD Instinct MI300X by updating `.env`:
```env
AMD_API_BASE=https://api.amd-developer-cloud.com
AMD_API_KEY=your_key
MODEL_ID=Qwen/Qwen2-VL-7B-Instruct
```
Then swap the import in `routes/analyze.js` to `qwenService`. The AMD MI300X's massive memory bandwidth is ideal for high-throughput multimodal processing at production scale.

---

## 🏆 Hackathon

Built for **AMD Developer Hackathon 2026** on [lablab.ai](https://lablab.ai/ai-hackathons/amd-developer)
Track: 🎨 Vision & Multimodal AI · Team: Farzad Bagheri

---

## 📄 License

MIT
