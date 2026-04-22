import { C, FONT } from '@/lib/tokens';

export type ChatMessage = {
  role: 'user' | 'ai';
  text: string;
  citations?: string[];
  actions?: ToolAction[];
  follow?: string[];
  preview?: string;
};

export type ToolAction =
  | { type: 'product'; tag: string; name: string; desc: string; price: string; url: string }
  | { type: 'nav'; label: string; url: string }
  | { type: 'calc'; label: string }
  | { type: 'labs'; label: string }
  | { type: 'plan'; label: string };

export function replyFor(text: string): ChatMessage {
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
      follow: ['Pill vs injection', 'See trial data', "What's covered by insurance?"],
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
      text: 'For androgenetic hair loss, the evidence-based first-line is topical minoxidil + oral finasteride (men) or topical minoxidil + spironolactone (women). I can route you to the hair intake — it\'s about 4 minutes and branches based on your answers.',
      actions: [{ type: 'nav', label: 'Hair restoration intake (v2)', url: '/intake/hair-new' }],
      follow: ['Minoxidil vs fin', 'Side effects?', 'Do oral pills work faster?'],
      preview: '/intake/hair-new',
    };
  }
  if (t.includes('compare') || t.includes('vs') || t.includes('lilly') || t.includes('hims') || t.includes('ro')) {
    return {
      role: 'ai',
      text: 'Honest take: for oral GLP-1 pills, Clyne is the only platform offering a full titration plan reviewed by a physician within 2 hours. LillyDirect only carries branded Zepbound/Mounjaro injectables. Ro is injection-first. Hims added GLP-1 in 2024 but routes all oral prescriptions through partner pharmacies without an AI concierge.',
      actions: [{ type: 'nav', label: 'See full comparison', url: '/glp-1' }],
      follow: ['Pricing side-by-side', 'Switch from Ro', 'Why Clyne is different'],
      preview: '/glp-1',
    };
  }
  if (t.includes('side') || t.includes('effect') || t.includes('nausea')) {
    return {
      role: 'ai',
      text: 'Most common GLP-1 side effects are GI: nausea (44%), diarrhea (30%), constipation (24%). They peak in the first 2 weeks of each new dose and usually resolve. Slower titration and smaller meals reduce them significantly. If nausea persists past week 3, we pause escalation and reassess.',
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
    text: 'Got it. Let me ask a couple follow-ups so I route you right: are you mostly focused on weight, hair, energy, sleep, or something else?',
    follow: ['Weight loss', 'Hair', 'Energy & longevity', 'Sexual wellness'],
  };
}
