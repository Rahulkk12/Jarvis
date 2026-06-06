/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. APP ROOT — Electron Desktop Edition
   Stark Industries Private AI — Mark XLV
   ═══════════════════════════════════════════════════════════ */

import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Zap } from 'lucide-react';

import './index.css';

import { BootSequence } from './components/BootSequence';
import { TitleBar } from './components/TitleBar';
import { HUDRing } from './components/HUDRing';
import { ChatPanel } from './components/ChatPanel';
import { InputBar } from './components/InputBar';
import { SystemMonitor } from './components/SystemMonitor';
import { SettingsPanel } from './components/SettingsPanel';

import { useGroqStream } from './hooks/useGroqStream';
import { useVoice } from './hooks/useVoice';
import { getSettings, saveSettings } from './engine/memoryStore';

const isElectron = !!window.electronAPI;

export default function App() {
  const [booted, setBooted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(getSettings().ttsEnabled);

  const { sendMessage, isStreaming, streamingText, abort } = useGroqStream();
  const {
    isListening, isSpeaking, interimText,
    startVoiceInput, stopVoiceInput,
    speakText, stopSpeaking, supported,
  } = useVoice();

  // Boot: if no Groq key, open settings automatically
  const handleBooted = useCallback(() => {
    setBooted(true);
    if (!localStorage.getItem('jarvis_groq_key')) {
      setTimeout(() => setSettingsOpen(true), 600);
    }
  }, []);

  const handleSend = useCallback(async (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', content: text, timestamp: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);

    const history = newMessages.map(m => ({ role: m.role, content: m.content }));

    await sendMessage(history, (response) => {
      const assistantMsg = { role: 'assistant', content: response, timestamp: Date.now() };
      setMessages(prev => [...prev, assistantMsg]);

      if (ttsEnabled) {
        const plain = response
          .replace(/```[\s\S]*?```/g, 'Code block omitted.')
          .replace(/[#*_`~\[\]()>]/g, '')
          .replace(/\n+/g, ' ')
          .substring(0, 400);
        speakText(plain);
      }

      // Native notification when window is hidden (Electron)
      if (isElectron && window.electronAPI) {
        window.electronAPI.notify('J.A.R.V.I.S.', 'Response ready, Sir.');
      }
    });
  }, [messages, sendMessage, ttsEnabled, speakText]);

  const handleVoiceToggle = useCallback(() => {
    if (isListening) stopVoiceInput();
    else startVoiceInput((text) => handleSend(text));
  }, [isListening, startVoiceInput, stopVoiceInput, handleSend]);

  const handleToggleTTS = useCallback(() => {
    const next = !ttsEnabled;
    setTtsEnabled(next);
    saveSettings({ ttsEnabled: next });
    if (!next) stopSpeaking();
  }, [ttsEnabled, stopSpeaking]);

  const clearConversation = useCallback(() => setMessages([]), []);

  const hasGroqKey = !!localStorage.getItem('jarvis_groq_key');

  return (
    <>
      {/* Boot Sequence */}
      <AnimatePresence>
        {!booted && <BootSequence key="boot" onComplete={handleBooted} />}
      </AnimatePresence>

      {/* Main HUD — full desktop layout */}
      {booted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'fixed', inset: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Perspective grid background */}
          <div style={{
            position: 'fixed', inset: 0, zIndex: 0,
            backgroundImage: `
              linear-gradient(rgba(0,200,255,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,200,255,0.025) 1px, transparent 1px)
            `,
            backgroundSize: '44px 44px',
            pointerEvents: 'none',
          }} />

          {/* ── Custom TitleBar ── */}
          <TitleBar
            onSettingsOpen={() => setSettingsOpen(true)}
            onClearChat={clearConversation}
          />

          {/* ── API Key Warning Banner ── */}
          <AnimatePresence>
            {!hasGroqKey && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{
                  background: 'rgba(255,45,85,0.08)',
                  borderBottom: '1px solid rgba(255,45,85,0.3)',
                  padding: '5px 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  fontSize: 11, color: '#FF2D55',
                  fontFamily: 'var(--hud-font)',
                  zIndex: 5,
                }}
              >
                <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
                  <Zap size={11} style={{ display: 'inline', marginRight: 4 }} />
                  GROQ API KEY REQUIRED — Click Settings to configure, Sir.
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Main Content ── */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative', zIndex: 1 }}>

            {/* Left: System Monitor */}
            <div style={{ padding: '12px 0 12px 12px', display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
              <SystemMonitor />
            </div>

            {/* Center: Chat */}
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderLeft: '1px solid rgba(0,200,255,0.07)',
              borderRight: '1px solid rgba(0,200,255,0.07)',
              margin: '0 10px',
            }}>
              <ChatPanel
                messages={messages}
                streamingText={streamingText}
                isStreaming={isStreaming}
                onSend={handleSend}
              />
              <InputBar
                onSend={handleSend}
                onVoiceToggle={handleVoiceToggle}
                onStopSpeaking={() => { abort(); stopSpeaking(); }}
                isStreaming={isStreaming}
                isListening={isListening}
                isSpeaking={isSpeaking}
                interimText={interimText}
                ttsEnabled={ttsEnabled}
                onToggleTTS={handleToggleTTS}
                disabled={!hasGroqKey}
              />
            </div>

            {/* Right: HUD Ring */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 14px 12px 0',
              flexShrink: 0,
              gap: 14,
            }}>
              <HUDRing active={isStreaming} listening={isListening} />
              <div style={{
                textAlign: 'center',
                fontFamily: 'var(--hud-display-font)',
                fontSize: 9,
                color: '#4A7A99',
                letterSpacing: '0.15em',
              }}>
                <motion.div
                  animate={{ opacity: isStreaming || isListening || isSpeaking ? [1, 0.5, 1] : 1 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{
                    color: isListening ? '#FF2D55' : isStreaming ? '#00C8FF' : isSpeaking ? '#00FF88' : '#2A4A5A',
                    textShadow: isStreaming ? '0 0 8px #00C8FF' : isListening ? '0 0 8px #FF2D55' : 'none',
                    marginBottom: 4,
                  }}
                >
                  {isListening ? '◎ LISTENING' : isStreaming ? '◉ PROCESSING' : isSpeaking ? '▶ SPEAKING' : '● STANDBY'}
                </motion.div>
                <div>GROQ · llama-3.3-70b</div>
                {isElectron && <div style={{ marginTop: 2, color: '#1A3A4A' }}>ELECTRON · DESKTOP</div>}
              </div>
            </div>
          </div>

          {/* ── Footer ── */}
          <div style={{
            padding: '3px 16px',
            background: 'rgba(0,3,10,0.9)',
            borderTop: '1px solid rgba(0,200,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9,
            color: '#152535',
            fontFamily: 'var(--hud-display-font)',
            letterSpacing: '0.08em',
            zIndex: 10,
            flexShrink: 0,
          }}>
            <span>STARK INDUSTRIES · PRIVATE AI · MARK XLV</span>
            <span>J.A.R.V.I.S. v3.0 · {new Date().getFullYear()}</span>
            <span>[ JARVIS READY ]</span>
          </div>
        </motion.div>
      )}

      {/* Settings Drawer */}
      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
