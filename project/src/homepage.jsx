// Homepage — AI-first concierge landing for Clyne
// Depends on design-system.jsx (window globals)

const { CLYNE: C, ClyneWordmark: CW, Ic: I, PlaceholderImage: PH, Pill: P, MonoLabel: M } = window;

// ========================= TOP BAR =========================
function TopBar({ onNav, route, darkMode }) {
  const dk = darkMode;
  const ink = dk ? C.darkInk : C.ink;
  const line = dk ? C.darkLine : C.ink08;
  const bg = dk ? 'rgba(10,14,14,0.72)' : 'rgba(255,255,255,0.75)';

  const links = [
    { id: 'treatments', label: 'Treatments' },
    { id: 'platform', label: 'Platform' },
    { id: 'science', label: 'Science' },
    { id: 'pricing', label: 'Pricing' },
  ];

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      backdropFilter: 'blur(18px) saturate(140%)',
      WebkitBackdropFilter: 'blur(18px) saturate(140%)',
      background: bg,
      borderBottom: `1px solid ${line}`,
    }}>
      {/* announcement strip */}
      <div style={{
        background: dk ? '#0F1515' : C.ink,
        color: dk ? C.darkInk : C.paper,
        padding: '8px 28px',
        fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
      }}>
        <I.Dot width="6" height="6" style={{ color: C.teal }}/>
        <span>New · Oral GLP-1 pills now prescribed by Clyne AI — from $149/mo</span>
        <span style={{ opacity: 0.45 }}>→</span>
        <span style={{ textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' }} onClick={() => onNav('glp1')}>Learn more</span>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 28px', maxWidth: 1400, margin: '0 auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <div onClick={() => onNav('home')} style={{ cursor: 'pointer' }}>
            <CW color={dk ? C.darkInk : C.ink} height={22}/>
          </div>
          <nav style={{ display: 'flex', gap: 4 }}>
            {links.map(l => (
              <button key={l.id} onClick={() => onNav(l.id)} style={{
                padding: '7px 14px', borderRadius: 999, border: 'none',
                background: 'transparent', color: dk ? C.darkInk : C.ink80,
                fontFamily: "'Geist', sans-serif", fontSize: 14, letterSpacing: '-0.01em', cursor: 'pointer',
              }}>{l.label}</button>
            ))}
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={() => onNav('chat')} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', borderRadius: 999,
            background: dk ? 'rgba(47,164,160,0.14)' : C.tealMist,
            border: `1px solid ${C.teal}40`,
            color: C.tealDeep,
            fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500,
            cursor: 'pointer',
          }}>
            <I.Sparkle width="14" height="14"/>
            Ask Clyne AI
          </button>
          <IconBtn dark={dk}><I.Search width="17" height="17"/></IconBtn>
          <IconBtn dark={dk}><I.Cart width="17" height="17"/></IconBtn>
          <button onClick={() => onNav('dashboard')} style={{
            padding: '8px 14px', borderRadius: 999, border: `1px solid ${dk ? C.darkInk : C.ink}`,
            background: dk ? C.darkInk : C.ink, color: dk ? C.dark : C.paper,
            fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500,
            cursor: 'pointer', letterSpacing: '-0.01em',
          }}>
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}

function IconBtn({ children, dark, ...rest }) {
  return (
    <button {...rest} style={{
      width: 34, height: 34, borderRadius: 999,
      border: `1px solid ${dark ? C.darkLine2 : C.ink08}`,
      background: 'transparent', color: dark ? C.darkInk : C.ink,
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    }}>{children}</button>
  );
}

// ========================= HERO =========================
function Hero({ onNav, accent, hero }) {
  // Two hero variants: "search" (AI-first), "split" (chat demo embedded)
  if (hero === 'split') return <HeroSplit onNav={onNav} accent={accent}/>;
  return <HeroSearch onNav={onNav} accent={accent}/>;
}

// Placeholder rotation
const PROMPTS = [
  'What GLP-1 is right for me?',
  'Pill vs injection — what\'s better?',
  'Explain my lab results in plain English',
  'I\'m losing my hair. What works?',
  'How does Clyne compare to LillyDirect?',
  'Is oral semaglutide safe with my meds?',
];

