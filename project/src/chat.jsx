// Clyne AI Chat — full-viewport split-screen concierge
const { CLYNE: C, ClyneWordmark: CW, Ic: I, PlaceholderImage: PH, Pill: P, MonoLabel: M } = window;

function ChatPage({ onNav, accent, initialQ }) {
  const [messages, setMessages] = React.useState([
    { role: 'ai', text: "Hi, I'm Clyne AI. Tell me what you'd like to work on — weight, hair, energy, sleep, labs, anything.", actions: [] },
  ]);
  const [input, setInput] = React.useState(initialQ || '');
  const [streaming, setStreaming] = React.useState(false);
  const [previewUrl, setPreviewUrl] = React.useState(null);
  const [split, setSplit] = React.useState(50);
  const [dragging, setDragging] = React.useState(false);
  const scrollRef = React.useRef();

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  React.useEffect(() => {
    if (initialQ) {
      // auto-send after mount
      setTimeout(() => send(initialQ, true), 300);
    }
  }, []);

  function send(text, isInitial) {
    if (!text) return;
    setMessages(m => [...m, { role: 'user', text }]);
    if (!isInitial) setInput('');
    setStreaming(true);
    setTimeout(() => {
      const reply = replyFor(text);
      setMessages(m => [...m, reply]);
      setStreaming(false);
      if (reply.preview && !previewUrl) setPreviewUrl(reply.preview);
    }, 700);
  }

  React.useEffect(() => {
    function onMove(e) {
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

  const empty = messages.length <= 1 && !initialQ;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: C.paper }}>
      <ChatTopBar onNav={onNav} onNewChat={() => setMessages([messages[0]])} onClosePreview={() => setPreviewUrl(null)} previewOpen={!!previewUrl}/>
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
              {empty ? <ChatEmpty onPick={(q) => send(q)} accent={accent}/> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
                  {messages.map((m, i) => <Msg key={i} m={m} accent={accent} onPreview={(u) => setPreviewUrl(u)} previewUrl={previewUrl}/>)}
                  {streaming && <TypingDots accent={accent}/>}
                </div>
              )}
            </div>
          </div>
          <ChatInput value={input} onChange={setInput} onSend={() => send(input)} accent={accent} wide={!previewUrl}/>
        </div>

        {/* SPLIT HANDLE */}
        {previewUrl && (
          <div onMouseDown={() => setDragging(true)} style={{
            width: 6, cursor: 'col-resize', background: 'transparent', position: 'relative', flexShrink: 0,
          }}>
            <div style={{
              position: 'absolute', inset: 0, left: 2, right: 2,
              background: dragging ? accent : 'transparent',
              borderLeft: `1px solid ${C.ink08}`,
            }}/>
          </div>
        )}

        {/* RIGHT — preview */}
        {previewUrl && <PreviewPane url={previewUrl} accent={accent} onClose={() => setPreviewUrl(null)}/>}
      </div>
    </div>
  );
}

function ChatTopBar({ onNav, onNewChat, onClosePreview, previewOpen }) {
  return (
    <div style={{
      height: 56, borderBottom: `1px solid ${C.ink08}`, background: C.paper,
      display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16,
    }}>
      <button onClick={() => onNav('home')} style={{
        display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: 'none', cursor: 'pointer',
        color: C.ink60, fontFamily: "'Geist', sans-serif", fontSize: 13,
      }}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Home
      </button>
      <div style={{ width: 1, height: 20, background: C.ink08 }}/>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <I.Sparkle width="14" height="14" style={{ color: C.teal }}/>
        <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: C.ink, fontWeight: 500 }}>Clyne AI</span>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40, marginLeft: 6 }}>CONCIERGE · v3</span>
      </div>
      <div style={{ flex: 1 }}/>
      {previewOpen && (
        <button onClick={onClosePreview} style={ghostBtn}>
          <I.Close width="13" height="13"/> Close preview
        </button>
      )}
      <button onClick={onNewChat} style={ghostBtn}>
        <I.Plus width="13" height="13"/> New chat
      </button>
    </div>
  );
}

