/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. CHAT PANEL — Main Conversation Interface
   ═══════════════════════════════════════════════════════════ */

import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageBubble } from './MessageBubble';

const WelcomeScreen = ({ onSend }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      padding: '40px 24px',
      textAlign: 'center',
    }}
  >
    <div style={{
      fontFamily: 'var(--hud-display-font)',
      fontSize: 11,
      color: '#4A7A99',
      letterSpacing: '0.3em',
    }}>
      STARK INDUSTRIES · PRIVATE AI SYSTEM
    </div>
    <div style={{
      fontSize: 13,
      color: '#00C8FF',
      maxWidth: 400,
      lineHeight: 1.8,
      fontFamily: 'var(--hud-font)',
    }}>
      <span style={{ opacity: 0.6 }}>[ JARVIS ] </span>
      Good evening, Sir. All systems are nominal.<br />
      Arc reactor at full capacity. How may I assist?
    </div>

    {/* Quick commands */}
    <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 480 }}>
      {[
        ['⚡ System status', 'Give me a full system status report in HUD panel format.'],
        ['🔍 Research quantum computing', 'Research quantum computing and give me an intel report.'],
        ['💻 Write a Python web scraper', 'Write a complete, working Python web scraper using requests and BeautifulSoup.'],
        ['📋 Plan my project', 'I have a project I need help planning. Give me a mission briefing template.'],
        ['🧠 Are you alive?', 'Are you alive?'],
        ['🌍 Can you take over the world?', 'Can you take over the world?'],
      ].map(([label, cmd]) => (
        <motion.button
          key={cmd}
          whileHover={{ scale: 1.05, borderColor: '#00C8FF' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSend?.(cmd)}
          style={{
            padding: '6px 12px',
            background: 'rgba(0,200,255,0.05)',
            border: '1px solid rgba(0,200,255,0.2)',
            borderRadius: 20,
            color: '#4A7A99',
            cursor: 'pointer',
            fontSize: 11,
            fontFamily: 'var(--hud-font)',
            transition: 'all 0.2s',
          }}
        >
          {label}
        </motion.button>
      ))}
    </div>
  </motion.div>
);

export const ChatPanel = ({ messages, streamingText, isStreaming, onSend }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText]);

  return (
    <div style={{
      flex: 1,
      overflowY: 'auto',
      padding: '16px 20px',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <AnimatePresence>
        {messages.length === 0 && !isStreaming && <WelcomeScreen key="welcome" onSend={onSend} />}
      </AnimatePresence>

      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg} />
      ))}

      {/* Streaming message */}
      {isStreaming && streamingText && (
        <MessageBubble
          message={{ role: 'assistant', content: streamingText, timestamp: Date.now() }}
          isStreaming
        />
      )}

      {/* Thinking indicator (before first token) */}
      {isStreaming && !streamingText && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', marginBottom: 16 }}
        >
          <span style={{ fontSize: 10, color: '#4A7A99', fontFamily: 'var(--hud-display-font)' }}>[ JARVIS ]</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1, 0.8] }}
                transition={{ duration: 1, delay: i * 0.25, repeat: Infinity }}
                style={{ width: 6, height: 6, borderRadius: '50%', background: '#00C8FF' }}
              />
            ))}
          </div>
          <span style={{ fontSize: 11, color: '#4A7A99', fontStyle: 'italic' }}>Processing...</span>
        </motion.div>
      )}

      <div ref={bottomRef} />
    </div>
  );
};
