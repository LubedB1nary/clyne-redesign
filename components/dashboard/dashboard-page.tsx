'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ClyneWordmark } from '@/components/ui/primitives';
import { Sparkle, Bell, Close, ArrowUp } from '@/components/ui/icons';
import {
  AICoachCard, ReadinessCard, SymptomRadarCard, TrajectoryCard,
  VitalsStrip, TreatmentTracker, MedicationCard,
} from '@/components/dashboard/widgets';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

type Theme = 'light' | 'dark';

export function DashboardPage({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [tab, setTab] = useState('today');
  const [chatOpen, setChatOpen] = useState(false);

  const dk = theme === 'dark';
  const bg = dk ? C.dark : C.bone;
  const panel = dk ? C.darkPanel : C.paper;
  const ink = dk ? C.darkInk : C.ink;
  const ink60 = dk ? C.darkInk60 : C.ink60;
  const ink40 = dk ? C.darkInk40 : C.ink40;
  const line = dk ? C.darkLine : C.ink08;

  const ctx = { dk, bg, panel, ink, ink60, ink40, line, accent };

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ minHeight: '100vh', background: bg, color: ink, position: 'relative' }}>
      {dk && (
        <div style={{
          position: 'fixed', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 900px 500px at 15% 0%, ${accent}18, transparent 55%), radial-gradient(ellipse 800px 400px at 95% 30%, #7A5CFF14, transparent 55%)`,
        }} />
      )}

      {/* Top bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 30,
        borderBottom: `1px solid ${line}`,
        background: dk ? 'rgba(10,14,14,0.72)' : 'rgba(246,243,238,0.8)',
        backdropFilter: 'blur(18px)',
      }}>
        <div style={{ maxWidth: 1380, margin: '0 auto', padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <ClyneWordmark color={ink} height={22} />
          </Link>
          <div style={{ width: 1, height: 20, background: line }} />
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ink40 }}>
            PATIENT · MRN 88421
          </div>
          <div style={{ flex: 1 }} />

          {/* Connected devices */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { l: 'WATCH', v: '●', c: accent },
              { l: 'RING', v: '●', c: accent },
              { l: 'SCALE', v: '—', c: ink40 },
            ].map(d => (
              <span key={d.l} style={{
                padding: '5px 10px', border: `1px solid ${line}`,
                fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ink60,
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{ color: d.c, fontSize: 9 }}>{d.v}</span>
                {d.l}
              </span>
            ))}
          </div>

          {/* Theme toggle */}
          <button onClick={() => setTheme(dk ? 'light' : 'dark')} style={{
            padding: '5px 10px', border: `1px solid ${line}`, background: 'transparent',
            color: ink60, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', cursor: 'pointer',
          }}>
            {dk ? '☀ LIGHT' : '☾ DARK'}
          </button>

          <button style={{
            width: 34, height: 34, borderRadius: 999, border: `1px solid ${line}`,
            background: 'transparent', color: ink, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
          }}>
            <Bell size={15} />
            <span style={{ position: 'absolute', top: 7, right: 8, width: 6, height: 6, borderRadius: 999, background: '#E56B4B' }} />
          </button>
          <div style={{
            width: 34, height: 34, borderRadius: 999,
            background: `linear-gradient(135deg, ${accent}, ${C.tealDeep})`, color: C.paper,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT.sans, fontSize: 12, fontWeight: 500,
          }}>
            MS
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{ maxWidth: 1380, margin: '0 auto', padding: '28px 28px 120px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginTop: 16, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: ink40 }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
            <h1 style={{
              fontFamily: FONT.sans, fontSize: 54, fontWeight: 500, letterSpacing: '-0.035em',
              lineHeight: 1, marginTop: 10, color: ink,
            }}>
              {greet}, <span style={{ fontStyle: 'italic', color: accent }}>Maya.</span>
            </h1>
            <div style={{ fontFamily: FONT.sans, fontSize: 16, color: ink60, marginTop: 10, maxWidth: 640, lineHeight: 1.5 }}>
              You're on day 24 of Foundayo. Your readiness is up 12% from last week.
              Clyne AI flagged one thing for review.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{
              padding: '8px 14px', border: `1px solid ${accent}40`,
              background: dk ? `${accent}14` : C.tealMist, color: dk ? accent : C.tealDeep,
              fontFamily: FONT.sans, fontSize: 13, fontWeight: 500, borderRadius: 999,
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              <Sparkle size={13} /> 1 AI-generated insight
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 32, display: 'flex', gap: 4, borderBottom: `1px solid ${line}`, overflowX: 'auto' }}>
          {[
            { id: 'today', l: 'Today' },
            { id: 'insights', l: 'AI Insights' },
            { id: 'treatment', l: 'Treatment' },
            { id: 'labs', l: 'Labs' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '12px 18px', border: 'none', background: 'transparent',
              color: tab === t.id ? ink : ink60,
              borderBottom: `2px solid ${tab === t.id ? accent : 'transparent'}`,
              fontFamily: FONT.sans, fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em',
              cursor: 'pointer', marginBottom: -1,
            }}>
              {t.l}
            </button>
          ))}
        </div>

        {/* Grid */}
        {tab === 'today' && (
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
            <AICoachCard ctx={ctx} gridColumn="span 12" />
            <ReadinessCard ctx={ctx} gridColumn="span 5" />
            <VitalsStrip ctx={ctx} gridColumn="span 7" />
            <TreatmentTracker ctx={ctx} gridColumn="span 7" />
            <MedicationCard ctx={ctx} gridColumn="span 5" />
            <SymptomRadarCard ctx={ctx} gridColumn="span 6" />
            <TrajectoryCard ctx={ctx} gridColumn="span 6" />
          </div>
        )}

        {tab === 'insights' && (
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
            <AICoachCard ctx={ctx} gridColumn="span 12" />
            <SymptomRadarCard ctx={ctx} gridColumn="span 6" />
            <TrajectoryCard ctx={ctx} gridColumn="span 6" />
          </div>
        )}

        {tab === 'treatment' && (
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
            <TreatmentTracker ctx={ctx} gridColumn="span 7" />
            <MedicationCard ctx={ctx} gridColumn="span 5" />
          </div>
        )}

        {tab === 'labs' && (
          <div style={{ marginTop: 28, padding: 32, background: panel, border: `1px solid ${line}`, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ink40 }}>LABS</div>
            <div style={{ marginTop: 10, fontFamily: FONT.sans, fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em', color: ink }}>
              Last panel: Q4 · HbA1c 6.3%, LDL 118
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT.sans, fontSize: 14, color: ink60 }}>
              Next retest scheduled for week 10 of treatment.
            </div>
          </div>
        )}
      </div>

      {/* Chat FAB */}
      <ChatFAB accent={accent} open={chatOpen} setOpen={setChatOpen} dk={dk} />
    </div>
  );
}

