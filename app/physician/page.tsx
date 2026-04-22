'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ClyneWordmark } from '@/components/ui/primitives';
import { Sparkle, Bell, Check, ArrowRight } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

const QUEUE = [
  { id: 'CLY-2287', n: 'Maya S.', age: 41, loc: 'NC', type: 'Weight loss · Foundayo 3mg', wait: '2m', priority: 'std', ai: 'Clean fit. Recommend Foundayo 3mg, slow titration. BMI 28.6, no red flags.', cited: ['PIONEER 4', 'STEP 1', 'ADA 2024'] },
  { id: 'CLY-2288', n: 'Dan R.', age: 38, loc: 'CA', type: 'Weight loss · Wegovy pill', wait: '4m', priority: 'std', ai: 'Good candidate. Prior IF success, no GI history. Start at lowest dose.', cited: ['PIONEER 4'] },
  { id: 'CLY-2289', n: 'Jules K.', age: 44, loc: 'TX', type: 'Hair · finasteride + minoxidil', wait: '6m', priority: 'std', ai: 'Male AGA stage II. Clean labs. Standard first-line Rx recommended.', cited: ['AAD 2023'] },
  { id: 'CLY-2290', n: 'Priya V.', age: 52, loc: 'NY', type: 'Weight loss · Foundayo dose bump', wait: '8m', priority: 'urgent', ai: 'PATIENT REPORTING NAUSEA ON DAY 3 OF 7MG. Recommend pause, extend 3mg another 2 weeks.', cited: ['Nausea protocol v4'] },
];

