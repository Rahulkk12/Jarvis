// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. MEMORY STORE — Session Persistence Module
// ═══════════════════════════════════════════════════════════

const MEMORY_KEY = 'jarvis_memory';

export const loadMemory = () => {
  try {
    return JSON.parse(localStorage.getItem(MEMORY_KEY) || '{}');
  } catch { return {}; }
};

export const saveMemory = (updates) => {
  const current = loadMemory();
  const updated = { ...current, ...updates };
  localStorage.setItem(MEMORY_KEY, JSON.stringify(updated));
  return updated;
};

export const clearMemory = () => localStorage.removeItem(MEMORY_KEY);

export const getSettings = () => ({
  groqKey: localStorage.getItem('jarvis_groq_key') || '',
  elevenLabsKey: localStorage.getItem('jarvis_elevenlabs_key') || '',
  elevenLabsVoice: localStorage.getItem('jarvis_elevenlabs_voice') || '',
  serpApiKey: localStorage.getItem('jarvis_serp_key') || '',
  ttsEngine: localStorage.getItem('jarvis_tts_engine') || 'browser',
  ttsEnabled: localStorage.getItem('jarvis_tts_enabled') !== 'false',
  salutation: localStorage.getItem('jarvis_salutation') || 'Sir',
});

export const saveSettings = (settings) => {
  Object.entries(settings).forEach(([k, v]) => {
    const map = {
      groqKey: 'jarvis_groq_key',
      elevenLabsKey: 'jarvis_elevenlabs_key',
      elevenLabsVoice: 'jarvis_elevenlabs_voice',
      serpApiKey: 'jarvis_serp_key',
      ttsEngine: 'jarvis_tts_engine',
      ttsEnabled: 'jarvis_tts_enabled',
      salutation: 'jarvis_salutation',
    };
    if (map[k] !== undefined) localStorage.setItem(map[k], String(v));
  });
};
