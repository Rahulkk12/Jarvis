/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. SETTINGS PANEL — API Key Management Drawer
   ═══════════════════════════════════════════════════════════ */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Key, Mic, Volume2, Brain, Save, RotateCcw, ChevronDown } from 'lucide-react';
import { getSettings, saveSettings, clearMemory } from '../engine/memoryStore';
import { fetchElevenLabsVoices } from '../engine/ttsService';

const Field = ({ label, type = 'text', value, onChange, placeholder, icon }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{
      display: 'flex', alignItems: 'center', gap: 6,
      fontSize: 10, color: '#4A7A99', letterSpacing: '0.15em',
      marginBottom: 5, fontFamily: 'var(--hud-display-font)',
    }}>
      {icon} {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: '100%',
        padding: '8px 12px',
        background: 'rgba(0,20,40,0.8)',
        border: '1px solid rgba(0,200,255,0.2)',
        borderRadius: 6,
        color: '#C8E8FF',
        fontFamily: 'var(--hud-font)',
        fontSize: 12,
        outline: 'none',
        transition: 'border-color 0.2s',
      }}
      onFocus={e => e.target.style.borderColor = '#00C8FF'}
      onBlur={e => e.target.style.borderColor = 'rgba(0,200,255,0.2)'}
    />
  </div>
);

const Toggle = ({ label, value, onChange }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
    <span style={{ fontSize: 12, color: '#C8E8FF' }}>{label}</span>
    <motion.div
      onClick={() => onChange(!value)}
      style={{
        width: 44, height: 22,
        borderRadius: 11,
        background: value ? 'rgba(0,200,255,0.3)' : 'rgba(255,255,255,0.05)',
        border: `1px solid ${value ? '#00C8FF' : 'rgba(0,200,255,0.2)'}`,
        cursor: 'pointer',
        position: 'relative',
        transition: 'all 0.2s',
        boxShadow: value ? '0 0 8px #00C8FF44' : 'none',
      }}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          width: 16, height: 16,
          borderRadius: '50%',
          background: value ? '#00C8FF' : '#2A4A5A',
          position: 'absolute',
          top: 2,
          boxShadow: value ? '0 0 6px #00C8FF' : 'none',
        }}
      />
    </motion.div>
  </div>
);