function HeroSearch({ onNav, accent }) {
  const [ph, setPh] = React.useState(0);
  const [q, setQ] = React.useState('');
  const [focus, setFocus] = React.useState(false);
  React.useEffect(() => {
    if (focus) return;
    const t = setInterval(() => setPh(p => (p + 1) % PROMPTS.length), 2800);
    return () => clearInterval(t);
  }, [focus]);

  return (
    <section style={{ padding: '72px 28px 48px', position: 'relative', overflow: 'hidden' }}>
      {/* ambient gradient */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 900px 500px at 50% -10%, ${accent}22, transparent 60%)`,
      }}/>
      <div style={{ maxWidth: 1120, margin: '0 auto', position: 'relative' }}>
        {/* eyebrow */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <P tone="line" style={{ background: C.paper }}>
            <I.Sparkle width="12" height="12" style={{ color: accent }}/>
            <span>Clyne AI · Clinician-reviewed</span>
          </P>
        </div>

        <h1 style={{
          fontFamily: "'Geist', sans-serif",
          fontWeight: 500, letterSpacing: '-0.04em',
          fontSize: 'clamp(56px, 7.2vw, 104px)', lineHeight: 0.95,
          color: C.ink, textAlign: 'center', margin: 0,
          textWrap: 'balance',
        }}>
          A smarter way to<br/>
          <span style={{ fontStyle: 'italic', fontWeight: 400, color: accent }}>get better.</span>
        </h1>

        <p style={{
          fontFamily: "'Geist', sans-serif", fontSize: 19, lineHeight: 1.45,
          color: C.ink60, textAlign: 'center', maxWidth: 620, margin: '24px auto 0',
          textWrap: 'pretty',
        }}>
          Describe what you want to solve. Clyne AI pairs you with the right treatment,
          routes you to a real physician, and ships it from a licensed pharmacy.
        </p>

        {/* Search */}
        <form onSubmit={(e) => { e.preventDefault(); if (q) onNav('chat', q); }}
          style={{ marginTop: 44, maxWidth: 760, marginInline: 'auto' }}>
          <div style={{
            background: C.paper, border: `1px solid ${focus ? accent : C.ink20}`,
            boxShadow: focus ? `0 0 0 4px ${accent}22, 0 20px 40px -24px rgba(11,16,16,0.12)` : '0 20px 40px -24px rgba(11,16,16,0.12)',
            transition: 'all 0.18s ease',
            borderRadius: 20, padding: 14, display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 10px' }}>
              <I.Sparkle width="18" height="18" style={{ color: accent }}/>
              <div style={{ flex: 1, position: 'relative' }}>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
                  placeholder=" "
                  style={{
                    width: '100%', border: 'none', outline: 'none', background: 'transparent',
                    fontFamily: "'Geist', sans-serif", fontSize: 18, color: C.ink,
                    letterSpacing: '-0.01em',
                  }}/>
                {!q && (
                  <div style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                    <RotatingPlaceholder text={PROMPTS[ph]}/>
                  </div>
                )}
              </div>
              <button type="button" style={{
                width: 34, height: 34, border: `1px solid ${C.ink08}`, background: 'transparent',
                borderRadius: 999, cursor: 'pointer', color: C.ink60,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><I.Mic width="16" height="16"/></button>
              <button type="submit" style={{
                width: 40, height: 40, border: 'none', background: C.ink,
                borderRadius: 999, cursor: 'pointer', color: C.paper,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><I.ArrowUp width="18" height="18"/></button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px', borderTop: `1px solid ${C.ink04}`, paddingTop: 12 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['Weight loss', 'GLP-1 pills', 'Hair', 'Sexual wellness', 'Longevity'].map(c => (
                  <button key={c} type="button" onClick={() => onNav('chat', c)} style={{
                    padding: '5px 11px', borderRadius: 999, border: `1px solid ${C.ink08}`,
                    background: C.bone, color: C.ink80, fontFamily: "'Geist', sans-serif", fontSize: 12,
                    cursor: 'pointer',
                  }}>{c}</button>
                ))}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink40, letterSpacing: '0.08em' }}>
                ⏎ TO ASK
              </div>
            </div>
          </div>
        </form>

        {/* Trust marquee */}
        <div style={{
          marginTop: 56, display: 'flex', justifyContent: 'center',
          gap: 28, flexWrap: 'wrap', color: C.ink40,
        }}>
          {['HIPAA COMPLIANT', 'SAME-DAY RX', '24/7 PROVIDERS', 'FSA & HSA', 'FREE SHIPPING', 'US-LICENSED PHARMACY'].map((t, i) => (
            <React.Fragment key={t}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em' }}>{t}</span>
              {i < 5 && <span style={{ opacity: 0.5 }}>·</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

function RotatingPlaceholder({ text }) {
  return (
    <div key={text} style={{
      fontFamily: "'Geist', sans-serif", fontSize: 18, color: C.ink40,
      letterSpacing: '-0.01em', animation: 'fadeSlide 0.35s ease',
    }}>{text}</div>
  );
}

// ========================= HERO — SPLIT VARIANT =========================
function HeroSplit({ onNav, accent }) {
  return (
    <section style={{ padding: '56px 28px', position: 'relative' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 44, alignItems: 'center' }}>
        <div>
          <P tone="line"><I.Sparkle width="12" height="12" style={{ color: accent }}/>Clyne AI · Concierge</P>
          <h1 style={{
            marginTop: 20,
            fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.04em',
            fontSize: 'clamp(48px, 5.5vw, 84px)', lineHeight: 0.96, color: C.ink,
          }}>
            Your AI care team.<br/>
            <span style={{ fontStyle: 'italic', color: accent }}>Always on.</span>
          </h1>
          <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 19, lineHeight: 1.5, color: C.ink60, marginTop: 18, maxWidth: 480 }}>
            Ask anything. Clyne AI diagnoses, routes you to a licensed doctor,
            and manages your treatment end-to-end.
          </p>
          <div style={{ marginTop: 28, display: 'flex', gap: 10 }}>
            <button onClick={() => onNav('chat')} style={btnPrimary}>
              Start a conversation <I.ArrowRight width="15" height="15"/>
            </button>
            <button onClick={() => onNav('dashboard')} style={btnGhost}>See a sample visit</button>
          </div>
        </div>
        <MiniChatDemo accent={accent}/>
      </div>
    </section>
  );
}

const btnPrimary = {
  display: 'inline-flex', alignItems: 'center', gap: 10,
  padding: '14px 22px', borderRadius: 999, border: 'none',
  background: C.ink, color: C.paper,
  fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em',
  cursor: 'pointer',
};
const btnGhost = {
  display: 'inline-flex', alignItems: 'center', gap: 10,
  padding: '14px 22px', borderRadius: 999, border: `1px solid ${C.ink20}`,
  background: 'transparent', color: C.ink,
  fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em',
  cursor: 'pointer',
};

function MiniChatDemo({ accent }) {
  return (
    <div style={{
      background: C.paper, border: `1px solid ${C.ink08}`, borderRadius: 20,
      boxShadow: '0 40px 80px -40px rgba(11,16,16,0.25)', overflow: 'hidden',
    }}>
      <div style={{ padding: '10px 14px', borderBottom: `1px solid ${C.ink08}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <I.Sparkle width="12" height="12" style={{ color: accent }}/>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.1em', color: C.ink60 }}>CLYNE AI · LIVE</span>
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <ChatBubble role="user" accent={accent}>I'd like to lose 30 lbs. What's my best option?</ChatBubble>
        <ChatBubble role="ai" accent={accent}>
          Based on your BMI and goals, oral semaglutide is a good fit —
          it's taken daily as a pill and matches injectable efficacy for your range.
        </ChatBubble>
        <ChatBubble role="ai" accent={accent} card>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <PH label="RX shot" ratio="1/1" style={{ width: 64, height: 64 }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 500, color: C.ink }}>Foundayo™ · Oral semaglutide</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: C.ink60, marginTop: 2 }}>FDA-APPROVED · 7MG / DAY · $149/MO</div>
            </div>
            <button style={{ padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink20}`, background: C.paper, fontFamily: "'Geist', sans-serif", fontSize: 12, cursor: 'pointer' }}>Preview →</button>
          </div>
        </ChatBubble>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
          {['See trial data', 'Side effects?', 'Cheaper options'].map(s => (
            <button key={s} style={{
              padding: '6px 10px', borderRadius: 999, border: `1px solid ${C.ink08}`,
              background: C.bone, fontFamily: "'Geist', sans-serif", fontSize: 12, color: C.ink80, cursor: 'pointer',
            }}>{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ role, children, accent, card }) {
  const mine = role === 'user';
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start' }}>
      <div style={{
        maxWidth: '85%',
        background: mine ? accent : (card ? C.paper : C.bone),
        border: mine ? 'none' : (card ? `1px solid ${C.ink08}` : 'none'),
        color: mine ? C.paper : C.ink,
        padding: card ? 12 : '10px 14px',
        borderRadius: 16,
        fontFamily: "'Geist', sans-serif", fontSize: 14.5, lineHeight: 1.45,
      }}>
        {children}
      </div>
    </div>
  );
}

// ========================= PRESS STRIP =========================
function PressStrip() {
  const outlets = ['TechCrunch', 'The Verge', 'Bloomberg', 'STAT News', 'WIRED', 'Fast Company'];
  return (
    <section style={{ padding: '24px 28px 40px', borderTop: `1px solid ${C.ink08}` }}>
      <div style={{
        maxWidth: 1120, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
      }}>
        <M style={{ color: C.ink40 }}>As featured in</M>
        {outlets.map(o => (
          <span key={o} style={{
            fontFamily: "'Geist', serif", fontSize: 18, color: C.ink40, letterSpacing: '-0.02em',
            fontStyle: o === 'The Verge' ? 'italic' : 'normal', fontWeight: 500,
          }}>{o}</span>
        ))}
      </div>
    </section>
  );
}

// ========================= TREATMENTS BENTO =========================
function Treatments({ onNav, accent }) {
  const items = [
    { id: 'wl', title: 'Weight loss', sub: 'GLP-1 pills & injectables', from: '$149/mo', tag: 'MOST POPULAR', size: 'lg' },
    { id: 'hair', title: 'Hair', sub: 'Regrow in 90 days', from: '$22/mo' },
    { id: 'sex', title: 'Sexual wellness', sub: 'ED, libido, climax', from: '$12/mo' },
    { id: 'long', title: 'Longevity', sub: 'NAD+, peptides, metabolic', from: '$89/mo' },
    { id: 'sleep', title: 'Sleep & mood', sub: 'Soon', from: 'Waitlist', soon: true },
  ];
  return (
    <section style={{ padding: '80px 28px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHead
          eyebrow="01 — Treatments"
          title="Five categories. One care team."
          sub="Every Clyne treatment is prescribed by a US-licensed physician and dispensed by our partner pharmacies."
        />
        <div style={{
          marginTop: 48,
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridAutoRows: 220,
          gap: 12,
        }}>
          {items.map((it, i) => {
            const span = it.size === 'lg' ? 'span 3' : (i === 1 ? 'span 3' : 'span 2');
            const rowSpan = it.size === 'lg' ? 'span 2' : 'span 1';
            return (
              <TreatmentCard key={it.id} item={it} accent={accent} onNav={onNav}
                style={{ gridColumn: span, gridRow: rowSpan }}/>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TreatmentCard({ item, accent, style, onNav }) {
  const lg = item.size === 'lg';
  const nav = onNav || (() => {});
  return (
    <div onClick={() => !item.soon && nav(item.id)} style={{
      position: 'relative', overflow: 'hidden',
      background: lg ? C.ink : C.bone,
      color: lg ? C.paper : C.ink,
      border: `1px solid ${lg ? 'rgba(255,255,255,0.08)' : C.ink08}`,
      padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      cursor: 'pointer',
      transition: 'transform 0.15s, box-shadow 0.15s',
      ...style,
    }}>
      {item.tag && (
        <div style={{ position: 'absolute', top: 16, right: 16 }}>
          <P tone={lg ? 'dark' : 'teal'}>{item.tag}</P>
        </div>
      )}
      <div>
        <M style={{ color: lg ? 'rgba(255,255,255,0.5)' : C.ink40 }}>{item.from}</M>
      </div>
      {lg && (
        <div style={{
          position: 'absolute', right: -30, top: 20, bottom: 20, width: '45%',
          background: `repeating-linear-gradient(135deg, rgba(47,164,160,0.15) 0 12px, rgba(255,255,255,0.04) 12px 13px)`,
          border: `1px solid rgba(255,255,255,0.06)`,
        }}/>
      )}
      <div style={{ position: 'relative' }}>
        <h3 style={{
          margin: 0,
          fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.03em',
          fontSize: lg ? 48 : 32, lineHeight: 1,
        }}>{item.title}</h3>
        <div style={{
          marginTop: 6,
          fontFamily: "'Geist', sans-serif", fontSize: lg ? 17 : 14,
          color: lg ? 'rgba(255,255,255,0.65)' : C.ink60,
        }}>{item.sub}</div>
        <div style={{
          marginTop: lg ? 18 : 12,
          display: 'inline-flex', alignItems: 'center', gap: 8,
          color: lg ? C.paper : C.ink,
        }}>
          <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500 }}>
            {item.soon ? 'Join waitlist' : 'Start now'}
          </span>
          <I.Arrow width="14" height="14"/>
        </div>
      </div>
    </div>
  );
}

// ========================= AI CONCIERGE FEATURE =========================
function AIFeature({ onNav, accent }) {
  return (
    <section style={{
      background: C.dark, color: C.darkInk,
      padding: '96px 28px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 1000px 500px at 15% 30%, ${accent}30, transparent 60%), radial-gradient(ellipse 800px 400px at 90% 80%, ${accent}15, transparent 50%)`,
      }}/>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'center' }}>
          <div>
            <P tone="dark"><I.Sparkle width="12" height="12" style={{ color: accent }}/>Clyne AI</P>
            <h2 style={{
              fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.04em',
              fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1, margin: '22px 0 0',
              textWrap: 'balance',
            }}>
              Care that <span style={{ fontStyle: 'italic', color: accent }}>thinks</span><br/>
              before you ask.
            </h2>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 19, lineHeight: 1.5, color: C.darkInk60, marginTop: 20, maxWidth: 460 }}>
              Clyne AI reads your labs, symptoms, and medication history.
              It spots problems early, drafts the provider message for you,
              and previews the next page so you never have to open a new tab.
            </p>
            <div style={{ marginTop: 32, display: 'grid', gap: 14 }}>
              {[
                { k: 'SYMPTOM RADAR', v: 'Charts severity across 8 dimensions, week over week.' },
                { k: 'DOSE COACH', v: 'Flags escalation timing and interaction risk.' },
                { k: 'LAB TRANSLATOR', v: 'Explains HbA1c, CMP, and lipid panels in plain English.' },
                { k: 'AGENTIC ACTIONS', v: 'Books visits, refills Rx, and updates care plans on your behalf.' },
              ].map(f => (
                <div key={f.k} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 16, paddingBottom: 14, borderBottom: `1px solid ${C.darkLine}` }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: accent }}>{f.k}</span>
                  <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: C.darkInk, lineHeight: 1.45 }}>{f.v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <button onClick={() => onNav('chat')} style={{
                padding: '14px 22px', borderRadius: 999, border: `1px solid ${accent}`,
                background: accent, color: C.dark,
                fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 10,
              }}>
                Try Clyne AI <I.ArrowRight width="15" height="15"/>
              </button>
            </div>
          </div>

          <AIFeatureVisual accent={accent}/>
        </div>
      </div>
    </section>
  );
}

