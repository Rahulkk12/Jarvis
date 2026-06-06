// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. GROQ CLIENT — Stark Industries API Interface
// ═══════════════════════════════════════════════════════════

import Groq from 'groq-sdk';

let groqInstance = null;

export const getGroqClient = () => {
  const apiKey = localStorage.getItem('jarvis_groq_key');
  if (!apiKey) throw new Error('[ ALERT ] Groq API key not configured. Please open Settings, Sir.');
  if (!groqInstance || groqInstance._apiKey !== apiKey) {
    groqInstance = new Groq({ apiKey, dangerouslyAllowBrowser: true });
    groqInstance._apiKey = apiKey;
  }
  return groqInstance;
};

export const streamGroqResponse = async (messages, onChunk, onDone, onError) => {
  try {
    const client = getGroqClient();
    const stream = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages,
      temperature: 0.7,
      max_tokens: 4096,
      stream: true,
    });

    let fullText = '';
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content || '';
      if (delta) {
        fullText += delta;
        onChunk(delta, fullText);
      }
    }
    onDone(fullText);
  } catch (err) {
    onError(err.message || 'Unknown arc reactor fault, Sir.');
  }
};