const ghostBtn = {
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink08}`,
  background: 'transparent', color: C.ink80, fontFamily: "'Geist', sans-serif", fontSize: 12, cursor: 'pointer',
};

function ChatEmpty({ onPick, accent }) {
  const chips = [
    "What GLP-1 is right for me?",
    "Pill vs injection — what's better?",
    "How does Clyne compare to LillyDirect?",
    "Do I qualify? (BMI 32, age 41)",
    "Explain my A1c of 6.3",
    "Side effects of semaglutide",
  ];
  return (
    <div style={{ paddingTop: 60 }}>
      <M>WHAT CAN WE HELP WITH</M>
      <h1 style={{
        fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.04em',
        fontSize: 72, lineHeight: 0.95, color: C.ink, margin: '14px 0 0',
      }}>
        How can we <span style={{ fontStyle: 'italic', color: accent }}>help?</span>
      </h1>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, color: C.ink60, marginTop: 16, maxWidth: 600, lineHeight: 1.5 }}>
        Ask anything about treatments, dosing, costs, or your own health.
        Clyne AI will open the relevant page beside this chat.
      </p>
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {chips.map(c => (
          <button key={c} onClick={() => onPick(c)} style={{
            textAlign: 'left', padding: '16px 18px', borderRadius: 14,
            border: `1px solid ${C.ink08}`, background: C.paper, cursor: 'pointer',
            fontFamily: "'Geist', sans-serif", fontSize: 15, color: C.ink,
            letterSpacing: '-0.01em',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          }}>
            {c} <I.Arrow width="14" height="14" style={{ color: C.ink40 }}/>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 40, padding: 18, background: C.bone, border: `1px solid ${C.ink08}` }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>HOW THIS WORKS</div>
        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: C.ink80, marginTop: 8, lineHeight: 1.55 }}>
          Clyne AI is a clinical assistant, not a doctor. It surfaces the right medications, labs,
          and articles — but every prescription is written by a US-licensed physician after reviewing your case.
        </div>
      </div>
    </div>
  );
}

function Msg({ m, accent, onPreview, previewUrl }) {
  if (m.role === 'user') {
    return (
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{
          background: C.ink, color: C.paper, padding: '12px 16px', borderRadius: 16,
          fontFamily: "'Geist', sans-serif", fontSize: 15.5, lineHeight: 1.5, maxWidth: '80%',
          letterSpacing: '-0.01em',
        }}>{m.text}</div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999, background: C.tealMist,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2,
        border: `1px solid ${C.teal}40`,
      }}>
        <I.Sparkle width="14" height="14" style={{ color: C.tealDeep }}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "'Geist', sans-serif", fontSize: 15.5, lineHeight: 1.55, color: C.ink,
          letterSpacing: '-0.01em', whiteSpace: 'pre-wrap',
        }}>{m.text}</div>
        {m.citations && (
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {m.citations.map((c, i) => (
              <span key={i} style={{
                fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.08em',
                padding: '3px 7px', border: `1px solid ${C.ink08}`, color: C.ink60, background: C.bone,
              }}>{c}</span>
            ))}
          </div>
        )}
        {m.actions && m.actions.length > 0 && (
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {m.actions.map((a, i) => <ToolCard key={i} a={a} accent={accent} onPreview={onPreview} active={previewUrl === a.url}/>)}
          </div>
        )}
        {m.follow && (
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {m.follow.map((f, i) => (
              <span key={i} style={{
                padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink08}`,
                background: C.paper, color: C.ink80,
                fontFamily: "'Geist', sans-serif", fontSize: 12, cursor: 'pointer',
              }}>{f}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ToolCard({ a, accent, onPreview, active }) {
  if (a.type === 'product') {
    return (
      <button onClick={() => onPreview(a.url)} style={{
        width: '100%', textAlign: 'left', cursor: 'pointer',
        padding: 14, background: C.paper, border: `1px solid ${active ? accent : C.ink08}`,
        boxShadow: active ? `0 0 0 3px ${accent}22` : 'none',
        display: 'flex', gap: 14, alignItems: 'center', borderRadius: 12,
      }}>
        <PH label="RX" ratio="1/1" style={{ width: 64, height: 64 }}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>{a.tag}</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 500, color: C.ink, marginTop: 2, letterSpacing: '-0.01em' }}>{a.name}</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.ink60, marginTop: 2 }}>{a.desc}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, fontWeight: 500, color: C.ink }}>{a.price}</div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40 }}>PREVIEW →</div>
        </div>
      </button>
    );
  }
  if (a.type === 'nav') {
    return (
      <button onClick={() => onPreview(a.url)} style={{
        width: '100%', textAlign: 'left', cursor: 'pointer',
        padding: '12px 14px', background: C.bone, border: `1px solid ${active ? accent : C.ink08}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>OPEN PAGE</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: C.ink, marginTop: 2 }}>{a.label}</div>
        </div>
        <I.External width="14" height="14" style={{ color: C.ink60 }}/>
      </button>
    );
  }
  if (a.type === 'calc') {
    return <CalcCard a={a} accent={accent}/>;
  }
  if (a.type === 'labs') {
    return <LabsCard a={a} accent={accent}/>;
  }
  if (a.type === 'plan') {
    return <PlanCard a={a} accent={accent}/>;
  }
  return null;
}

// --- Tool cards embedded in chat ---
function CalcCard({ a, accent }) {
  return (
    <div style={{ padding: 16, background: C.bone, border: `1px solid ${C.ink08}` }}>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>BMI & ELIGIBILITY</div>
      <div style={{ marginTop: 10, display: 'flex', gap: 28 }}>
        {[
          { l: 'BMI', v: '31.2' },
          { l: 'TARGET', v: '25.0' },
          { l: 'ELIGIBLE', v: 'YES', hi: true },
          { l: '12-WK PROJ.', v: '−8.1%' },
        ].map(k => (
          <div key={k.l}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>{k.l}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 26, letterSpacing: '-0.02em', color: k.hi ? accent : C.ink, marginTop: 4, fontWeight: 500 }}>{k.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LabsCard({ a, accent }) {
  return (
    <div style={{ padding: 16, background: C.paper, border: `1px solid ${C.ink08}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>LAB PANEL · LAST 4 QUARTERS</div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40 }}>SOURCE: LABCORP</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14 }}>
        {[
          { l: 'HBA1C', v: '6.3', u: '%', s: 'high', t: [5.8, 5.9, 6.0, 6.1, 6.3] },
          { l: 'LDL-C', v: '118', u: 'mg/dL', s: 'high', t: [112, 115, 115, 118, 118] },
          { l: 'BP', v: '128/82', u: '', s: 'normal', t: [120, 124, 126, 126, 128] },
          { l: 'CRP', v: '2.1', u: 'mg/L', s: 'normal', t: [2.0, 2.2, 1.9, 2.1, 2.1] },
        ].map(k => (
          <div key={k.l} style={{ border: `1px solid ${C.ink08}`, padding: 10 }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink40 }}>{k.l}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 22, letterSpacing: '-0.02em', color: C.ink, marginTop: 2, fontWeight: 500 }}>
              {k.v}<span style={{ fontSize: 11, color: C.ink40, marginLeft: 3 }}>{k.u}</span>
            </div>
            <Sparkline values={k.t} accent={k.s === 'high' ? accent : C.ink40}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function Sparkline({ values, accent }) {
  const W = 100, H = 26;
  const min = Math.min(...values), max = Math.max(...values);
  const range = max - min || 1;
  const d = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = H - ((v - min) / range) * H;
    return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
  }).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 6 }}>
      <path d={d} fill="none" stroke={accent} strokeWidth="1.5"/>
    </svg>
  );
}

