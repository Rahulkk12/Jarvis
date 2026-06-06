/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. VOICE VISUALIZER — Waveform Bar Component
   ═══════════════════════════════════════════════════════════ */

import { motion } from 'framer-motion';

export const VoiceVisualizer = ({ isListening = false, isSpeaking = false }) => {
  const active = isListening || isSpeaking;
  const barCount = 32;
  const color = isListening ? '#FF2D55' : '#00C8FF';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      height: 36,
      padding: '0 12px',
    }}>
      {Array.from({ length: barCount }).map((_, i) => {
        const center = barCount / 2;
        const distFromCenter = Math.abs(i - center) / center;
        const baseHeight = active ? (1 - distFromCenter * 0.5) * 20 : 3;

        return (
          <motion.div
            key={i}
            style={{
              width: 2,
              borderRadius: 1,
              background: active
                ? `linear-gradient(180deg, ${color}, ${color}44)`
                : '#1A3A4A',
              boxShadow: active ? `0 0 4px ${color}88` : 'none',
            }}
            animate={active ? {
              height: [
                baseHeight,
                baseHeight * (0.4 + Math.random() * 1.6),
                baseHeight * (0.3 + Math.random()),
                baseHeight,
              ],
            } : { height: 3 }}
            transition={active ? {
              duration: 0.4 + Math.random() * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.02,
            } : { duration: 0.3 }}
          />
        );
      })}
    </div>
  );
};