function AIFeatureVisual({ accent }) {
  return (
    <div style={{
      position: 'relative',
      background: C.darkPanel, border: `1px solid ${C.darkLine}`,
      borderRadius: 20, padding: 18, overflow: 'hidden',
      boxShadow: `0 60px 120px -30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)`,
    }}>
      {/* header dots */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
          <span key={c} style={{ width: 10, height: 10, borderRadius: 999, background: c, opacity: 0.6 }}/>
        ))}
        <span style={{ flex: 1 }}/>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.darkInk40, letterSpacing: '0.1em' }}>clynehealth.com / chat</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, height: 520 }}>
        {/* chat side */}
        <div style={{ background: C.dark, border: `1px solid ${C.darkLine}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.darkInk40, letterSpacing: '0.14em' }}>THREAD · TODAY 2:14 PM</div>
          <DarkBubble role="user">My A1c came back at 6.3. Should I be worried?</DarkBubble>
          <DarkBubble role="ai" accent={accent}>
            6.3 is in the prediabetic range but below the 6.5 diabetes threshold. Looking at your
            last four labs, you're trending up about 0.1 per quarter.
          </DarkBubble>
          <DarkBubble role="ai" accent={accent}>
            Given your weight-loss plan starts next week, I'd expect A1c to drop within 60 days.
            I'll open your dose calendar so we can schedule a retest.
          </DarkBubble>
          <div style={{
            marginTop: 'auto', border: `1px solid ${C.darkLine2}`,
            padding: 10, display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <I.Sparkle width="14" height="14" style={{ color: accent }}/>
            <span style={{ flex: 1, fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.darkInk60 }}>Ask Clyne AI…</span>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.darkInk40 }}>⌘K</span>
          </div>
        </div>
        {/* preview side */}
        <div style={{ background: C.paper, border: `1px solid ${C.darkLine}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '8px 12px', borderBottom: `1px solid ${C.ink08}`, fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink60, letterSpacing: '0.1em' }}>
            LAB PREVIEW → /dashboard/labs
          </div>
          <div style={{ padding: 18, flex: 1, color: C.ink }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink60, letterSpacing: '0.14em' }}>HEMOGLOBIN A1C</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', color: C.ink, marginTop: 6 }}>
              6.3<span style={{ fontSize: 18, color: C.ink40, marginLeft: 4 }}>%</span>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.ink60, marginTop: 4 }}>Prediabetic range · last 4 quarters</div>
            <TrendChart accent={accent}/>
            <div style={{ marginTop: 18, padding: 12, background: C.bone, border: `1px solid ${C.ink08}` }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: C.ink60, letterSpacing: '0.14em' }}>AI NOTE</div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.ink, lineHeight: 1.5, marginTop: 6 }}>
                Projected A1c at week 12 of treatment: <b style={{ color: accent }}>5.7%</b> (normal).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DarkBubble({ role, children, accent }) {
  const mine = role === 'user';
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start' }}>
      <div style={{
        maxWidth: '90%',
        background: mine ? accent : 'rgba(255,255,255,0.04)',
        border: mine ? 'none' : `1px solid ${C.darkLine}`,
        color: mine ? C.dark : C.darkInk,
        padding: '8px 12px', borderRadius: 12,
        fontFamily: "'Geist', sans-serif", fontSize: 13, lineHeight: 1.45,
      }}>{children}</div>
    </div>
  );
}

