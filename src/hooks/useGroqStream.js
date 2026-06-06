// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. GROQ STREAM HOOK
// ═══════════════════════════════════════════════════════════

import { useState, useRef, useCallback } from 'react';
import { streamGroqResponse } from '../engine/groqClient';
import { buildSystemPrompt } from '../engine/jarvisPrompt';
import { loadMemory } from '../engine/memoryStore';

export const useGroqStream = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const abortRef = useRef(false);

  const sendMessage = useCallback(async (messages, onDone) => {
    setIsStreaming(true);
    setStreamingText('');
    abortRef.current = false;

    const memory = loadMemory();
    const systemMsg = { role: 'system', content: buildSystemPrompt(memory) };
    const fullMessages = [systemMsg, ...messages];

    await streamGroqResponse(
      fullMessages,
      (delta, full) => {
        if (!abortRef.current) setStreamingText(full);
      },
      (full) => {
        setIsStreaming(false);
        setStreamingText('');
        onDone?.(full);
      },
      (err) => {
        setIsStreaming(false);
        setStreamingText('');
        onDone?.(`[ ALERT ] System error: ${err}`);
      }
    );
  }, []);

  const abort = useCallback(() => {
    abortRef.current = true;
    setIsStreaming(false);
    setStreamingText('');
  }, []);

  return { sendMessage, isStreaming, streamingText, abort };
};