function PlanCard({ a, accent }) {
  return (
    <div style={{ padding: 16, background: C.ink, color: C.paper, border: `1px solid ${C.ink}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.5)' }}>AI-DRAFTED CARE PLAN</div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent }}>PROVIDER REVIEW · PENDING</div>
      </div>
      <div style={{ marginTop: 12, fontFamily: "'Geist', sans-serif", fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>
        12-week oral semaglutide · titration plan
      </div>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[
          ['WK 1-4', '3 mg / day'],
          ['WK 5-8', '7 mg / day'],
          ['WK 9-12', '14 mg / day'],
          ['WK 13+', 'Reassess'],
        ].map(([k, v]) => (
          <div key={k} style={{ border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 12px' }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, marginTop: 3 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, fontFamily: "'Geist', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
        Expected A1c reduction: <b style={{ color: accent }}>−0.8 to −1.1</b>.
        Expected weight loss: <b style={{ color: accent }}>6-9%</b> of body weight.
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
        <button style={{ padding: '8px 14px', border: 'none', background: accent, color: C.dark, fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Send to physician →</button>
        <button style={{ padding: '8px 14px', border: `1px solid rgba(255,255,255,0.2)`, background: 'transparent', color: C.paper, fontFamily: "'Geist', sans-serif", fontSize: 13, cursor: 'pointer' }}>Edit plan</button>
      </div>
    </div>
  );
}

function TypingDots({ accent }) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{ width: 28, height: 28, borderRadius: 999, background: C.tealMist, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${C.teal}40` }}>
        <I.Sparkle width="14" height="14" style={{ color: C.tealDeep }}/>
      </div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '10px 0' }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 6, height: 6, borderRadius: 999, background: C.ink40,
            animation: `blink 1.3s ${i * 0.18}s infinite`,
          }}/>
        ))}
      </div>
    </div>
  );
}

