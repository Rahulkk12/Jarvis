// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. VOICE HOOK — Unified STT/TTS Controller
// ═══════════════════════════════════════════════════════════

import { useState, useCallback, useRef } from 'react';
import { startListening, stopListening, isSpeechSupported } from '../engine/speechInput';
import { speak, stopSpeech } from '../engine/ttsService';

export const useVoice = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimText, setInterimText] = useState('');
  const onFinalRef = useRef(null);

  const startVoiceInput = useCallback((onFinal) => {
    if (!isSpeechSupported()) return;
    onFinalRef.current = onFinal;
    setIsListening(true);
    setInterimText('');

    startListening({
      onInterim: (t) => setInterimText(t),
      onFinal: (t) => {
        setInterimText('');
        onFinalRef.current?.(t);
      },
      onError: (e) => {
        console.warn('STT error:', e);
        setIsListening(false);
      },
      onEnd: () => setIsListening(false),
    });
  }, []);

  const stopVoiceInput = useCallback(() => {
    stopListening();
    setIsListening(false);
    setInterimText('');
  }, []);

  const speakText = useCallback(async (text) => {
    setIsSpeaking(true);
    try {
      await speak(text);
    } finally {
      setTimeout(() => setIsSpeaking(false), 300);
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
  }, []);

  return {
    isListening,
    isSpeaking,
    interimText,
    startVoiceInput,
    stopVoiceInput,
    speakText,
    stopSpeaking,
    supported: isSpeechSupported(),
  };
};
