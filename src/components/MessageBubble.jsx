/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. MESSAGE BUBBLE — Chat Output Renderer
   ═══════════════════════════════════════════════════════════ */

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

// ── Content sanitizer ────────────────────────────────────────
// Strips markdown-like tokens that LLMs emit but react-markdown
// doesn't render (they appear as literal ++ == characters).
const cleanContent = (text) =>
  text
    // ++inserted text++ → plain text (ins/underline markup)
    .replace(/\+\+(.+?)\+\+/gs, '$1')
    // ==highlighted text== → plain text
    .replace(/==(.+?)==/gs, '$1')
    // Lone ++ sequences that aren't part of any word
    .replace(/(?<![\w`])\+\+(?![\w`])/g, '')
    // Clean up any trailing whitespace artifacts
    .trimEnd();

const JarvisCodeBlock = ({ language, children }) => (
  <div style={{ margin: '10px 0', borderRadius: 6, overflow: 'hidden', border: '1px solid #00C8FF33' }}>
    <div style={{
      background: 'rgba(0,200,255,0.08)',
      padding: '4px 12px',
      display: 'flex', alignItems: 'center', gap: 8,
      borderBottom: '1px solid #00C8FF22',
      fontFamily: 'var(--hud-display-font)',
      fontSize: 9,
      color: '#00C8FF',
      letterSpacing: '0.1em',
    }}>
      <span style={{ color: '#00FF88' }}>═══</span>
      <span>J.A.R.V.I.S. CODE SYNTHESIS</span>
      <span style={{ color: '#00FF88' }}>═══</span>
      <span style={{ marginLeft: 'auto', color: '#4A7A99' }}>{language?.toUpperCase() || 'CODE'}</span>
    </div>
    <SyntaxHighlighter
      language={language || 'text'}
      style={{
        ...vscDarkPlus,
        'pre[class*="language-"]': {
          ...vscDarkPlus['pre[class*="language-"]'],
          background: 'rgba(0,10,20,0.9)',
          margin: 0,
          fontSize: '12px',
        },
      }}
      customStyle={{ margin: 0, borderRadius: 0, background: 'rgba(0,10,20,0.9)', fontSize: 12 }}
      wrapLongLines
    >
      {children}
    </SyntaxHighlighter>
  </div>
);

export const MessageBubble = ({ message, isStreaming = false }) => {
  const isJarvis = message.role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isJarvis ? 'flex-start' : 'flex-end',
        marginBottom: 16,
      }}
    >
      {/* Label */}
      <div style={{
        fontSize: 10,
        fontFamily: 'var(--hud-display-font)',
        letterSpacing: '0.15em',
        color: isJarvis ? '#00C8FF' : '#4A7A99',
        marginBottom: 4,
        textShadow: isJarvis ? '0 0 8px #00C8FF88' : 'none',
      }}>
        {isJarvis ? '[ JARVIS ]' : '[ SIR ]'}
      </div>

      {/* Bubble */}
      <div
        style={{
          maxWidth: '85%',
          padding: '12px 16px',
          borderRadius: isJarvis ? '4px 12px 12px 12px' : '12px 4px 12px 12px',
          background: isJarvis
            ? 'linear-gradient(135deg, rgba(0,40,70,0.8) 0%, rgba(0,20,40,0.9) 100%)'
            : 'linear-gradient(135deg, rgba(0,15,30,0.9) 0%, rgba(0,10,20,0.95) 100%)',
          border: `1px solid ${isJarvis ? 'rgba(0,200,255,0.3)' : 'rgba(0,200,255,0.12)'}`,
          backdropFilter: 'blur(12px)',
          boxShadow: isJarvis
            ? '0 2px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,200,255,0.05), inset 0 1px 0 rgba(0,200,255,0.1)'
            : '0 2px 12px rgba(0,0,0,0.4)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Left accent bar for JARVIS messages */}
        {isJarvis && (
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 2,
            background: 'linear-gradient(180deg, #00C8FF, #003B5C)',
            boxShadow: '0 0 8px #00C8FF88',
          }} />
        )}

        {/* Content */}
        <div style={{
          paddingLeft: isJarvis ? 8 : 0,
          color: isJarvis ? '#C8E8FF' : '#8AA8BB',
          fontSize: 13,
          lineHeight: 1.7,
          fontFamily: 'var(--hud-font)',
        }}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Intercept <pre> (block code) to render our JARVIS code panel
              pre({ children }) {
                // Extract language + content from the nested <code>
                const codeEl = Array.isArray(children) ? children[0] : children;
                const className = codeEl?.props?.className || '';
                const match = /language-(\w+)/.exec(className);
                const lang = match?.[1];
                const content = String(codeEl?.props?.children || '').replace(/\n$/, '');
                return <JarvisCodeBlock language={lang}>{content}</JarvisCodeBlock>;
              },
              // Inline code only
              code({ node, inline, className, children, ...props }) {
                if (!inline) return null; // handled by pre above
                return (
                  <code style={{
                    background: 'rgba(0,200,255,0.1)',
                    border: '1px solid rgba(0,200,255,0.2)',
                    borderRadius: 3,
                    padding: '1px 5px',
                    color: '#00C8FF',
                    fontSize: '0.9em',
                  }} {...props}>{children}</code>
                );
              },
              p({ children }) {
                return <p style={{ marginBottom: 8, lineHeight: 1.7 }}>{children}</p>;
              },
              strong({ children }) {
                return <strong style={{ color: '#00C8FF', fontWeight: 600 }}>{children}</strong>;
              },
              em({ children }) {
                return <em style={{ color: '#00A8DD', fontStyle: 'italic' }}>{children}</em>;
              },
              ul({ children }) {
                return <ul style={{ paddingLeft: 16, marginBottom: 8 }}>{children}</ul>;
              },
              li({ children }) {
                return (
                  <li style={{ marginBottom: 3, listStyleType: 'none', paddingLeft: 12, position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#00C8FF' }}>›</span>
                    {children}
                  </li>
                );
              },
              h1: ({ children }) => <h1 style={{ color: '#00C8FF', borderBottom: '1px solid #00C8FF33', paddingBottom: 4, marginBottom: 8, fontSize: 16 }}>{children}</h1>,
              h2: ({ children }) => <h2 style={{ color: '#00C8FF', marginBottom: 6, fontSize: 14 }}>{children}</h2>,
              h3: ({ children }) => <h3 style={{ color: '#00A8DD', marginBottom: 4, fontSize: 13 }}>{children}</h3>,
              blockquote: ({ children }) => (
                <blockquote style={{ borderLeft: '2px solid #00C8FF', paddingLeft: 12, color: '#4A7A99', margin: '8px 0', fontStyle: 'italic' }}>
                  {children}
                </blockquote>
              ),
              hr: () => <hr style={{ border: 'none', borderTop: '1px solid #00C8FF22', margin: '10px 0' }} />,
            }}
          >
            {cleanContent(message.content)}
          </ReactMarkdown>

          {/* Streaming cursor */}
          {isStreaming && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              style={{ color: '#00C8FF', marginLeft: 2, fontWeight: 'bold' }}
            >▊</motion.span>
          )}
        </div>
      </div>

      {/* Timestamp */}
      <div style={{ fontSize: 10, color: '#2A4A5A', marginTop: 3, fontFamily: 'var(--hud-font)' }}>
        {message.timestamp ? new Date(message.timestamp).toLocaleTimeString() : ''}
      </div>
    </motion.div>
  );
};