function ChatInput({ value, onChange, onSend, accent, wide }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <div style={{ padding: '16px 40px 22px', background: `linear-gradient(180deg, transparent, ${C.paper} 40%)` }}>
      <div style={{ maxWidth: wide ? 820 : 680, margin: '0 auto' }}>
        <form onSubmit={(e) => { e.preventDefault(); onSend(); }}
          style={{
            background: C.paper, border: `1px solid ${focus ? accent : C.ink20}`,
            borderRadius: 18, padding: 10,
            boxShadow: focus ? `0 0 0 4px ${accent}22, 0 12px 28px -18px rgba(11,16,16,0.2)` : '0 12px 28px -18px rgba(11,16,16,0.2)',
            transition: 'all 0.18s',
          }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 6px' }}>
            <I.Sparkle width="16" height="16" style={{ color: accent }}/>
            <input value={value} onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
              placeholder="Ask Clyne AI anything…"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontFamily: "'Geist', sans-serif", fontSize: 16, color: C.ink, letterSpacing: '-0.01em',
              }}/>
            <button type="button" style={iconSquare}><I.Paperclip width="14" height="14"/></button>
            <button type="button" style={iconSquare}><I.Mic width="14" height="14"/></button>
            <button type="submit" disabled={!value} style={{
              width: 34, height: 34, borderRadius: 999, border: 'none',
              background: value ? C.ink : C.ink20, color: C.paper,
              cursor: value ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><I.ArrowUp width="16" height="16"/></button>
          </div>
        </form>
        <div style={{ marginTop: 10, textAlign: 'center', fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', color: C.ink40 }}>
          CLYNE AI PROVIDES GENERAL HEALTH INFO, NOT MEDICAL ADVICE · ENCRYPTED · HIPAA
        </div>
      </div>
    </div>
  );
}

const iconSquare = {
  width: 30, height: 30, borderRadius: 10, border: 'none', background: 'transparent', color: C.ink60,
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
};

// --- Preview Pane ---
function PreviewPane({ url, accent, onClose }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: C.bone, minWidth: 0 }}>
      <div style={{
        height: 44, borderBottom: `1px solid ${C.ink08}`, background: C.paper,
        display: 'flex', alignItems: 'center', padding: '0 14px', gap: 12,
      }}>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: C.ink60, flex: 1 }}>
          clynehealth.com<span style={{ color: C.ink }}>{url}</span>
        </span>
        <button style={ghostBtn}><I.External width="12" height="12"/> Open</button>
        <button onClick={onClose} style={iconSquare}><I.Close width="14" height="14"/></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <PreviewRouter url={url} accent={accent}/>
      </div>
    </div>
  );
}

function PreviewRouter({ url, accent }) {
  if (url.startsWith('/products/foundayo')) return <FoundayoPreview accent={accent}/>;
  if (url.startsWith('/glp-1')) return <GLP1Preview accent={accent}/>;
  if (url.startsWith('/dashboard/labs')) return <LabsPreview accent={accent}/>;
  if (url.startsWith('/intake')) return <IntakePreview accent={accent}/>;
  return <div style={{ padding: 40 }}>Loading {url}…</div>;
}

