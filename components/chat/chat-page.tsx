'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Sparkle, Plus, Close, Arrow, ArrowUp, Mic, Paperclip, ChevronLeft } from '@/components/ui/icons';
import { PreviewPane } from '@/components/chat/preview-pane';
import { ToolCard } from '@/components/chat/tool-cards';
import { replyFor, type ChatMessage } from '@/lib/chat-replies';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ghostBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink08}`,
  background: 'transparent', color: C.ink80,
  fontFamily: FONT.sans, fontSize: 12, cursor: 'pointer',
};

const iconSquare: React.CSSProperties = {
  width: 30, height: 30, borderRadius: 10, border: 'none', background: 'transparent', color: C.ink60,
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
};

const SUGGESTIONS = [
  'What GLP-1 is right for me?',
  "Pill vs injection — what's better?",
  'How does Clyne compare to LillyDirect?',
  'Do I qualify? (BMI 32, age 41)',
  'Explain my A1c of 6.3',
  'Side effects of semaglutide',
];

export function ChatPage({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  const search = useSearchParams();
  const initialQ = search?.get('q') || '';

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', text: "Hi, I'm Clyne AI. Tell me what you'd like to work on — weight, hair, energy, sleep, labs, anything." },
  ]);
  const [input, setInput] = useState(initialQ);
  const [streaming, setStreaming] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const initSentRef = useRef(false);

  const empty = messages.length <= 1 && !initialQ;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, streaming]);

  useEffect(() => {
    if (initialQ && !initSentRef.current) {
      initSentRef.current = true;
      const t = setTimeout(() => send(initialQ, true), 300);
      return () => clearTimeout(t);
    }
  }, []);

  function send(text: string, isInitial = false) {
    if (!text) return;
    setMessages(m => [...m, { role: 'user', text }]);
    if (!isInitial) setInput('');
    setStreaming(true);
    setTimeout(() => {
      const reply = replyFor(text);
      setMessages(m => [...m, reply]);
      setStreaming(false);
      setPreviewUrl(prev => (reply.preview && !prev ? reply.preview : prev));
    }, 700);
  }

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!dragging) return;
      const pct = Math.min(80, Math.max(28, (e.clientX / window.innerWidth) * 100));
      setSplit(pct);
    }
    function onUp() { setDragging(false); }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [dragging]);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: C.paper }}>
      {/* Top bar */}
      <div style={{
        height: 56, borderBottom: `1px solid ${C.ink08}`, background: C.paper,
        display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16,
      }}>
        <Link href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, color: C.ink60,
          fontFamily: FONT.sans, fontSize: 13, textDecoration: 'none',
        }}>
          <ChevronLeft size={14} />
          Home
        </Link>
        <div style={{ width: 1, height: 20, background: C.ink08 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkle size={14} style={{ color: accent }} />
          <span style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink, fontWeight: 500 }}>Clyne AI</span>
          <span style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40, marginLeft: 6 }}>
            CONCIERGE · v3
          </span>
        </div>
        <div style={{ flex: 1 }} />
        {previewUrl && (
          <button onClick={() => setPreviewUrl(null)} style={ghostBtn}>
            <Close size={13} /> Close preview
          </button>
        )}
        <button onClick={() => setMessages([messages[0]])} style={ghostBtn}>
          <Plus size={13} /> New chat
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* LEFT — chat */}
        <div style={{
          flex: previewUrl ? `0 0 ${split}%` : '1 1 100%',
          display: 'flex', flexDirection: 'column',
          borderRight: previewUrl ? `1px solid ${C.ink08}` : 'none',
          minWidth: 0,
        }}>
          <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: previewUrl ? '40px 40px' : '40px 80px' }}>
            <div style={{ maxWidth: previewUrl ? 680 : 820, margin: '0 auto', paddingBottom: 120 }}>
              {empty ? (
                <EmptyState onPick={q => send(q)} accent={accent} />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
                  {messages.map((m, i) => (
                    <MessageView key={i} m={m} accent={accent} onPreview={setPreviewUrl} previewUrl={previewUrl} onFollow={q => send(q)} />
                  ))}
                  {streaming && <TypingDots accent={accent} />}
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={() => send(input)}
            accent={accent}
            wide={!previewUrl}
          />
        </div>

        {/* DRAG HANDLE */}
        {previewUrl && (
          <div onMouseDown={() => setDragging(true)} style={{
            width: 6, cursor: 'col-resize', background: 'transparent', position: 'relative', flexShrink: 0,
          }}>
            <div style={{
              position: 'absolute', inset: 0, left: 2, right: 2,
              background: dragging ? accent : 'transparent',
              borderLeft: `1px solid ${C.ink08}`,
            }} />
          </div>
        )}

        {/* RIGHT — preview */}
        {previewUrl && <PreviewPane url={previewUrl} accent={accent} onClose={() => setPreviewUrl(null)} />}
      </div>
    </div>
  );
}

function EmptyState({ onPick, accent }: { onPick: (q: string) => void; accent: string }) {
  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>
        WHAT CAN WE HELP WITH
      </div>
      <h1 style={{
        fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em',
        fontSize: 72, lineHeight: 0.95, color: C.ink, margin: '14px 0 0',
      }}>
        How can we <span style={{ fontStyle: 'italic', color: accent }}>help?</span>
      </h1>
      <p style={{ fontFamily: FONT.sans, fontSize: 18, color: C.ink60, marginTop: 16, maxWidth: 600, lineHeight: 1.5 }}>
        Ask anything about treatments, dosing, costs, or your own health.
        Clyne AI will open the relevant page beside this chat.
      </p>
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {SUGGESTIONS.map(c => (
          <button key={c} onClick={() => onPick(c)} style={{
            textAlign: 'left', padding: '16px 18px', borderRadius: 14,
            border: `1px solid ${C.ink08}`, background: C.paper, cursor: 'pointer',
            fontFamily: FONT.sans, fontSize: 15, color: C.ink, letterSpacing: '-0.01em',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          }}>
            {c} <Arrow size={14} style={{ color: C.ink40 }} />
          </button>
        ))}
      </div>
      <div style={{ marginTop: 40, padding: 18, background: C.bone, border: `1px solid ${C.ink08}` }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>HOW THIS WORKS</div>
        <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink80, marginTop: 8, lineHeight: 1.55 }}>
          Clyne AI is a clinical assistant, not a doctor. It surfaces the right medications, labs,
          and articles — but every prescription is written by a US-licensed physician after reviewing your case.
        </div>
      </div>
    </div>
  );
}

function MessageView({
  m, accent, onPreview, previewUrl, onFollow,
}: {
  m: ChatMessage; accent: string; onPreview: (url: string) => void; previewUrl: string | null; onFollow: (q: string) => void;
}) {
  if (m.role === 'user') {
    return (
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{
          background: C.ink, color: C.paper, padding: '12px 16px', borderRadius: 16,
          fontFamily: FONT.sans, fontSize: 15.5, lineHeight: 1.5, maxWidth: '80%',
          letterSpacing: '-0.01em',
        }}>
          {m.text}
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999, background: C.tealMist,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2,
        border: `1px solid ${accent}40`,
      }}>
        <Sparkle size={14} style={{ color: C.tealDeep }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: FONT.sans, fontSize: 15.5, lineHeight: 1.55, color: C.ink,
          letterSpacing: '-0.01em', whiteSpace: 'pre-wrap',
        }}>
          {m.text}
        </div>
        {m.citations && (
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {m.citations.map(c => (
              <span key={c} style={{
                fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.08em',
                padding: '3px 7px', border: `1px solid ${C.ink08}`, color: C.ink60, background: C.bone,
              }}>
                {c}
              </span>
            ))}
          </div>
        )}
        {m.actions && m.actions.length > 0 && (
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {m.actions.map((a, i) => (
              <ToolCard
                key={i}
                action={a}
                accent={accent}
                onPreview={onPreview}
                active={'url' in a && previewUrl === a.url}
              />
            ))}
          </div>
        )}
        {m.follow && (
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {m.follow.map(f => (
              <button key={f} onClick={() => onFollow(f)} style={{
                padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink08}`,
                background: C.paper, color: C.ink80,
                fontFamily: FONT.sans, fontSize: 12, cursor: 'pointer',
              }}>
                {f}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingDots({ accent }: { accent: string }) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999, background: C.tealMist,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${accent}40`,
      }}>
        <Sparkle size={14} style={{ color: C.tealDeep }} />
      </div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '10px 0' }}>
        {[0, 1, 2].map(i => (
          <span key={i} className="animate-blink" style={{
            width: 6, height: 6, borderRadius: 999, background: C.ink40,
            animationDelay: `${i * 0.18}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

