'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ClyneWordmark } from '@/components/ui/primitives';
import { ArrowRight, Sparkle, ChevronLeft, Close } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

type Step = {
  id: string;
  eyebrow: string;
  question: string;
  hint?: string;
  ai?: string;
  type: 'single' | 'number' | 'multi' | 'review';
  options?: string[];
  unit?: string;
};

const STEPS: Step[] = [
  {
    id: 'goal',
    eyebrow: 'QUESTION 1 OF 14',
    question: 'What are you trying to solve?',
    hint: 'We use this to route you to the right treatment path. No medical detail yet.',
    ai: 'Clyne AI · Suggested based on most common starting answers.',
    type: 'single',
    options: [
      'Lose weight (GLP-1 or similar)',
      'Improve metabolic health / labs',
      'Reduce hunger / binge eating',
      "I'm not sure — help me decide",
    ],
  },
  {
    id: 'weight',
    eyebrow: 'QUESTION 3 OF 14',
    question: "What's your current weight?",
    hint: 'We compute BMI and eligibility on-device. Never shared with third parties.',
    type: 'number',
    unit: 'LBS',
  },
  {
    id: 'history',
    eyebrow: 'QUESTION 7 OF 14',
    question: 'Have you tried any of these before?',
    hint: 'Pick all that apply. Clyne AI will flag anything your physician should know.',
    ai: 'Clyne AI noted: past diet success reduces escalation risk. We\'ll recommend a slower titration.',
    type: 'multi',
    options: ['Keto / low-carb', 'Wegovy / Ozempic', 'Intermittent fasting', 'Mounjaro / Zepbound', 'Surgery', 'None yet'],
  },
  {
    id: 'review',
    eyebrow: 'REVIEW · 14 OF 14',
    question: "You're done. Here's what Clyne AI flagged for Dr. Chen.",
    hint: 'You can edit anything before submitting.',
    type: 'review',
  },
];