function FoundayoPreview({ accent }) {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <PH label="foundayo 7 mg" ratio="3/4"/>
        <div>
          <P tone="teal"><I.Shield width="12" height="12"/>FDA-approved</P>
          <h1 style={{ fontFamily: "'Geist', sans-serif", fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, margin: '14px 0 0' }}>
            Foundayo™
          </h1>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: C.ink60, marginTop: 8 }}>Oral semaglutide · Once-daily pill</div>
          <div style={{ marginTop: 22, paddingTop: 16, borderTop: `1px solid ${C.ink08}` }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>FROM</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 36, fontWeight: 500, letterSpacing: '-0.02em' }}>$149<span style={{ fontSize: 14, color: C.ink60, marginLeft: 4 }}>/ month</span></div>
          </div>
          <button style={{ marginTop: 18, width: '100%', padding: '14px', background: C.ink, color: C.paper, border: 'none', fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>Start free visit</button>
        </div>
      </div>
      <HairlineDivBlock/>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>TRIAL RESULTS · PIONEER 4</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 12 }}>
        {[
          ['15.1%', 'avg. weight loss at wk 68'],
          ['−1.2', 'HbA1c reduction'],
          ['92%', 'patients hit target dose'],
        ].map(([v, l]) => (
          <div key={l} style={{ border: `1px solid ${C.ink08}`, padding: 14 }}>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>{v}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.ink60, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HairlineDivBlock() { return <div style={{ height: 1, background: C.ink08, margin: '32px 0' }}/>; }

function GLP1Preview({ accent }) {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontFamily: "'Geist', sans-serif", fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', margin: 0, lineHeight: 1 }}>
        GLP-1, made accessible.
      </h1>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 17, color: C.ink60, marginTop: 14, lineHeight: 1.5 }}>
        Pills, injectables, and compounded options — all reviewed by a physician.
      </p>
      <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
        {[
          { n: 'Foundayo™', p: 'from $149/mo', t: 'ORAL · FDA' },
          { n: 'Wegovy Pill', p: 'from $199/mo', t: 'ORAL · FDA' },
          { n: 'Compounded semaglutide', p: 'from $89/mo', t: 'INJECTABLE' },
        ].map(x => (
          <div key={x.n} style={{ display: 'flex', gap: 14, padding: 12, border: `1px solid ${C.ink08}` }}>
            <PH label="med" ratio="1/1" style={{ width: 64, height: 64 }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>{x.t}</div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em', color: C.ink, marginTop: 2 }}>{x.n}</div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: C.ink60, marginTop: 2 }}>{x.p}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LabsPreview({ accent }) {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <M>LABS · MAYA S. · MRN 88421</M>
      <h1 style={{ fontFamily: "'Geist', sans-serif", fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', margin: '8px 0 0' }}>Hemoglobin A1c</h1>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[['Q1 25', '5.8'], ['Q2 25', '5.9'], ['Q3 25', '6.1'], ['Q4 25', '6.3', true]].map(([q, v, hi]) => (
          <div key={q} style={{ border: `1px solid ${hi ? accent : C.ink08}`, padding: 12, background: hi ? `${accent}10` : C.paper }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>{q}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: hi ? accent : C.ink, marginTop: 4 }}>{v}<span style={{ fontSize: 12, color: C.ink60, marginLeft: 2 }}>%</span></div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, padding: 16, background: C.bone, border: `1px solid ${C.ink08}` }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>AI INTERPRETATION</div>
        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: C.ink, marginTop: 8, lineHeight: 1.55 }}>
          A1c has climbed from 5.8 to 6.3 over 12 months — still prediabetic, but trending toward the
          type-2 threshold. With your GLP-1 plan starting next week, a retest at week 10 is recommended.
        </div>
      </div>
    </div>
  );
}

function IntakePreview({ accent }) {
  return (
    <div style={{ padding: 32, maxWidth: 560, margin: '0 auto' }}>
      <M>INTAKE · WEIGHT LOSS · STEP 4 OF 14</M>
      <h1 style={{ fontFamily: "'Geist', sans-serif", fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', margin: '8px 0 20px', lineHeight: 1.15 }}>
        What's your current weight?
      </h1>
      <div style={{ padding: 18, border: `1px solid ${C.ink20}`, display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <input defaultValue="188" style={{ border: 'none', outline: 'none', background: 'transparent', fontFamily: "'Geist', sans-serif", fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink, width: 120 }}/>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: C.ink60 }}>LBS</span>
      </div>
      <button style={{ marginTop: 20, width: '100%', padding: '14px', border: 'none', background: C.ink, color: C.paper, fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>Continue →</button>
    </div>
  );
}

// -------- REPLY GENERATOR --------
function replyFor(text) {
  const t = text.toLowerCase();
  if (t.includes('glp') || t.includes('weight') || t.includes('lose') || t.includes('qualify') || t.includes('bmi')) {
    return {
      role: 'ai',
      text: "Based on what you've shared, oral GLP-1 is a strong fit. Foundayo™ — FDA-approved oral semaglutide — matches injectable efficacy for your range, and you can take it as a daily pill. Here's the short answer, plus a draft care plan I can send to your physician.",
      citations: ['FDA 2023', 'PIONEER 4 trial', 'ADA 2024'],
      actions: [
        { type: 'calc', label: 'BMI eligibility' },
        { type: 'product', tag: 'ORAL GLP-1 · FDA-APPROVED', name: 'Foundayo™ 7 mg', desc: 'Once-daily pill · ships free', price: '$149/mo', url: '/products/foundayo' },
        { type: 'plan', label: 'Care plan' },
      ],
      follow: ['Pill vs injection', 'See trial data', 'What\'s covered by insurance?'],
      preview: '/products/foundayo',
    };
  }
  if (t.includes('a1c') || t.includes('lab') || t.includes('lipid') || t.includes('cholesterol')) {
    return {
      role: 'ai',
      text: "I've pulled your last four quarters. Your A1c is 6.3% — prediabetic range, trending up about 0.1 per quarter. LDL is also slightly high. Opening your lab dashboard beside this chat.",
      citations: ['LabCorp results', 'ADA HbA1c guide'],
      actions: [
        { type: 'labs', label: 'Lab panel' },
        { type: 'nav', label: 'Open full dashboard', url: '/dashboard/labs' },
      ],
      follow: ['What does 6.3 mean?', 'How do I lower LDL?', 'Schedule a retest'],
      preview: '/dashboard/labs',
    };
  }
  if (t.includes('hair')) {
    return {
      role: 'ai',
      text: "For androgenetic hair loss, the evidence-based first-line is topical minoxidil + oral finasteride (men) or topical minoxidil + spironolactone (women). I can route you to the hair intake — it's about 4 minutes and branches based on your answers.",
      actions: [
        { type: 'nav', label: 'Hair restoration intake (v2)', url: '/intake/hair-new' },
      ],
      follow: ['Minoxidil vs fin', 'Side effects?', 'Do oral pills work faster?'],
      preview: '/intake/hair-new',
    };
  }
  if (t.includes('compare') || t.includes('vs') || t.includes('lilly') || t.includes('hims') || t.includes('ro')) {
    return {
      role: 'ai',
      text: "Honest take: for oral GLP-1 pills, Clyne is the only platform offering a full titration plan reviewed by a physician within 2 hours. LillyDirect only carries branded Zepbound/Mounjaro injectables. Ro is injection-first. Hims added GLP-1 in 2024 but routes all oral prescriptions through partner pharmacies without an AI concierge.",
      actions: [
        { type: 'nav', label: 'See full comparison', url: '/glp-1' },
      ],
      follow: ['Pricing side-by-side', 'Switch from Ro', 'Why Clyne is different'],
      preview: '/glp-1',
    };
  }
  if (t.includes('side') || t.includes('effect') || t.includes('nausea')) {
    return {
      role: 'ai',
      text: "Most common GLP-1 side effects are GI: nausea (44%), diarrhea (30%), constipation (24%). They peak in the first 2 weeks of each new dose and usually resolve. Slower titration and smaller meals reduce them significantly. If nausea persists past week 3, we pause escalation and reassess.",
      citations: ['PIONEER 4', 'STEP 1 trial'],
      follow: ['What if I feel really sick?', 'Can I take it with food?', 'Long-term risks?'],
    };
  }
  if (t.includes('cost') || t.includes('price') || t.includes('insurance')) {
    return {
      role: 'ai',
      text: "Clyne pricing is flat and subscription-based — no membership fee. Weight loss starts at $149/mo, hair at $22/mo, sexual wellness at $12/mo. FSA/HSA accepted. Most insurance doesn't cover compounded GLP-1, but we'll still bill Part D for brand Wegovy/Zepbound if you're eligible.",
      follow: ['Will insurance cover me?', 'Cheapest option?', 'Cancel anytime?'],
    };
  }
  return {
    role: 'ai',
    text: "Got it. Let me ask a couple follow-ups so I route you right: are you mostly focused on weight, hair, energy, sleep, or something else?",
    follow: ['Weight loss', 'Hair', 'Energy & longevity', 'Sexual wellness'],
  };
}

// keyframes
if (!document.getElementById('chat-kf')) {
  const s = document.createElement('style');
  s.id = 'chat-kf';
  s.textContent = `
    @keyframes blink { 0%, 60%, 100% { opacity: 0.3 } 30% { opacity: 1 } }
    @keyframes fadeSlide { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }
  `;
  document.head.appendChild(s);
}

Object.assign(window, { ChatPage });
