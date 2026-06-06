/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. INPUT BAR — Stark Terminal Interface
   ═══════════════════════════════════════════════════════════ */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, Square, Volume2, VolumeX } from 'lucide-react';
import { VoiceVisualizer } from './VoiceVisualizer';

export const InputBar = ({
  onSend,
  onVoiceToggle,
  onStopSpeaking,
  isStreaming,
  isListening,
  isSpeaking,
  interimText,
  ttsEnabled,
  onToggleTTS,
  disabled = false,
}) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleSend = () => {
    const text = value.trim() || interimText.trim();
    if (!text || isStreaming || disabled) return;
    onSend(text);
    setValue('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      padding: '12px 16px',
      background: 'rgba(0,10,20,0.8)',
      borderTop: '1px solid rgba(0,200,255,0.15)',
      backdropFilter: 'blur(16px)',
    }}>
      {/* Waveform */}
      <VoiceVisualizer isListening={isListening} isSpeaking={isSpeaking} />

      {/* Interim voice text */}
      <AnimatePresence>
        {interimText && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              padding: '4px 12px',
              color: '#FF2D55',
              fontSize: 12,
              fontStyle: 'italic',
              textShadow: '0 0 8px #FF2D5566',
            }}
          >
            ◎ {interimText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Row */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 8,
        marginTop: 8,
      }}>
        {/* Corner decoration */}
        <div style={{
          position: 'absolute',
          left: 16,
          fontSize: 10,
          color: '#00C8FF44',
          fontFamily: 'var(--hud-display-font)',
          pointerEvents: 'none',
          bottom: 72,
        }}>
          STARK://INPUT
        </div>

        {/* TTS Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggleTTS}
          title={ttsEnabled ? 'Disable voice output' : 'Enable voice output'}
          style={{
            background: 'none',
            border: '1px solid rgba(0,200,255,0.2)',
            borderRadius: 8,
            padding: '8px',
            cursor: 'pointer',
            color: ttsEnabled ? '#00C8FF' : '#2A4A5A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 0.2s',
          }}
        >
          {ttsEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </motion.button>

        {/* Text Area */}
        <div style={{
          flex: 1,
          position: 'relative',
          background: 'rgba(0,20,40,0.7)',
          border: `1px solid ${isListening ? '#FF2D55' : isStreaming ? '#00C8FF' : 'rgba(0,200,255,0.2)'}`,
          borderRadius: 10,
          overflow: 'hidden',
          boxShadow: isListening
            ? '0 0 12px #FF2D5533'
            : isStreaming
            ? '0 0 12px #00C8FF33'
            : 'none',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder={isListening ? '◎ Listening...' : 'Enter command, Sir...'}
            disabled={disabled || isStreaming}
            rows={1}
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: isListening ? '#FF2D55' : '#C8E8FF',
              fontFamily: 'var(--hud-font)',
              fontSize: 13,
              resize: 'none',
              maxHeight: 120,
              overflowY: 'auto',
              caretColor: '#00C8FF',
            }}
          />
          {/* Active scanner line */}
          {isStreaming && (
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', bottom: 0, left: 0,
                width: '40%', height: 1,
                background: 'linear-gradient(90deg, transparent, #00C8FF, transparent)',
              }}
            />
          )}
        </div>

        {/* Voice Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onVoiceToggle}
          style={{
            width: 40, height: 40,
            borderRadius: '50%',
            border: `1px solid ${isListening ? '#FF2D55' : 'rgba(0,200,255,0.3)'}`,
            background: isListening
              ? 'rgba(255,45,85,0.2)'
              : 'rgba(0,200,255,0.08)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isListening ? '#FF2D55' : '#00C8FF',
            flexShrink: 0,
            boxShadow: isListening ? '0 0 16px #FF2D5544' : 'none',
            transition: 'all 0.2s',
          }}
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
        </motion.button>

        {/* Send / Stop Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={isStreaming ? onStopSpeaking : handleSend}
          disabled={!isStreaming && !value.trim() && !interimText}
          style={{
            width: 40, height: 40,
            borderRadius: 10,
            border: `1px solid ${isStreaming ? '#FF6B00' : 'rgba(0,200,255,0.3)'}`,
            background: isStreaming
              ? 'rgba(255,107,0,0.15)'
              : (value.trim() || interimText)
              ? 'rgba(0,200,255,0.15)'
              : 'rgba(0,200,255,0.03)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isStreaming ? '#FF6B00' : '#00C8FF',
            flexShrink: 0,
            opacity: (!isStreaming && !value.trim() && !interimText) ? 0.3 : 1,
            transition: 'all 0.2s',
          }}
        >
          {isStreaming ? <Square size={14} /> : <Send size={15} />}
        </motion.button>
      </div>
    </div>
  );
};
