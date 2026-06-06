// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. TTS SERVICE — Voice Output Module
// Supports: Browser Web Speech API + ElevenLabs REST API
// ═══════════════════════════════════════════════════════════

const ELEVENLABS_API = 'https://api.elevenlabs.io/v1';
// Default voice ID: "Adam" — deep British male
const DEFAULT_VOICE_ID = 'pNInz6obpgDQGcFmaJgB';

let currentUtterance = null;
let currentAudio = null;

export const stopSpeech = () => {
  window.speechSynthesis?.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
};

// ── Browser TTS (Web Speech API) ────────────────────────────
export const speakBrowser = (text) => {
  stopSpeech();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = 0.95;
  utterance.pitch = 0.85;

  const voices = window.speechSynthesis.getVoices();
  const britishMale = voices.find(v =>
    (v.lang === 'en-GB' || v.lang.startsWith('en-GB')) &&
    v.name.toLowerCase().includes('male') === false
      ? v.lang === 'en-GB'
      : true
  ) || voices.find(v => v.lang === 'en-GB') || voices[0];
  if (britishMale) utterance.voice = britishMale;

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
  return utterance;
};

// ── ElevenLabs TTS ──────────────────────────────────────────
export const speakElevenLabs = async (text, voiceId) => {
  stopSpeech();
  const apiKey = localStorage.getItem('jarvis_elevenlabs_key');
  if (!apiKey) throw new Error('[ ALERT ] ElevenLabs API key not configured.');

  const vid = voiceId || localStorage.getItem('jarvis_elevenlabs_voice') || DEFAULT_VOICE_ID;

  const response = await fetch(`${ELEVENLABS_API}/text-to-speech/${vid}/stream`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_turbo_v2',
      voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.2 },
    }),
  });

  if (!response.ok) throw new Error(`ElevenLabs error: ${response.status}`);

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  currentAudio = audio;
  audio.play();
  audio.onended = () => URL.revokeObjectURL(url);
  return audio;
};

// ── Unified speak dispatcher ─────────────────────────────────
export const speak = async (text) => {
  const engine = localStorage.getItem('jarvis_tts_engine') || 'browser';
  const ttsEnabled = localStorage.getItem('jarvis_tts_enabled') !== 'false';
  if (!ttsEnabled) return;

  if (engine === 'elevenlabs') {
    try {
      await speakElevenLabs(text);
    } catch (err) {
      console.warn('[ JARVIS ] ElevenLabs fallback to browser TTS:', err.message);
      speakBrowser(text);
    }
  } else {
    speakBrowser(text);
  }
};

// ── ElevenLabs voices list ───────────────────────────────────
export const fetchElevenLabsVoices = async () => {
  const apiKey = localStorage.getItem('jarvis_elevenlabs_key');
  if (!apiKey) return [];
  const res = await fetch(`${ELEVENLABS_API}/voices`, {
    headers: { 'xi-api-key': apiKey },
  });
  const data = await res.json();
  return data.voices || [];
};