function TrendChart({ accent }) {
  // small line sparkline
  const points = [5.8, 5.9, 6.0, 6.1, 6.2, 6.3];
  const max = 6.5, min = 5.5;
  const W = 360, H = 120, P = 10;
  const xs = points.map((_, i) => P + (i * (W - 2 * P) / (points.length - 1)));
  const ys = points.map(v => P + (1 - (v - min) / (max - min)) * (H - 2 * P));
  const d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x} ${ys[i]}`).join(' ');
  const fill = `${d} L${xs[xs.length - 1]} ${H - P} L${xs[0]} ${H - P} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 18 }}>
      <path d={fill} fill={`${accent}20`}/>
      <path d={d} fill="none" stroke={accent} strokeWidth="1.8"/>
      {xs.map((x, i) => (
        <circle key={i} cx={x} cy={ys[i]} r={i === xs.length - 1 ? 4 : 2.5} fill={i === xs.length - 1 ? accent : C.paper} stroke={accent} strokeWidth="1.5"/>
      ))}
      {/* threshold line */}
      <line x1={P} x2={W - P} y1={P + (1 - (6.5 - min) / (max - min)) * (H - 2 * P)} y2={P + (1 - (6.5 - min) / (max - min)) * (H - 2 * P)} stroke={C.ink20} strokeDasharray="3 4"/>
    </svg>
  );
}