function ChatInput({
  value, onChange, onSend, accent, wide,
}: {
  value: string; onChange: (s: string) => void; onSend: () => void; accent: string; wide: boolean;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ padding: '16px 40px 22px', background: `linear-gradient(180deg, transparent, ${C.paper} 40%)` }}>
      <div style={{ maxWidth: wide ? 820 : 680, margin: '0 auto' }}>
        <form onSubmit={e => { e.preventDefault(); onSend(); }} style={{
          background: C.paper, border: `1px solid ${focus ? accent : C.ink20}`,
          borderRadius: 18, padding: 10,
          boxShadow: focus
            ? `0 0 0 4px ${accent}22, 0 12px 28px -18px rgba(11,16,16,0.2)`
            : '0 12px 28px -18px rgba(11,16,16,0.2)',
          transition: 'all 0.18s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 6px' }}>
            <Sparkle size={16} style={{ color: accent }} />
            <input
              value={value}
              onChange={e => onChange(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              placeholder="Ask Clyne AI anything…"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontFamily: FONT.sans, fontSize: 16, color: C.ink, letterSpacing: '-0.01em',
              }}
            />
            <button type="button" style={iconSquare}><Paperclip size={14} /></button>
            <button type="button" style={iconSquare}><Mic size={14} /></button>
            <button type="submit" disabled={!value} style={{
              width: 34, height: 34, borderRadius: 999, border: 'none',
              background: value ? C.ink : C.ink20, color: C.paper,
              cursor: value ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ArrowUp size={16} />
            </button>
          </div>
        </form>
        <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.1em', color: C.ink40 }}>
          CLYNE AI PROVIDES GENERAL HEALTH INFO, NOT MEDICAL ADVICE · ENCRYPTED · HIPAA
        </div>
      </div>
    </div>
  );
}
