<div align="center">

<img src="screenshots/jarvis-boot.png" alt="J.A.R.V.I.S. Boot Sequence" width="420"/>

# J.A.R.V.I.S.
### Just A Rather Very Intelligent System

**A full Iron Man AI desktop app powered by Groq LLaMA-3.3**  
*Stark Industries Edition — Mark XLV*

[![Electron](https://img.shields.io/badge/Electron-v42-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Groq](https://img.shields.io/badge/Groq-LLaMA--3.3--70b-F55036?style=for-the-badge)](https://groq.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

</div>

---

## 🖥️ Screenshots

<div align="center">

| Boot Sequence — Mark XLV Helmet | Live HUD — Electron Desktop |
|---|---|
| <img src="screenshots/jarvis-boot.png" width="460"/> | <img src="screenshots/jarvis-hud.png" width="460"/> |

</div>

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎬 **Mark XLV Boot Animation** | Gold/red Iron Man helmet SVG with eye-open animation + zoom transition |
| 🤖 **Groq LLaMA-3.3-70b** | Real-time streaming AI responses via Groq API |
| 🎙️ **Voice Input** | Web Speech API — speak to JARVIS |
| 🔊 **Voice Output** | Browser TTS or ElevenLabs (switchable in Settings) |
| 🖥️ **Electron Desktop App** | Native frameless window — runs as real software, not a browser |
| 📊 **Real System Stats** | Live CPU load, RAM, disk, temperature via `systeminformation` |
| 📌 **Always-on-Top** | Pin JARVIS above other windows |
| 🔔 **Native Notifications** | Windows notifications when JARVIS responds |
| 🗂️ **System Tray** | Minimize to tray — JARVIS runs in background |
| 🎨 **HUD Interface** | Rotating arc reactor ring, glassmorphic panels, scanline overlay |
| 💾 **Session Memory** | Conversation history persisted in localStorage |
| 🔍 **Web Search** | DuckDuckGo search (no key) or SerpAPI (with key) |
| ⚙️ **Settings Panel** | Manage API keys, TTS engine, voice, salutation |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A free [Groq API key](https://console.groq.com)

### Install & Run

```bash
# Clone the repo
git clone https://github.com/Rahulkk12/Jarvis.git
cd Jarvis

# Install dependencies
npm install

# Run as Electron desktop app
npm run electron:dev
```

On first launch, click **⚙ SETTINGS** and enter your **Groq API key**.

---

## 📦 Build Windows Installer

```bash
npm run electron:build:win
```
This generates a Windows NSIS `.exe` installer in the `release/` folder.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **AI Engine** | [Groq](https://groq.com/) — `llama-3.3-70b-versatile` |
| **Desktop** | [Electron](https://electronjs.org/) v42 |
| **Frontend** | React 19 + Vite 8 |
| **Animations** | Framer Motion |
| **Styling** | Vanilla CSS (glassmorphism + HUD design system) |
| **Voice Input** | Web Speech API |
| **Voice Output** | Browser TTS / ElevenLabs API |
| **System Stats** | `systeminformation` (Node.js) |
| **Markdown** | `react-markdown` + `remark-gfm` |
| **Icons** | `lucide-react` |

---

## 📁 Project Structure

```
Jarvis/
├── electron/
│   ├── main.js          ← Electron main process (window, tray, IPC)
│   └── preload.js       ← Secure context bridge
├── src/
│   ├── App.jsx          ← Root HUD layout
│   ├── index.css        ← Design system (glassmorphism, HUD tokens)
│   ├── components/
│   │   ├── BootSequence.jsx    ← Mark XLV helmet animation
│   │   ├── TitleBar.jsx        ← Custom window titlebar
│   │   ├── HUDRing.jsx         ← Rotating arc reactor
│   │   ├── ChatPanel.jsx       ← Conversation UI
│   │   ├── MessageBubble.jsx   ← Markdown + code renderer
│   │   ├── InputBar.jsx        ← Command input + voice
│   │   ├── SystemMonitor.jsx   ← CPU/RAM/Disk panels
│   │   └── SettingsPanel.jsx   ← API keys + TTS config
│   ├── engine/
│   │   ├── groqClient.js       ← Groq streaming client
│   │   ├── jarvisPrompt.js     ← JARVIS system prompt
│   │   ├── ttsService.js       ← Browser + ElevenLabs TTS
│   │   ├── speechInput.js      ← Web Speech STT
│   │   ├── webSearch.js        ← DuckDuckGo / SerpAPI
│   │   └── memoryStore.js      ← localStorage persistence
│   └── hooks/
│       ├── useGroqStream.js    ← LLM streaming hook
│       ├── useSystemStats.js   ← Battery/network/memory
│       └── useVoice.js         ← Combined STT/TTS hook
├── public/
│   └── jarvis-icon.svg
└── screenshots/
    ├── jarvis-boot.png
    └── jarvis-hud.png
```

---

## 🔑 Environment / API Keys

All keys are stored locally in your browser's `localStorage` — never sent anywhere except directly to the respective API.

| Key | Required | Get it from |
|---|---|---|
| **Groq API Key** | ✅ Yes | [console.groq.com](https://console.groq.com) |
| **ElevenLabs Key** | Optional | [elevenlabs.io](https://elevenlabs.io) |
| **SerpAPI Key** | Optional | [serpapi.com](https://serpapi.com) |

---

## 📜 License

MIT — Built for fun, inspired by Tony Stark.

---

<div align="center">

*"Sometimes you gotta run before you can walk."*  
— Tony Stark

**⚡ JARVIS READY ⚡**

</div>