export default function IntakePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const step = STEPS[stepIdx];
  const progress = ((stepIdx + 1) / STEPS.length) * 100;

  function next() {
    if (stepIdx < STEPS.length - 1) setStepIdx(stepIdx + 1);
  }
  function prev() {
    if (stepIdx > 0) setStepIdx(stepIdx - 1);
  }

  return (
    <div style={{ minHeight: '100vh', background: C.paper, display: 'flex', flexDirection: 'column' }}>
      {/* Top chrome */}
      <div style={{
        padding: '16px 28px', borderBottom: `1px solid ${C.ink08}`,
        display: 'flex', alignItems: 'center', gap: 18,
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <ClyneWordmark color={C.ink} height={20} />
        </Link>
        <div style={{ width: 1, height: 20, background: C.ink08 }} />
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
          INTAKE · {slug.toUpperCase().replace('-', ' ')}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>
          ENCRYPTED · HIPAA
        </div>
        <Link href="/" style={{
          width: 32, height: 32, borderRadius: 999, border: `1px solid ${C.ink08}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.ink60,
        }}>
          <Close size={14} />
        </Link>
      </div>

      {/* Progress */}
      <div style={{ height: 3, background: C.ink04 }}>
        <div style={{ width: `${progress}%`, height: '100%', background: ACCENT, transition: 'width 0.3s' }} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 28 }}>
        <div style={{ width: '100%', maxWidth: 640 }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>
            {step.eyebrow}
          </div>
          <h1 style={{
            fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.03em',
            fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.1, marginTop: 14, color: C.ink,
            textWrap: 'balance' as 'balance',
          }}>
            {step.question}
          </h1>
          {step.hint && (
            <p style={{ fontFamily: FONT.sans, fontSize: 15, color: C.ink60, marginTop: 14, lineHeight: 1.5 }}>
              {step.hint}
            </p>
          )}

          {/* Input */}
          <div style={{ marginTop: 32 }}>
            {step.type === 'single' && (
              <div style={{ display: 'grid', gap: 10 }}>
                {step.options?.map(o => (
                  <button key={o} onClick={() => {
                    setAnswers({ ...answers, [step.id]: o });
                    setTimeout(next, 200);
                  }}
                    style={{
                      textAlign: 'left', padding: '18px 22px',
                      border: `1px solid ${answers[step.id] === o ? ACCENT : C.ink20}`,
                      background: answers[step.id] === o ? `${ACCENT}10` : C.paper,
                      fontFamily: FONT.sans, fontSize: 16, color: C.ink,
                      letterSpacing: '-0.01em', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}
                  >
                    <span>{o}</span>
                    {answers[step.id] === o && <span style={{ color: ACCENT }}>✓</span>}
                  </button>
                ))}
              </div>
            )}

            {step.type === 'multi' && (
              <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {step.options?.map(o => {
                  const arr: string[] = answers[step.id] || [];
                  const on = arr.includes(o);
                  return (
                    <button key={o} onClick={() => {
                      setAnswers({
                        ...answers,
                        [step.id]: on ? arr.filter(x => x !== o) : [...arr, o],
                      });
                    }}
                      style={{
                        textAlign: 'left', padding: '14px 18px',
                        border: `1px solid ${on ? ACCENT : C.ink20}`,
                        background: on ? `${ACCENT}10` : C.paper,
                        fontFamily: FONT.sans, fontSize: 15, color: C.ink,
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      }}>
                      <span>{o}</span>
                      {on && <span style={{ color: ACCENT }}>✓</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {step.type === 'number' && (
              <div style={{ padding: 22, border: `1px solid ${C.ink20}`, display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <input
                  defaultValue="188"
                  type="number"
                  onChange={e => setAnswers({ ...answers, [step.id]: e.target.value })}
                  style={{
                    border: 'none', outline: 'none', background: 'transparent',
                    fontFamily: FONT.sans, fontSize: 48, fontWeight: 500,
                    letterSpacing: '-0.03em', color: C.ink, width: 160,
                  }}
                />
                <span style={{ fontFamily: FONT.mono, fontSize: 12, color: C.ink60, letterSpacing: '0.14em' }}>{step.unit}</span>
              </div>
            )}

            {step.type === 'review' && (
              <div style={{ display: 'grid', gap: 14 }}>
                {[
                  ['Goal', 'Lose weight (GLP-1 or similar)'],
                  ['Weight', '188 lbs · BMI 28.6'],
                  ['History', 'Keto, Intermittent fasting · no Rx history'],
                  ['Red flags', 'None · cleared for GLP-1'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 80px', gap: 14, padding: '16px 18px', border: `1px solid ${C.ink08}` }}>
                    <span style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>{k}</span>
                    <span style={{ fontFamily: FONT.sans, fontSize: 15, color: C.ink }}>{v}</span>
                    <span style={{ fontFamily: FONT.sans, fontSize: 13, color: C.tealDeep, textAlign: 'right' as 'right' }}>Edit</span>
                  </div>
                ))}
                <div style={{ marginTop: 14, padding: 18, background: C.bone, border: `1px solid ${C.ink08}` }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ACCENT, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Sparkle size={12} /> CLYNE AI SUMMARY FOR DR. CHEN
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink, marginTop: 10, lineHeight: 1.55 }}>
                    "Patient is a <b>good candidate for Foundayo 3mg start</b>. BMI 28.6, metabolic history clean, prior diet attempts successful.
                    Recommend slower than standard titration given previous GI sensitivity noted in Q9."
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI hint */}
          {step.ai && (
            <div style={{
              marginTop: 22, padding: '14px 18px', background: C.bone, border: `1px solid ${C.ink08}`,
              display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <Sparkle size={16} style={{ color: ACCENT, flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontFamily: FONT.sans, fontSize: 13, color: C.ink80, lineHeight: 1.5 }}>
                {step.ai}
              </div>
            </div>
          )}

          {/* Nav */}
          <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={prev} disabled={stepIdx === 0} style={{
              padding: '10px 14px', border: 'none', background: 'transparent',
              color: stepIdx === 0 ? C.ink40 : C.ink60,
              fontFamily: FONT.sans, fontSize: 14, cursor: stepIdx === 0 ? 'default' : 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              <ChevronLeft size={14} /> Back
            </button>
            <button onClick={next} style={{
              padding: '14px 22px', border: 'none', background: C.ink, color: C.paper,
              fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 10,
            }}>
              {stepIdx === STEPS.length - 1 ? 'Submit to Dr. Chen' : 'Continue'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