export const SettingsPanel = ({ open, onClose }) => {
  const [settings, setSettings] = useState(getSettings());
  const [voices, setVoices] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) setSettings(getSettings());
  }, [open]);

  const loadVoices = async () => {
    try {
      const v = await fetchElevenLabsVoices();
      setVoices(v);
    } catch (e) {
      console.warn('Could not load ElevenLabs voices:', e);
    }
  };

  const handleSave = () => {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearMemory = () => {
    clearMemory();
    alert('[ JARVIS ] Session memory cleared, Sir.');
  };

  const set = (key) => (val) => setSettings(s => ({ ...s, [key]: val }));

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
            }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0,
              width: 340, zIndex: 201,
              background: 'rgba(0,8,20,0.97)',
              borderLeft: '1px solid rgba(0,200,255,0.2)',
              backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid rgba(0,200,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontFamily: 'var(--hud-display-font)', fontSize: 13, color: '#00C8FF', letterSpacing: '0.1em' }}>
                  ⚙ STARK SETTINGS
                </div>
                <div style={{ fontSize: 10, color: '#4A7A99', marginTop: 2 }}>System Configuration Interface</div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, color: '#FF2D55' }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                style={{ background: 'none', border: 'none', color: '#4A7A99', cursor: 'pointer' }}
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflow: 'auto', padding: '20px' }}>

              {/* Section: API Keys */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.25em', marginBottom: 12, fontFamily: 'var(--hud-display-font)' }}>
                  ── API KEYS ──────────────────────
                </div>

                <Field
                  label="GROQ API KEY"
                  type="password"
                  value={settings.groqKey}
                  onChange={set('groqKey')}
                  placeholder="gsk_..."
                  icon={<Brain size={11} />}
                />
                <Field
                  label="ELEVENLABS API KEY"
                  type="password"
                  value={settings.elevenLabsKey}
                  onChange={set('elevenLabsKey')}
                  placeholder="your-elevenlabs-key"
                  icon={<Volume2 size={11} />}
                />
                <Field
                  label="SERPAPI KEY (optional)"
                  type="password"
                  value={settings.serpApiKey}
                  onChange={set('serpApiKey')}
                  placeholder="your-serpapi-key"
                  icon={<Key size={11} />}
                />
              </div>

              {/* Section: Voice */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.25em', marginBottom: 12, fontFamily: 'var(--hud-display-font)' }}>
                  ── VOICE SETTINGS ────────────────
                </div>

                <Toggle label="Voice Output Enabled" value={settings.ttsEnabled} onChange={set('ttsEnabled')} />

                {/* TTS Engine Switch */}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 10, color: '#4A7A99', letterSpacing: '0.15em', display: 'block', marginBottom: 8, fontFamily: 'var(--hud-display-font)' }}>
                    TTS ENGINE
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[
                      { val: 'browser', label: 'Browser (Default)' },
                      { val: 'elevenlabs', label: 'ElevenLabs' },
                    ].map(({ val, label }) => (
                      <motion.button
                        key={val}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => set('ttsEngine')(val)}
                        style={{
                          flex: 1,
                          padding: '8px',
                          border: `1px solid ${settings.ttsEngine === val ? '#00C8FF' : 'rgba(0,200,255,0.15)'}`,
                          borderRadius: 6,
                          background: settings.ttsEngine === val ? 'rgba(0,200,255,0.15)' : 'rgba(0,200,255,0.03)',
                          color: settings.ttsEngine === val ? '#00C8FF' : '#4A7A99',
                          cursor: 'pointer',
                          fontSize: 11,
                          fontFamily: 'var(--hud-font)',
                          boxShadow: settings.ttsEngine === val ? '0 0 10px #00C8FF22' : 'none',
                          transition: 'all 0.2s',
                        }}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                  {settings.ttsEngine === 'elevenlabs' && settings.elevenLabsKey && (
                    <div style={{ marginTop: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label style={{ fontSize: 10, color: '#4A7A99', letterSpacing: '0.1em', fontFamily: 'var(--hud-display-font)' }}>
                          VOICE
                        </label>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          onClick={loadVoices}
                          style={{
                            fontSize: 10, color: '#00C8FF', background: 'none',
                            border: '1px solid rgba(0,200,255,0.2)', borderRadius: 4,
                            padding: '2px 8px', cursor: 'pointer', fontFamily: 'var(--hud-font)',
                          }}
                        >
                          Load Voices
                        </motion.button>
                      </div>
                      {voices.length > 0 ? (
                        <select
                          value={settings.elevenLabsVoice}
                          onChange={e => set('elevenLabsVoice')(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px 12px',
                            background: 'rgba(0,20,40,0.8)',
                            border: '1px solid rgba(0,200,255,0.2)',
                            borderRadius: 6,
                            color: '#C8E8FF',
                            fontFamily: 'var(--hud-font)',
                            fontSize: 12,
                          }}
                        >
                          {voices.map(v => (
                            <option key={v.voice_id} value={v.voice_id}>{v.name}</option>
                          ))}
                        </select>
                      ) : (
                        <div style={{ fontSize: 11, color: '#4A7A99', fontStyle: 'italic' }}>
                          Click "Load Voices" to see available voices
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Section: Preferences */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.25em', marginBottom: 12, fontFamily: 'var(--hud-display-font)' }}>
                  ── PREFERENCES ───────────────────
                </div>
                <Field
                  label="SALUTATION (how JARVIS addresses you)"
                  value={settings.salutation}
                  onChange={set('salutation')}
                  placeholder="Sir / Ma'am / Boss"
                  icon={<Mic size={11} />}
                />
              </div>

              {/* Memory Clear */}
              <motion.button
                whileHover={{ scale: 1.02, borderColor: '#FF2D55' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClearMemory}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: 'rgba(255,45,85,0.05)',
                  border: '1px solid rgba(255,45,85,0.2)',
                  borderRadius: 6,
                  color: '#FF2D55',
                  cursor: 'pointer',
                  fontSize: 11,
                  fontFamily: 'var(--hud-font)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'all 0.2s',
                }}
              >
                <RotateCcw size={12} /> Clear Session Memory
              </motion.button>
            </div>

            {/* Save Button */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(0,200,255,0.15)' }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: saved ? 'rgba(0,255,136,0.15)' : 'rgba(0,200,255,0.12)',
                  border: `1px solid ${saved ? '#00FF88' : 'rgba(0,200,255,0.4)'}`,
                  borderRadius: 8,
                  color: saved ? '#00FF88' : '#00C8FF',
                  cursor: 'pointer',
                  fontFamily: 'var(--hud-display-font)',
                  fontSize: 12,
                  letterSpacing: '0.1em',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  boxShadow: saved ? '0 0 16px #00FF8844' : '0 0 12px #00C8FF22',
                  transition: 'all 0.3s',
                }}
              >
                <Save size={13} />
                {saved ? '✓ CONFIGURATION SAVED' : 'SAVE CONFIGURATION'}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
