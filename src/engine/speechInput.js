// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. SPEECH INPUT — Web Speech API STT Module
// ═══════════════════════════════════════════════════════════

let recognition = null;

export const isSpeechSupported = () =>
  'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

export const createRecognition = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;
  const r = new SpeechRecognition();
  r.continuous = false;
  r.interimResults = true;
  r.lang = 'en-US';
  return r;
};

export const startListening = ({ onInterim, onFinal, onError, onEnd }) => {
  if (!isSpeechSupported()) {
    onError?.('Speech recognition not supported in this browser.');
    return null;
  }
  recognition = createRecognition();
  recognition.onresult = (event) => {
    let interim = '';
    let final = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const t = event.results[i][0].transcript;
      if (event.results[i].isFinal) final += t;
      else interim += t;
    }
    if (interim) onInterim?.(interim);
    if (final) onFinal?.(final);
  };
  recognition.onerror = (e) => onError?.(e.error);
  recognition.onend = () => onEnd?.();
  recognition.start();
  return recognition;
};

export const stopListening = () => {
  recognition?.stop();
  recognition = null;
};