function ChatFAB({ accent, open, setOpen, dk }: { accent: string; open: boolean; setOpen: (v: boolean) => void; dk: boolean }) {
  return (
    <>
      <button onClick={() => setOpen(!open)} style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 60,
        width: 60, height: 60, borderRadius: 999, border: 'none',
        background: `linear-gradient(135deg, ${accent}, ${C.tealDeep})`,
        color: C.paper, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 20px 40px -10px ${accent}60`,
      }}>
        {open ? <Close size={20} /> : <Sparkle size={22} />}
      </button>
      {open && (
        <div style={{
          position: 'fixed', bottom: 100, right: 28, zIndex: 60,
          width: 360, maxHeight: 520, borderRadius: 18,
          background: dk ? 'rgba(15,21,21,0.95)' : 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(30px)',
          border: `1px solid ${dk ? C.darkLine2 : C.ink08}`,
          boxShadow: '0 40px 80px -20px rgba(0,0,0,0.3)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          color: dk ? C.darkInk : C.ink,
        }}>
          <div style={{
            padding: '14px 18px', borderBottom: `1px solid ${dk ? C.darkLine : C.ink08}`,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <Sparkle size={16} style={{ color: accent }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT.sans, fontSize: 14, fontWeight: 500 }}>Clyne AI</div>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: dk ? C.darkInk40 : C.ink60 }}>
                TREATMENT-AWARE · PII ENCRYPTED
              </div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{
              background: dk ? 'rgba(255,255,255,0.05)' : C.bone,
              padding: '10px 12px', borderRadius: 12,
              fontFamily: FONT.sans, fontSize: 13.5, lineHeight: 1.5,
            }}>
              Hi Maya — your response score is <b style={{ color: accent }}>A-</b>.
              Based on your 24-day trend, Dr. Chen will likely escalate you to 14mg next check-in.
            </div>
            <div style={{
              background: dk ? 'rgba(255,255,255,0.05)' : C.bone,
              padding: '10px 12px', borderRadius: 12,
              fontFamily: FONT.sans, fontSize: 13.5, lineHeight: 1.5,
            }}>
              I noticed you skipped your dose Saturday. Want me to set a weekend reminder?
            </div>
          </div>
          <div style={{ padding: 12, borderTop: `1px solid ${dk ? C.darkLine : C.ink08}` }}>
            <div style={{
              border: `1px solid ${dk ? C.darkLine2 : C.ink20}`,
              borderRadius: 12, padding: '8px 12px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <Sparkle size={14} style={{ color: accent }} />
              <input placeholder="Ask about your treatment…" style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                color: 'inherit', fontFamily: FONT.sans, fontSize: 13,
              }} />
              <button style={{
                width: 26, height: 26, borderRadius: 999, border: 'none',
                background: accent, color: C.dark, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