export default function PhysicianPortal() {
  const [selected, setSelected] = useState(3); // show urgent by default
  const patient = QUEUE[selected];

  return (
    <div style={{ minHeight: '100vh', background: C.dark, color: C.darkInk, display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{
        padding: '14px 28px', borderBottom: `1px solid ${C.darkLine}`,
        display: 'flex', alignItems: 'center', gap: 18,
        background: 'rgba(15,21,21,0.7)', backdropFilter: 'blur(18px)',
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <ClyneWordmark color={C.darkInk} height={20} />
        </Link>
        <div style={{ width: 1, height: 20, background: C.darkLine }} />
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>
          PHYSICIAN PORTAL · DR. AMARA CHEN, MD
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ACCENT }}>
          ● ONLINE · {QUEUE.length} IN QUEUE
        </span>
        <button style={{
          width: 34, height: 34, borderRadius: 999, border: `1px solid ${C.darkLine2}`,
          background: 'transparent', color: C.darkInk, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Bell size={15} />
        </button>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '380px 1fr', minHeight: 0 }}>
        {/* Queue */}
        <div style={{ borderRight: `1px solid ${C.darkLine}`, overflowY: 'auto' }}>
          <div style={{ padding: 20, borderBottom: `1px solid ${C.darkLine}` }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>REVIEW QUEUE</div>
            <div style={{ marginTop: 6, fontFamily: FONT.sans, fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>
              4 pending · median 4:32
            </div>
          </div>
          {QUEUE.map((q, i) => (
            <button key={q.id} onClick={() => setSelected(i)} style={{
              display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer',
              padding: 18, border: 'none',
              background: selected === i ? 'rgba(255,255,255,0.04)' : 'transparent',
              borderBottom: `1px solid ${C.darkLine}`,
              borderLeft: `3px solid ${selected === i ? ACCENT : 'transparent'}`,
              color: 'inherit',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>{q.id}</div>
                {q.priority === 'urgent' && (
                  <span style={{
                    padding: '2px 6px', background: '#E56B4B', color: C.paper,
                    fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em', fontWeight: 500,
                  }}>
                    URGENT
                  </span>
                )}
                <span style={{ flex: 1 }} />
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: q.wait === '8m' ? '#E56B4B' : C.darkInk60 }}>
                  {q.wait} WAIT
                </div>
              </div>
              <div style={{ marginTop: 8, fontFamily: FONT.sans, fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em' }}>
                {q.n}, {q.age} · {q.loc}
              </div>
              <div style={{ marginTop: 4, fontFamily: FONT.sans, fontSize: 13, color: C.darkInk60 }}>
                {q.type}
              </div>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div style={{ overflowY: 'auto', padding: 32 }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>{patient.id}</div>
              {patient.priority === 'urgent' && (
                <span style={{
                  padding: '3px 8px', background: '#E56B4B', color: C.paper,
                  fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', fontWeight: 500,
                }}>
                  URGENT
                </span>
              )}
            </div>
            <h1 style={{
              marginTop: 12, fontFamily: FONT.sans, fontWeight: 500,
              letterSpacing: '-0.035em', fontSize: 44, lineHeight: 1,
            }}>
              {patient.n}, {patient.age}
            </h1>
            <div style={{ marginTop: 6, fontFamily: FONT.sans, fontSize: 16, color: C.darkInk60 }}>
              {patient.loc} · {patient.type}
            </div>

            {/* AI summary — hero card */}
            <div style={{
              marginTop: 28, padding: 24,
              background: `linear-gradient(135deg, ${ACCENT}22, rgba(255,255,255,0.02))`,
              border: `1px solid ${ACCENT}40`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkle size={16} style={{ color: ACCENT }} />
                <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: ACCENT }}>
                  CLYNE AI · PRE-REVIEW SUMMARY
                </span>
              </div>
              <p style={{ marginTop: 14, fontFamily: FONT.sans, fontSize: 19, lineHeight: 1.5, color: C.paper }}>
                "{patient.ai}"
              </p>
              <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {patient.cited.map(c => (
                  <span key={c} style={{
                    padding: '3px 8px', background: 'rgba(255,255,255,0.06)',
                    border: `1px solid ${C.darkLine2}`,
                    fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em',
                    color: C.darkInk60,
                  }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Intake summary sections */}
            <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { k: 'BMI', v: '28.6', d: 'eligible' },
                { k: 'BP', v: '118/78', d: 'normal' },
                { k: 'HbA1c', v: '6.3', d: 'prediabetic' },
                { k: 'LDL', v: '118', d: 'borderline' },
              ].map(s => (
                <div key={s.k} style={{ padding: 16, border: `1px solid ${C.darkLine}` }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>{s.k}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
                    <div style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 500, letterSpacing: '-0.025em' }}>{s.v}</div>
                    <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: s.d === 'eligible' ? ACCENT : C.darkInk60 }}>
                      {s.d.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ marginTop: 32, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button style={{
                padding: '14px 22px', border: 'none', background: ACCENT, color: C.dark,
                fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 10,
              }}>
                <Check size={15} /> Approve Rx · e-sign
              </button>
              <button style={{
                padding: '14px 22px', border: `1px solid ${C.darkLine2}`, background: 'transparent',
                color: C.darkInk, fontFamily: FONT.sans, fontSize: 15, cursor: 'pointer',
              }}>
                Edit plan
              </button>
              <button style={{
                padding: '14px 22px', border: `1px solid ${C.darkLine2}`, background: 'transparent',
                color: C.darkInk, fontFamily: FONT.sans, fontSize: 15, cursor: 'pointer',
              }}>
                Ask patient one thing
              </button>
              <button style={{
                padding: '14px 22px', border: 'none', background: 'transparent',
                color: '#E56B4B', fontFamily: FONT.sans, fontSize: 15, cursor: 'pointer',
              }}>
                Decline
              </button>
            </div>

            <div style={{ marginTop: 40, padding: 20, border: `1px solid ${C.darkLine}` }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.darkInk40 }}>
                YOUR NOTE · VISIBLE TO PATIENT
              </div>
              <textarea
                placeholder="One clear sentence. Clyne AI will format the full summary for the patient."
                style={{
                  marginTop: 10, width: '100%', minHeight: 80, padding: 12,
                  background: 'rgba(255,255,255,0.03)', border: `1px solid ${C.darkLine}`,
                  color: C.darkInk, fontFamily: FONT.sans, fontSize: 14, lineHeight: 1.5,
                  outline: 'none', resize: 'vertical',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