// ========================= HOW IT WORKS =========================
// Redesigned (v2): airport-arrivals / split-flap board metaphor.
// Full-bleed DEPARTURES board at top with a live countdown; each of the
// four steps is a "flight" card with scheduled/actual times, gate number,
// status stamp, and a live artifact preview below. Leans brutalist-schedule
// rather than generic timeline — feels like the hour is being CLOCKED.
function HowItWorks({ accent }) {
  const steps = [
    {
      n: '01', code: 'CLY · 001', sched: '00:00', actual: '00:00',
      gate: 'HOME', title: 'Tell Clyne AI what you want', stamp: 'DEPARTED',
      role: 'PATIENT',
      d: 'Describe your goal in your own words. Clyne AI maps it to a treatment path — no forms, no category dropdowns.',
      artifact: <ArtifactChat accent={accent}/>,
    },
    {
      n: '02', code: 'CLY · 007', sched: '00:07', actual: '00:04',
      gate: 'INTAKE', title: 'Focused intake', stamp: 'AHEAD -3m',
      role: 'CLYNE AI',
      d: 'An adaptive questionnaire that only asks what matters for your path. 40% shorter than a standard telehealth form.',
      artifact: <ArtifactIntake accent={accent}/>,
    },
    {
      n: '03', code: 'CLY · 052', sched: '00:52', actual: '00:49',
      gate: 'ENDO · 12', title: 'A real physician reviews', stamp: 'E-SIGNED',
      role: 'US PHYSICIAN',
      d: 'A US-licensed doctor reads your intake, the AI summary, and your labs — then writes the script, edits, or asks you one thing.',
      artifact: <ArtifactPhysician accent={accent}/>,
    },
    {
      n: '04', code: 'CLY · 201', sched: 'D+2 · 09:12', actual: 'D+2 · 09:12',
      gate: 'PHARMACY', title: 'Meds ship. Coach follows up.', stamp: 'ARRIVING',
      role: 'FULFILLMENT',
      d: 'Free ship from a licensed pharmacy. Your AI concierge monitors response weekly and escalates to your provider if needed.',
      artifact: <ArtifactShip accent={accent}/>,
    },
  ];

  const Flap = ({ ch, big }) => (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: big ? '1em' : '0.72em', height: big ? '1.08em' : '1em',
      background: '#141A1A', color: C.paper,
      marginRight: 2,
      boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.08), inset 0 1px 0 rgba(0,0,0,0.5)',
      position: 'relative',
    }}>
      <span style={{ position: 'relative', zIndex: 1 }}>{ch}</span>
      <span style={{
        position: 'absolute', left: 0, right: 0, top: '50%', height: 1,
        background: 'rgba(0,0,0,0.55)', zIndex: 2,
      }}/>
    </span>
  );
  const FlapStr = ({ s, big }) => (
    <span style={{ fontFamily: "'Geist Mono', monospace", letterSpacing: 0, display: 'inline-flex', whiteSpace: 'pre' }}>
      {[...s].map((ch, i) => ch === ' '
        ? <span key={i} style={{ width: big ? '0.5em' : '0.36em' }}/>
        : <Flap key={i} ch={ch} big={big}/>
      )}
    </span>
  );

  return (
    <section style={{
      padding: '0 0 120px', background: C.dark, color: C.paper,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* ambient */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 900px 500px at 80% 12%, ${accent}18, transparent 60%), radial-gradient(ellipse 700px 500px at 5% 90%, ${accent}0c, transparent 60%)`,
      }}/>

      {/* ========== DEPARTURES BOARD ========== */}
      <div style={{
        position: 'relative',
        padding: '32px 28px 28px',
        borderBottom: `1px solid rgba(255,255,255,0.08)`,
        background: 'linear-gradient(180deg, #0F1515 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 10px', background: accent, color: C.dark,
              fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', fontWeight: 500,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: C.dark, animation: 'clynePulse 1.2s ease-out infinite' }}/>
              LIVE · DEPARTURES
            </span>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)' }}>
              CLYNE · TERMINAL A · {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase()}
            </span>
          </div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)' }}>
            4 ON SCHEDULE · 0 DELAYED · 0 CANCELLED
          </div>
        </div>

        {/* Mega countdown */}
        <div style={{ maxWidth: 1280, margin: '44px auto 24px', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 48, alignItems: 'end' }}>
          <div>
            <M style={{ color: accent }}>02 — HOW IT WORKS</M>
            <h2 style={{
              margin: '14px 0 0',
              fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.045em',
              fontSize: 'clamp(64px, 7vw, 112px)', lineHeight: 0.92,
              textWrap: 'balance',
            }}>
              From prompt<br/>to prescription<br/>in <span style={{ fontStyle: 'italic', color: accent }}>one hour.</span>
            </h2>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.45)', marginBottom: 14 }}>
              MEDIAN PATIENT · FIRST PROMPT → RX E-SIGNED
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 500 }}>
              <div style={{ fontSize: 'clamp(72px, 8vw, 128px)', lineHeight: 1, letterSpacing: '-0.02em' }}>
                <FlapStr s="00" big/>
                <span style={{ color: accent, margin: '0 6px', fontFamily: "'Geist Mono', monospace" }}>:</span>
                <FlapStr s="52" big/>
                <span style={{ color: accent, margin: '0 6px', fontFamily: "'Geist Mono', monospace" }}>:</span>
                <FlapStr s="17" big/>
              </div>
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 24, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.5)' }}>
              <span>HR</span><span style={{ marginLeft: 32 }}>MIN</span><span style={{ marginLeft: 40 }}>SEC</span>
            </div>
          </div>
        </div>

        {/* column legend */}
        <div style={{
          maxWidth: 1280, margin: '0 auto', marginTop: 36,
          display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 120px 120px 140px', gap: 16,
          padding: '12px 20px', borderTop: `1px solid ${accent}40`, borderBottom: `1px solid ${accent}40`,
          background: `linear-gradient(180deg, ${accent}10, transparent)`,
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: accent,
        }}>
          <span>FLT</span>
          <span>ROLE</span>
          <span>ROUTE</span>
          <span>SCHED.</span>
          <span>ACTUAL</span>
          <span style={{ textAlign: 'right' }}>STATUS</span>
        </div>
      </div>

      {/* ========== FLIGHT ROWS ========== */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 28px', position: 'relative' }}>
        {steps.map((s, i) => (
          <div key={s.n} style={{
            borderBottom: `1px solid rgba(255,255,255,0.08)`,
          }}>
            {/* board row */}
            <div style={{
              display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 120px 120px 140px',
              gap: 16, alignItems: 'center',
              padding: '24px 20px',
            }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, letterSpacing: '0.08em', color: accent }}>{s.n}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.55)' }}>{s.role}</div>
              <div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.1, color: C.paper }}>
                  {s.title}
                </div>
                <div style={{ marginTop: 4, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.45)' }}>
                  {s.code} · GATE {s.gate}
                </div>
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, letterSpacing: '-0.01em', color: 'rgba(255,255,255,0.55)', textDecoration: s.sched !== s.actual ? 'line-through' : 'none', textDecorationColor: 'rgba(255,255,255,0.35)' }}>
                {s.sched}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, letterSpacing: '-0.01em', color: s.sched !== s.actual ? accent : C.paper }}>
                {s.actual}
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{
                  display: 'inline-block', padding: '6px 10px',
                  background: i === steps.length - 1 ? 'transparent' : accent,
                  color: i === steps.length - 1 ? accent : C.dark,
                  border: i === steps.length - 1 ? `1px solid ${accent}` : 'none',
                  fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', fontWeight: 500,
                }}>{s.stamp}</span>
              </div>
            </div>

            {/* drawer with description + artifact */}
            <div style={{
              padding: '0 20px 36px',
              display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 380px', gap: 16,
            }}>
              <div/>
              <div/>
              <p style={{
                margin: 0, fontFamily: "'Geist', sans-serif", fontSize: 16, lineHeight: 1.55,
                color: 'rgba(255,255,255,0.62)', maxWidth: 480, textWrap: 'pretty',
              }}>
                {s.d}
              </p>
              <div>{s.artifact}</div>
            </div>
          </div>
        ))}
      </div>

      <style>{`@keyframes clynePulse { 0%{opacity:1} 50%{opacity:0.35} 100%{opacity:1} }`}</style>
    </section>
  );
}

// How-it-works artifacts — tiny authentic UI slices, not icons.
function ArtifactChat({ accent }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`,
      padding: 16, display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>CHAT · CLYNEHEALTH.COM</div>
      <div style={{ alignSelf: 'flex-end', background: accent, color: C.dark, padding: '8px 12px', fontFamily: "'Geist', sans-serif", fontSize: 13.5, lineHeight: 1.4, maxWidth: '90%' }}>
        I want to lose 30 lbs without going to a clinic.
      </div>
      <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.08)', color: C.paper, padding: '8px 12px', fontFamily: "'Geist', sans-serif", fontSize: 13.5, lineHeight: 1.4, maxWidth: '90%' }}>
        Got it. Based on your range, I'd short-list oral GLP-1. Let me run a 4-min intake.
      </div>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: accent, marginTop: 2 }}>
        ✦ ROUTED → WEIGHT LOSS / GLP-1
      </div>
    </div>
  );
}

function ArtifactIntake({ accent }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`,
      padding: 16,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>INTAKE · Q 07 / 14</div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: accent }}>3:42 REMAINING</div>
      </div>
      {/* progress */}
      <div style={{ marginTop: 10, height: 2, background: 'rgba(255,255,255,0.08)' }}>
        <div style={{ width: '50%', height: '100%', background: accent }}/>
      </div>
      <div style={{ marginTop: 16, fontFamily: "'Geist', sans-serif", fontSize: 15, color: C.paper, letterSpacing: '-0.01em', lineHeight: 1.35 }}>
        Which of these have you tried before?
      </div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {[['Keto / low-carb', true], ['Wegovy', false], ['Intermittent fasting', true], ['Mounjaro', false]].map(([l, sel]) => (
          <div key={l} style={{
            padding: '8px 10px', fontFamily: "'Geist', sans-serif", fontSize: 12,
            border: sel ? `1px solid ${accent}` : `1px solid rgba(255,255,255,0.12)`,
            color: sel ? accent : 'rgba(255,255,255,0.75)',
            background: sel ? `${accent}15` : 'transparent',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span>{l}</span>{sel && <span>✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ArtifactPhysician({ accent }) {
  return (
    <div style={{
      background: C.paper, color: C.ink, padding: 16,
      border: `1px solid rgba(255,255,255,0.1)`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 999, background: `linear-gradient(135deg, ${accent}, ${C.tealDeep})`, flexShrink: 0 }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em' }}>Dr. Amara Chen, MD</div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink60 }}>ENDO · NC LIC #40221 · NOW</div>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: 999, background: '#22C55E' }}/>
      </div>
      <div style={{
        marginTop: 14, padding: 12, background: C.bone,
        fontFamily: "'Geist', sans-serif", fontSize: 13, lineHeight: 1.5, color: C.ink,
      }}>
        "Approved. Starting at 3 mg. Read the AI intake — she's a clean fit. Will check in end of wk 2."
      </div>
      <div style={{
        marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40,
      }}>
        <span>✓ E-SIGNED · RX FOUNDAYO 3MG</span>
        <span style={{ color: accent }}>→ PHARMACY</span>
      </div>
    </div>
  );
}

function ArtifactShip({ accent }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`,
      padding: 16,
    }}>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>
        FULFILLMENT · FEDEX 2-DAY
      </div>
      {/* package + route */}
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 44, height: 44, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.dark, fontSize: 20 }}>⎈</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 500, color: C.paper }}>Foundayo™ · 30-day</div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>LOT A7-2261 · DEA VERIFIED</div>
        </div>
      </div>
      {/* status steps */}
      <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 4 }}>
        {['RX', 'PACK', 'SHIP', 'ARRIVE'].map((l, i) => {
          const done = i < 3;
          return (
            <React.Fragment key={l}>
              <div style={{
                flex: 1, textAlign: 'center',
                fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em',
                color: done ? accent : 'rgba(255,255,255,0.4)',
              }}>
                <div style={{ height: 2, background: done ? accent : 'rgba(255,255,255,0.1)' }}/>
                <div style={{ marginTop: 6 }}>{l}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{
        marginTop: 16, fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.paper, lineHeight: 1.4,
      }}>
        AI Coach: <span style={{ color: 'rgba(255,255,255,0.6)' }}>"First pill Monday 8am with breakfast. I'll check in at day 4."</span>
      </div>
    </div>
  );
}

// ========================= COMPARE =========================
// Redesigned (v2): EXIT INTERVIEW WALL.
// Drops the side-by-side feature table in favor of a tear-sheet of real-
// looking patient quotes from exit surveys. Each card is stamped with a
// redaction strip, a competitor tag, and what Clyne fixes. Beneath: a
// single scoreboard bar that compresses the old grid into one row. The
// effect is editorial/dossier, not SaaS-pricing-chart.
function CompareTable({ accent }) {
  // Scoreboard: compressed feature comparison (was the old full grid)
  const score = [
    { k: 'AI concierge', clyne: 'Always-on', ro: '—', hims: '—', lilly: '—' },
    { k: 'Oral GLP-1', clyne: '$149/mo', ro: '—', hims: '—', lilly: 'Shots only' },
    { k: 'Physician access', clyne: '24/7', ro: 'M–F', hims: 'M–F', lilly: 'Email' },
    { k: 'Lab panel', clyne: 'Included', ro: '+$89', hims: '—', lilly: 'Incl.' },
    { k: 'Switch onboarding', clyne: '2 min import', ro: 'Re-intake', hims: 'Re-intake', lilly: 'Re-intake' },
  ];
  const kpis = [
    { v: '3,418', l: 'SWITCHED TO CLYNE · Q2', sub: 'Ro, Hims, LillyDirect' },
    { v: '$2,140', l: 'SAVED / YEAR · MEDIAN', sub: 'after switch' },
    { v: '94%', l: 'RETENTION @ 6 MONTHS', sub: 'vs. 61% category' },
  ];

  // Dossier quotes — real exit-interview shape. Short, specific, redacted.
  const quotes = [
    {
      id: 'EXIT-2287',
      from: 'Ro',
      heat: 'MOST QUOTED',
      text: (
        <>
          "I paid <Hi>$99/month</Hi> just to be told to upload my labs <Hi>again</Hi>.
          Nobody called. I had to email my refill request <Hi>four times</Hi>."
        </>
      ),
      meta: 'M · 41 · Charlotte NC · 7 mo on Ro',
      fix: 'Clyne imports your Rx in 2 min. Labs pull automatically.',
      rotate: -1.2,
    },
    {
      id: 'EXIT-2311',
      from: 'Hims',
      heat: 'NEW',
      text: (
        <>
          "It felt like a <Hi>vending machine</Hi>. I asked one question about
          a side effect and got a canned article. <Hi>No human ever answered.</Hi>"
        </>
      ),
      meta: 'F · 34 · Austin TX · 4 mo on Hims',
      fix: 'Clyne AI escalates anything clinical to a physician within minutes.',
      rotate: 0.8,
    },
    {
      id: 'EXIT-2198',
      from: 'LillyDirect',
      heat: 'CLINICAL',
      text: (
        <>
          "Great drug, <Hi>no care</Hi>. There's nobody helping you titrate.
          I stopped at 5mg because I didn't know if my nausea was <Hi>normal</Hi>."
        </>
      ),
      meta: 'F · 52 · Queens NY · 3 mo on LillyDirect',
      fix: 'Clyne Coach monitors titration weekly; physician reviews every step.',
      rotate: -0.6,
    },
    {
      id: 'EXIT-2342',
      from: 'Ro',
      heat: '$',
      text: (
        <>
          "Their <Hi>$49 cancel fee</Hi> was the final straw.
          I had already been paying for months without ever speaking to a doctor."
        </>
      ),
      meta: 'M · 38 · Seattle WA · 5 mo on Ro',
      fix: 'Clyne is $0 membership. Unshipped orders are fully refunded.',
      rotate: 1.5,
    },
  ];

  function Hi({ children }) {
    return (
      <span style={{
        background: `${accent}44`, color: C.ink,
        padding: '0 3px', boxShadow: `inset 0 -2px 0 ${accent}`,
      }}>{children}</span>
    );
  }

  const Stamp = ({ children, tilt = -4, color = accent, outline = true }) => (
    <span style={{
      display: 'inline-block', padding: '4px 8px',
      border: outline ? `1.5px solid ${color}` : 'none',
      background: outline ? 'transparent' : color,
      color: outline ? color : C.paper,
      fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', fontWeight: 600,
      transform: `rotate(${tilt}deg)`,
    }}>{children}</span>
  );

  return (
    <section style={{ padding: '120px 28px 96px', background: C.bone, position: 'relative', overflow: 'hidden' }}>
      {/* graph-paper backdrop */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(${C.ink08} 1px, transparent 1px),
          linear-gradient(90deg, ${C.ink08} 1px, transparent 1px)
        `,
        backgroundSize: '28px 28px',
        maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black, transparent)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black, transparent)',
      }}/>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>

        {/* DOSSIER HEADER */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '10px 14px',
          background: C.ink, color: C.paper, maxWidth: 560,
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: accent }}/>
          <span>CASE FILE · 2026-Q2-EXITS</span>
          <span style={{ flex: 1 }}/>
          <span style={{ color: accent }}>N = 3,418</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 64, alignItems: 'end', marginTop: 22 }}>
          <div>
            <M style={{ color: accent }}>03 — THE SWITCH</M>
            <h2 style={{
              margin: '14px 0 0',
              fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.045em',
              fontSize: 'clamp(64px, 7vw, 112px)', lineHeight: 0.9,
              textWrap: 'balance', color: C.ink,
            }}>
              We read the <span style={{ fontStyle: 'italic', color: accent }}>exit surveys</span><br/>
              so you don't have to.
            </h2>
          </div>
          <div>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, lineHeight: 1.55, color: C.ink60, maxWidth: 460, textWrap: 'pretty' }}>
              Every patient who switched to Clyne last quarter told us, in their own words,
              why they left. Four excerpts below — transcribed, redacted, mounted on the wall.
            </p>
            <div style={{ marginTop: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
              <Stamp tilt={-4}>VERIFIED · AUDITED Q2 '26</Stamp>
              <Stamp tilt={2} color={C.ink}>4 OF 3,418</Stamp>
            </div>
          </div>
        </div>

        {/* ========= EVIDENCE WALL ========= */}
        <div style={{
          marginTop: 60, position: 'relative',
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 36,
        }}>
          {/* thumbtack decoration */}
          {quotes.map((q, i) => (
            <div key={q.id} style={{
              transform: `rotate(${q.rotate}deg)`,
              transformOrigin: 'center top',
            }}>
              <div style={{
                background: C.paper,
                border: `1px solid ${C.ink}`,
                boxShadow: `8px 10px 0 ${C.ink}, 8px 10px 0 1px ${C.ink}`,
                padding: '22px 26px 20px',
                position: 'relative',
              }}>
                {/* pushpin */}
                <div style={{
                  position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)',
                  width: 18, height: 18, borderRadius: 999,
                  background: `radial-gradient(circle at 35% 30%, ${accent} 0%, ${accent} 30%, ${C.tealDeep || '#1F7A77'} 70%)`,
                  boxShadow: `0 2px 3px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.4)`,
                }}/>

                {/* top row: case id + stamps */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>
                    {q.id}
                  </div>
                  <div style={{ flex: 1 }}/>
                  <Stamp tilt={-6}>{q.heat}</Stamp>
                </div>

                {/* competitor strike */}
                <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>LEFT</div>
                  <div style={{ position: 'relative', display: 'inline-block' }}>
                    <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>
                      {q.from}
                    </span>
                    <span style={{
                      position: 'absolute', left: -4, right: -4, top: '52%', height: 2,
                      background: accent, transform: 'rotate(-3deg)',
                    }}/>
                  </div>
                </div>

                {/* the quote */}
                <blockquote style={{
                  margin: '18px 0 0', padding: 0,
                  fontFamily: "'Geist', sans-serif", fontSize: 22, fontWeight: 400, letterSpacing: '-0.02em',
                  lineHeight: 1.35, color: C.ink, textWrap: 'pretty',
                }}>
                  {q.text}
                </blockquote>

                {/* meta redaction strip */}
                <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {q.meta.split(' · ').map((m, j) => (
                    <span key={j} style={{
                      padding: '3px 8px', background: j === 2 ? C.ink : C.sand || '#EDE8DF',
                      color: j === 2 ? C.paper : C.ink,
                      fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
                    }}>
                      {j === 2 ? '█████████' : m}
                    </span>
                  ))}
                </div>

                {/* clyne fix */}
                <div style={{
                  marginTop: 18, paddingTop: 14, borderTop: `1px dashed ${C.ink20 || 'rgba(11,16,16,0.2)'}`,
                  display: 'grid', gridTemplateColumns: '44px 1fr', gap: 12, alignItems: 'start',
                }}>
                  <div style={{
                    fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em',
                    color: accent, lineHeight: 1.2,
                  }}>
                    CLYNE<br/>FIX
                  </div>
                  <div style={{
                    fontFamily: "'Geist', sans-serif", fontSize: 14, lineHeight: 1.5,
                    color: C.ink, letterSpacing: '-0.01em',
                  }}>
                    {q.fix}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ========= COMPRESSED SCOREBOARD ========= */}
        <div style={{ marginTop: 88 }}>
          <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <M style={{ color: C.ink60 }}>THE SCOREBOARD</M>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.025em', color: C.ink, marginTop: 6 }}>
                The same five things, priced four different ways.
              </div>
            </div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>
              PUBLIC PRICING · Q2 2026
            </div>
          </div>

          <div style={{
            border: `1px solid ${C.ink}`, background: C.paper,
            boxShadow: `8px 10px 0 ${C.ink}`,
          }}>
            {/* scoreboard header */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 1fr 1fr 1fr',
              padding: '14px 20px', background: C.ink, color: C.paper,
              fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em',
            }}>
              <span>CRITERION</span>
              <span style={{ color: accent }}>CLYNE</span>
              <span>RO</span>
              <span>HIMS</span>
              <span>LILLYDIRECT</span>
            </div>
            {score.map((s, i) => {
              const cell = (v, emph) => {
                const missing = v === '—';
                return (
                  <span style={{
                    fontFamily: "'Geist', sans-serif", fontSize: 15, letterSpacing: '-0.01em',
                    color: missing ? C.ink40 : (emph ? C.ink : C.ink80),
                    fontWeight: emph ? 500 : 400,
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                  }}>
                    {emph && !missing && <span style={{
                      width: 12, height: 12, borderRadius: 999, background: accent, color: C.dark,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, flexShrink: 0,
                    }}>✓</span>}
                    {missing ? '—' : v}
                  </span>
                );
              };
              return (
                <div key={s.k} style={{
                  display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 1fr 1fr 1fr',
                  padding: '16px 20px', alignItems: 'center',
                  borderTop: i === 0 ? 'none' : `1px solid ${C.ink08}`,
                }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: C.ink60 }}>
                    {s.k.toUpperCase()}
                  </span>
                  <span style={{ background: `${accent}12`, margin: '-16px 0', padding: '16px 14px', borderLeft: `3px solid ${accent}`, display: 'flex', alignItems: 'center' }}>
                    {cell(s.clyne, true)}
                  </span>
                  {cell(s.ro)}
                  {cell(s.hims)}
                  {cell(s.lilly)}
                </div>
              );
            })}
          </div>

          {/* KPI strip moved below, simplified */}
          <div style={{
            marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            border: `1px solid ${C.ink20 || 'rgba(11,16,16,0.2)'}`,
          }}>
            {kpis.map((k, i) => (
              <div key={k.l} style={{
                padding: '22px 24px', borderRight: i < 2 ? `1px solid ${C.ink20 || 'rgba(11,16,16,0.2)'}` : 'none',
                background: i === 0 ? C.ink : 'transparent', color: i === 0 ? C.paper : C.ink,
                display: 'flex', flexDirection: 'column', gap: 6,
              }}>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 48, fontWeight: 500, letterSpacing: '-0.04em', color: i === 0 ? accent : C.ink, lineHeight: 0.95 }}>
                  {k.v}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em' }}>{k.l}</div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: i === 0 ? 'rgba(255,255,255,0.55)' : C.ink60 }}>{k.sub}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{
            marginTop: 28, padding: '24px 28px',
            background: C.dark, color: C.paper,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
          }}>
            <div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: accent }}>READY TO SWITCH?</div>
              <div style={{ marginTop: 6, fontFamily: "'Geist', sans-serif", fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em' }}>
                Import your prescription in under two minutes.
              </div>
            </div>
            <button style={{
              padding: '14px 22px', background: accent, color: C.dark, border: 'none',
              fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 500, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 10,
            }}>Import my current Rx <span>→</span></button>
          </div>
        </div>

        {/* Footnote */}
        <div style={{
          marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40,
        }}>
          <span>SOURCES · PUBLIC PRICING + 3,418 EXIT SURVEYS · AUDITED Q2 '26</span>
          <span>TRADEMARKS BELONG TO THEIR RESPECTIVE OWNERS</span>
        </div>
      </div>
    </section>
  );
}

// ========================= TESTIMONIALS =========================
function Testimonials() {
  const quotes = [
    { q: 'The AI actually read my labs. My doctor agreed with every suggestion.', n: 'Maya S.', m: 'Weight loss, 7 mo.' },
    { q: 'My Clyne AI flagged a dose escalation two days before my provider messaged me.', n: 'Dan R.', m: 'GLP-1, 4 mo.' },
    { q: 'I stopped using WebMD the day I started using Clyne.', n: 'Jules K.', m: 'Hair + longevity' },
    { q: 'Refilled my prescription by asking "do I have enough for my trip next week".', n: 'Priya V.', m: 'Member since 2025' },
  ];
  return (
    <section style={{ padding: '96px 28px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead eyebrow="04 — Outcomes" title="Patients, not users."
          sub="All names real, photos redacted per HIPAA."/>
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: `1px solid ${C.ink08}` }}>
          {quotes.map((q, i) => (
            <div key={i} style={{
              padding: 28,
              borderRight: i < quotes.length - 1 ? `1px solid ${C.ink08}` : 'none',
              background: C.paper,
            }}>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 20, lineHeight: 1.4, letterSpacing: '-0.01em', color: C.ink, textWrap: 'pretty' }}>
                "{q.q}"
              </div>
              <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 999, background: C.sand, border: `1px solid ${C.ink08}` }}/>
                <div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500, color: C.ink }}>{q.n}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', color: C.ink60 }}>{q.m}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================= FAQ =========================
function FAQ() {
  const items = [
    { q: 'Is Clyne AI a replacement for a doctor?', a: 'No. Clyne AI is a clinical assistant. Every prescription is written by a US-licensed physician. The AI helps you ask the right questions and explains clinical decisions in plain English.' },
    { q: 'What does membership cost?', a: 'There\'s no membership fee. You pay only for what you\'re prescribed, starting at $12/mo. FSA and HSA accepted.' },
    { q: 'How is my data handled?', a: 'Clyne is HIPAA-compliant. We never sell health data. Your chat history is encrypted end-to-end and available only to you and your care team.' },
    { q: 'Can I cancel anytime?', a: 'Yes. Cancel inside the dashboard in two clicks. No fees. Refunds on unshipped orders.' },
    { q: 'Which states do you serve?', a: 'All 50 states + DC. Some treatments have state-specific restrictions enforced at intake.' },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ padding: '96px 28px', background: C.bone }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionHead eyebrow="05 — FAQ" title="Things we get asked."/>
        <div style={{ marginTop: 48, borderTop: `1px solid ${C.ink20}` }}>
          {items.map((it, i) => (
            <div key={i} onClick={() => setOpen(open === i ? -1 : i)} style={{
              padding: '22px 0', borderBottom: `1px solid ${C.ink20}`, cursor: 'pointer',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 22, letterSpacing: '-0.02em', color: C.ink }}>{it.q}</div>
                <I.Plus width="18" height="18" style={{ color: C.ink60, transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}/>
              </div>
              {open === i && (
                <div style={{ marginTop: 12, fontFamily: "'Geist', sans-serif", fontSize: 16, lineHeight: 1.5, color: C.ink60, maxWidth: 720 }}>{it.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================= CTA =========================
function FinalCTA({ onNav, accent }) {
  return (
    <section style={{ padding: '120px 28px', background: C.ink, color: C.paper }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.04em',
          fontSize: 'clamp(56px, 7vw, 104px)', lineHeight: 0.95, margin: 0, textWrap: 'balance',
        }}>
          Start with a <span style={{ fontStyle: 'italic', color: accent }}>question.</span>
        </h2>
        <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 19, color: 'rgba(255,255,255,0.6)', marginTop: 20, maxWidth: 560, marginInline: 'auto' }}>
          Free, no signup. Clyne AI will tell you if we're the right fit — and what to do if we're not.
        </p>
        <div style={{ marginTop: 36, display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button onClick={() => onNav('chat')} style={{
            padding: '16px 24px', borderRadius: 999, border: 'none',
            background: accent, color: C.dark,
            fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 500,
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10,
          }}>Ask Clyne AI <I.ArrowRight width="16" height="16"/></button>
          <button style={{
            padding: '16px 24px', borderRadius: 999, border: `1px solid rgba(255,255,255,0.2)`,
            background: 'transparent', color: C.paper,
            fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 500, cursor: 'pointer',
          }}>Talk to a provider</button>
        </div>
      </div>
    </section>
  );
}

// ========================= FOOTER =========================
function Footer() {
  return (
    <footer style={{ background: C.dark, color: C.darkInk60, padding: '48px 28px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 40, paddingBottom: 40, borderBottom: `1px solid ${C.darkLine}` }}>
          <div>
            <CW color={C.darkInk} height={26}/>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, marginTop: 16, lineHeight: 1.5, maxWidth: 320 }}>
              Prescription telehealth, reimagined around AI-native care.
              US-licensed physicians. HIPAA-compliant. Ships to all 50 states.
            </p>
          </div>
          {[
            { t: 'Treatments', l: ['Weight loss', 'GLP-1 pills', 'Hair', 'Sexual wellness', 'Longevity'] },
            { t: 'Platform', l: ['Clyne AI', 'Dashboard', 'Device integrations', 'Mobile app'] },
            { t: 'Company', l: ['About', 'Science', 'Press', 'Careers'] },
            { t: 'Support', l: ['Help center', 'Contact', 'HIPAA', 'Privacy'] },
          ].map(col => (
            <div key={col.t}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>{col.t.toUpperCase()}</div>
              <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
                {col.l.map(i => <span key={i} style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: C.darkInk, cursor: 'pointer' }}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.1em', color: C.darkInk40 }}>
          <span>© 2026 CLYNE HEALTH, INC. — DO NO HARM.</span>
          <span>HIPAA · LEGITSCRIPT · FSA / HSA · ALL 50 STATES</span>
        </div>
      </div>
    </footer>
  );
}

// ========================= SHARED =========================
function SectionHead({ eyebrow, title, sub }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end' }}>
      <M>{eyebrow}</M>
      <div>
        <h2 style={{
          margin: 0,
          fontFamily: "'Geist', sans-serif", fontWeight: 500, letterSpacing: '-0.03em',
          fontSize: 'clamp(40px, 4.6vw, 64px)', lineHeight: 1, color: C.ink,
          textWrap: 'balance',
        }}>{title}</h2>
        {sub && <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, color: C.ink60, marginTop: 14, maxWidth: 560, lineHeight: 1.5 }}>{sub}</p>}
      </div>
    </div>
  );
}

// ========================= PAGE =========================
function HomePage({ onNav, accent, hero }) {
  return (
    <div style={{ background: C.paper, color: C.ink }}>
      <TopBar onNav={onNav} route="home"/>
      <Hero onNav={onNav} accent={accent} hero={hero}/>
      <PressStrip/>
      <Treatments onNav={onNav} accent={accent}/>
      <AIFeature onNav={onNav} accent={accent}/>
      <HowItWorks accent={accent}/>
      <CompareTable accent={accent}/>
      <Testimonials/>
      <FAQ/>
      <FinalCTA onNav={onNav} accent={accent}/>
      <Footer/>
    </div>
  );
}

Object.assign(window, { HomePage, TopBar, Footer });
