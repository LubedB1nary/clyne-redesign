# Clyne Health — Site & Product Brief

> A page-by-page tour of every route on **clyne.health** — what each page does, every modal and pop-up, the AI concierge with its split-screen preview, the patient dashboard, and the internal admin and content tools.

**Stack:** Next.js 16 · App Router · Tailwind v4 · Clerk · Prisma · Sanity · Stripe
**Source of truth:** generated from the live codebase

---

## Contents

### Marketing & storefront
- [Homepage `/`](#2--homepage--)
- [GLP-1 hub `/glp-1`](#41-glp-1-hub)
- [Membership & pricing `/membership`, `/pricing`](#8--content--static-pages)
- [Treatment categories `/categories/[slug]`](#42-treatment-categories)
- [Collections `/collections/[slug]`](#43-collections)
- [Product detail `/products/[slug]`](#44-product-detail)
- [Tools landing `/tools`](#51-tools-landing)
- [Tools detail `/tools/[slug]`](#52-platform-feature-pages)
- [Brand guidelines `/brand`](#8--content--static-pages)

### AI surfaces
- [Clyne AI Chat — split-screen `/chat`](#31-clyne-ai-chat--split-screen)
- [Hero AI search (homepage)](#32-hero-ai-search)
- [Semantic search modal (header)](#33-semantic-search-modal)
- [Treatment-aware chat (dashboard demo)](#34-treatment-aware-chat-dashboard-demo)
- [AI Insights & Symptom Radar (dashboard cards)](#35-ai-insights--symptom-radar-dashboard-cards)

### Patient experience
- [Universal intake `/intake/[categorySlug]`](#61-universal-intake)
- [Hair-restoration v2 `/intake/hair-new`](#62-hair-restoration-v2)
- [Auth gate inside intake](#auth-gate-mid-flow)
- [Patient dashboard `/dashboard`](#7--patient-dashboard)
- [Demo dashboards — dark & light `/tools/demo`, `/tools/demo/light`](#53-demo-dashboards)
- [Order success `/order-success`](#8--content--static-pages)

### Content & static
- [Blog `/blog`, `/blog/[slug]`, `/blog/category/[categorySlug]`](#8--content--static-pages)
- [Guides `/guides`, `/guides/[slug]`](#8--content--static-pages)
- [About / FAQ / Contact](#8--content--static-pages)
- [Consultation `/consultation`](#8--content--static-pages)
- [Foothills consult sandbox `/foothils-consult`](#8--content--static-pages)
- [Privacy / Terms / Health Data Notice](#8--content--static-pages)

### Modals, sheets & pop-ups
- See the full table → [Modal & pop-up catalog](#10--modal--pop-up-catalog)

### Internal tools
- [Admin dashboard `/admin`](#9--admin--internal-tools)
- [Sanity Studio `/studio`](#9--admin--internal-tools)
- [Content dashboard `/content-dashboard`](#9--admin--internal-tools)
- [Unauthorized pages](#9--admin--internal-tools)

---

## 1 — Global chrome (every page)

### Announcement bar
A teal gradient utility bar sits above the header on every public page. It promotes the new GLP-1 weight-loss pills with a "New" badge, the Eli Lilly and Novo Nordisk logos, a starting price of **$149/mo**, and a white pill-shaped "Learn more" CTA that routes to `/glp-1`. The bar collapses to zero height once the user scrolls past 20px so the header keeps a tight footprint.

### Header
Sticky white header with backdrop blur. **Left:** the Clyne wordmark logo. **Center:** desktop nav with four links — Treatments, How It Works, Pricing, FAQ. The active route gets a soft teal pill background. **Right cluster (desktop):** **"Ask AI"** button (teal) → `/chat`, search icon → semantic search modal, cart icon with a live badge counter, Clerk user button (or a sign-in icon when signed out), and a primary **Get Started** CTA → `/intake/weight-loss`. On mobile, those collapse into a search field + hamburger that opens a full-screen menu.

#### Mobile menu (sheet)
Slides in from the right as a full-viewport sheet. Contains the search trigger, the four primary nav items, then a "Browse by Category" section with Weight Loss, Hair, Sexual Wellness and Longevity (each with subtitle). Closes with a primary **Start Free Visit** CTA and a secondary outlined **Ask Clyne AI** CTA.

### Footer
Dark gradient (`#0A0A0A → #141428`) with an **animated particle canvas** that reacts to cursor proximity. Contains the wordmark, an email capture, three column-grouped nav (Treatments, Company, Support), social icons (Facebook, Instagram, LinkedIn, TikTok, X), and a legal strip with HIPAA / FSA / HSA badges and links to Privacy, Terms and the Health Data Notice.

### Cart sidebar (drawer)
Right-anchored drawer powered by Headless UI `Dialog`/`Transition` and `CartContext`. Lists every line item with thumbnail, selected variant pills, quantity stepper (±, trash) and per-line subtotal. Footer shows totals, a Stripe checkout button (loads `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`) and a "Continue shopping" link. Empty state shows a shopping-bag illustration.

---

## 2 — Homepage  /

> `/` — the marketing landing page

Server component (`app/(user)/page.tsx`) that pre-fetches categories and the "medication trust" product list, then hydrates `HeroSection` followed by a chain of lazy-loaded sections via `ClientLazy`. Each section is wrapped in `LazySection` with a min-height to prevent layout shift, and a `MedicalBusiness` JSON-LD block is injected for SEO.

### Section-by-section

- **Hero** — Large H1 with Clyne value prop, an AI-style search input with **rotating placeholders** (e.g. "Do you carry Foundayo?", "What's the cheapest GLP-1 option?"), a row of quick-link chips (Weight Loss, GLP-1 Pills, Pricing, Hair, Sexual Wellness) and a horizontal trust marquee (Same-Day Prescriptions, Free Shipping, 24/7 Provider Access, HSA & FSA, HIPAA, etc.). Submitting the search routes to `/chat?q=…`.
- **Treatment cards (Comeback)** — Grid of category cards generated from the categories fetched on the server — each links to `/categories/[slug]`.
- **Personalized Treatments (WeightLossSpotlight)** — Immersive frosted-glass section with a centered photo, floating glass cards and a category drill-down for the weight-loss spotlight.
- **Oral GLP-1 Showcase** — Bento product grid pitching the new oral GLP-1 medications (Foundayo / Wegovy Pill / compounded oral semaglutide) as the headline launch.
- **Made-To-Work BMI calculator** — Inline, no-signup BMI input that previews expected weight-loss results and pushes the visitor toward the GLP-1 funnel.
- **Longevity Showcase** — Dark gradient block highlighting NAD+ / longevity products with the navy/blue category palette.
- **How It Works (BestLifeToday)** — Four-step explainer: Quiz → Provider Review → Pharmacy → Doorstep.
- **Success Stories** — Auto-scrolling testimonial cards (two rows, opposite directions, Framer Motion). White cards on light bg.
- **Medication Trust** — Horizontal slider of branded GLP-1 medications (Wegovy, Zepbound, Saxenda, etc.) sourced from `getMedicationTrustProducts()`.
- **Wellness Insights (PowerInPocket)** — Phone-mockup section pitching the upcoming Clyne mobile app — dose reminders, AI messaging, etc.
- **FAQ** — Accordion-style FAQ component with the most-asked GLP-1 / weight-loss questions.

### Pop-up: Oral GLP-1 promo modal
Triggered **3.5 seconds after page load** (skipped if dismissed earlier in the session — key `clyne_oral_glp1_popup_dismissed`). Centered card with a teal gradient header, a Pill icon, copy *"GLP-1 pills are here / FDA-approved oral weight loss medication"*, three benefit checks and two CTAs: a primary "See pills" → `/glp-1` and a dismiss link. Closes when clicking the backdrop or the X.

---

## 3 — AI surfaces

### 3.1 Clyne AI Chat — split-screen
> `/chat`   (also accepts `?q=` initial query)

The AI concierge lives at `/chat` and is rendered by `ChatPage` driven by the `useChat()` hook. It is the destination for the homepage hero search and the "Ask AI" buttons in both the desktop header and the mobile menu.

**Layout.** Full-viewport (`h-dvh`) two-pane layout. **Left pane** is the chat. **Right pane** is an in-product page preview rendered in an iframe. When no preview is open, the chat takes 100% width. When a preview is open, a vertical drag handle splits the screen — the user can resize between **25% and 80%** (state lives in `splitPercent`). On mobile the right pane becomes a bottom sheet that covers most of the screen, with the chat behind it.

**Chat pane anatomy.** Top bar: 'Home' back link, "Clyne AI" label, "Close preview" button (when split is active), and a "New chat" button (clears messages and the iframe). Empty state: H2 *"How can we help?"*, sub-copy, and **six suggestion chips** that send a pre-baked prompt when tapped:

- "What GLP-1 is right for me?"
- "Pill vs injection — what's better?"
- "How much does treatment cost?"
- "How does Clyne compare to LillyDirect?"
- "What are the side effects?"
- "Do I qualify?"

Message list: user bubbles right-aligned (teal, white text), assistant messages left-aligned with a streaming caret. Markdown rendered with `react-markdown` + GFM. Bottom: rounded input with an `ArrowUp` send button and a disclaimer *"Clyne AI provides general health information, not medical advice."*

**Tool actions (in-chat cards).** Below an assistant message, the chat surfaces tool cards for any structured actions the model returned: **navigate** (open a Clyne page), **product_card** (rich product preview with image, price, CTA). Clicking a card opens that URL in the right-pane iframe rather than a new tab. The **first** such URL in any reply auto-opens the preview the first time it appears (tracked by `autoOpenedRef`). Active cards get a teal outline.

**Preview pane (iframe).** Header strip shows `clynehealth.com{path}`, an "Open in new tab" button (external-link icon) and an X to close. The iframe loads the live in-app route so users can buy / start intake without leaving the chat. On mobile the same content appears in a bottom sheet with a 40% black backdrop.

### 3.2 Hero AI search
The homepage hero search field is essentially a stylish entry point to `/chat`. It has 10 rotating placeholders (3-second interval), focus blocks rotation, and submitting routes the typed query as `?q=…` so the chat opens with the user's first message already in flight.

### 3.3 Semantic search modal
Triggered by the search icon in the header (desktop), the search field in the mobile header, or the search trigger in the mobile menu. Component: `SemanticSearchModal`.

Centered modal (with backdrop dismiss) containing a single input that hits `/api/search/semantic` with **250ms debounce**. Below the input it renders three result groups:

1. **Intent** — a one-line description of what the model thinks the user wants, plus an optional category suggestion.
2. **Products** — semantic + keyword + hybrid matches with similarity score and a match-type badge.
3. **Category browse** — related products from the matched category.

Keyboard navigation (Up/Down/Enter) and a focused indicator are wired up.

### 3.4 Treatment-aware chat (dashboard demo)
Inside the demo dashboards (`/tools/demo` and `/tools/demo/light`) a circular floating action button in the bottom-right corner opens a glass-style chat panel. The mock conversation shows Clyne AI greeting the user by name, citing their treatment-response score, and predicting an upcoming dose escalation — illustrating what the production concierge will look like once tied to live patient data.

### 3.5 AI Insights & Symptom Radar (dashboard cards)
Two dashboard cards (`SymptomRadar` and `WeeklySummary` in `AIInsights.tsx`) render AI-generated narrative summaries of the user's week and a small radar chart of symptom severity. They are surfaced under the dashboard's "Insights" tab.

---

## 4 — Treatment & category pages

### 4.1 GLP-1 hub
> `/glp-1`

A long-form, single-page marketing site dedicated to weight-loss medications. Sections include: hero with FDA-approved badging, oral GLP-1 product gallery (Foundayo™ / Wegovy® Pill / compounded oral semaglutide) with mechanism, trial results and pros, an injection vs pill comparison, dose-titration explainer, side-effect grid, pricing breakdown, "How Clyne compares to LillyDirect / NovoCare / Hims", FAQ, and a sticky bottom CTA bar that nudges users into `/intake/weight-loss`.

### 4.2 Treatment categories
> `/categories/[slug]`   (`weight-loss`, `hair`, `sexual-wellness`, `longevity`)

Server-rendered category pages backed by Prisma. Each category has a hard-coded content config in `data/category-content.ts` (`WEIGHT_LOSS_CONTENT`, `HAIR_LOSS_CONTENT`, `SEXUAL_WELLNESS_CONTENT`, `LONGEVITY_CONTENT`) defining hero, copy, badges and section order. Products from the database are merged in, with auto-generated badges (FDA-Approved, brand name, supply status, drug-name pill).

### 4.3 Collections
> `/collections/[slug]`   (e.g. `/collections/all`)

Curated product grids. Same product-card component as categories but uses the Sanity/Prisma collection definition. Used by the site footer "All products" link.

### 4.4 Product detail
> `/products/[slug]`

Built from `ProductClientPage`. Tabs: Overview, How it works, Reviews, FAQ. Modular sections include `WhyChargeHitsDifferent`, `QuickWorkSection`, `HowItWorks`, `AverageBlend`, `ClyneCharge`, `WhyChooseSection`, `ValueComparison` / `UniversalValueComparison`, `CustomerReviews`, `FaqSection`. Right-rail / sticky purchase block adds the product to the cart context (variants are tracked in the cart sidebar).

---

## 5 — Tools & platform

### 5.1 Tools landing
> `/tools`

Marketing page for the Clyne platform. Stack: `ToolsHero` (interactive particle canvas), `InteractiveTools` (free, no-signup calculators in a bento grid), `PlatformShowcase` (the 8-feature platform grid that links into `/tools/[slug]`), `DeviceIntegrations`, `MobileAppPreview`, and a closing CTA section.

#### Free tools in the bento grid
- **BMI Projector** — projects your BMI curve under different treatments.
- **Medication Checker** — ingredient & interaction lookup.
- **Calorie Calculator** — TDEE / deficit estimator.
- **Water Intake Calculator**
- **Heart Rate Zones** — Z1–Z5 based on age + resting HR.
- **Sleep Calculator** — wake-time / bedtime planner.
- **Body Fat Estimator** — Navy method + circumference.

### 5.2 Platform feature pages
> `/tools/[slug]`

Each platform feature in `lib/platformFeatures.tsx` renders via `FeatureDetailPage`. Every feature page has hero, long-form description, capabilities, use-cases, and tech-stack chips.

| Slug | Title | Status |
| --- | --- | --- |
| `ai-concierge` | AI Health Concierge | Coming Soon |
| `dose-tracker` | Smart Dose Tracker | Coming Soon |
| `health-insights` | Health Insights Engine | Coming Soon |
| `device-integrations` | Device Integrations | Coming Soon |
| `lab-dashboard` | Lab Results Dashboard | Coming Soon |
| `mobile-app` | Mobile App | In Development |
| `knowledge-library` | Knowledge Library | Live |
| `provider-portal` | Provider Portal | Live |

### 5.3 Demo dashboards
> `/tools/demo`  (dark)   ·   `/tools/demo/light`  (light)

Interactive marketing-grade prototype of the Clyne patient dashboard. Renders `DemoDashboard` on a deep-space (`#0A0A0F`) background with **ambient gradient orbs** (teal, violet, coral, navy). The light variant overrides the same cards on a warm gradient (mint → cream → lavender). Both share a sticky top bar with the Clyne wordmark, three connected-device pills (Watch / Ring / Scale), a notification bell with a coral dot and a circular avatar, plus a horizontally scrolling tab bar.

#### Tabs and the cards each one shows
- **Today** — `ReadinessGauge`, `SleepCard`, `VitalsRow`, `ActivityCard`, `MedicationChecklist`, `TreatmentProgress`.
- **Treatment** — `MedicationChecklist`, `TreatmentProgress`, `MetabolicHealth`, `ReadinessGauge`.
- **Body** — `BodyComposition`, `ActivityCard`.
- **Vitals** — `VitalsRow`, `MetabolicHealth`.
- **Nutrition** — `NutritionOverview`, `MealPlanCard`.
- **Learn** — "Treatment Library" grid linking each card to `/tools/demo/learn/[id]`.
- **Insights** — `SymptomRadar` + `WeeklySummary` (AI-generated).

#### Floating chat (FAB)
Persistent teal gradient FAB bottom-right. Opens a glass card with the "Clyne AI / Treatment-aware" header and a short scripted conversation about the user's response score. Light dashboard uses the same FAB but with the light-glass treatment so it sits on the warm background.

### 5.4 Demo learning module
> `/tools/demo/learn/[id]`

Long-form article view inside the demo dashboard. Renders one of the `learningModules` from `lib/mockHealthData` — tag, hero, body sections, key takeaway, and a "Questions to ask your provider" checklist.

---

## 6 — Intake (medical questionnaire) flows

### 6.1 Universal intake
> `/intake/[categorySlug]`

Driven by `IntakeFlow`, configured per category by an admin in `/admin/intake/[categorySlug]`. Supports single-choice, multi-select, date, BMI calculator, US-state selector (MDI states API with hard-coded fallback), free text, file upload (S3 via `/api/s3-upload`), info screens, testimonial cards, and an emoji-style answer set. Conditional logic branches on three special questions: biological sex, pregnancy status and drug allergies. Includes a **BMI qualification slide** that gates further questions for sub-threshold users.

#### Auth gate (mid-flow)
`AuthGateStep` is injected mid-intake to require Clerk sign-up / sign-in before personalized recommendations. Supports email + password, email-code verification, two-factor (email-code), and Google OAuth via `/intake/sso-callback`. State is stashed in `sessionStorage` so the flow resumes after redirect.

#### Recommendation & checkout
After the gate, `ProductsRecommendationStep` chooses the best product(s) from the category, then `ProductSelection` presents pricing options, refill cadence and the Stripe checkout. The `PaymentModal` dialog confirms the plan before triggering the Stripe session.

#### Modals & dialogs in intake
- **Exit-confirmation dialog** — Shadcn `Dialog` that warns users they will lose progress when navigating away.
- **BMI qualification slide** — full-screen step (not a modal) explaining whether the user qualifies for GLP-1 treatment.
- **Payment modal** — Stripe-launched modal in `PaymentModal.tsx`.
- **Auth dialog (Clerk)** — sign-in popover hosted by Clerk when the gate is reached.

### 6.2 Hair restoration v2
> `/intake/hair-new`   (+ `/intake/hair-new/sso-callback`)

A fully bespoke hair-restoration flow that does **not** use the universal `IntakeFlow`. Lives in `app/(user)/intake/hair-new/page.tsx` with helper `HairNewFlow`. ~25 hand-written steps with **three branches**: male hair-loss path, female hair-loss path (PCOS / pregnancy questions), and unwanted-facial-hair path (eflornithine cream).

#### Step-by-step
- Welcome → Q1 primary concern → Q2 location → Q3 duration → Q4 motivation → Q5 biological sex (branches).
- **Male path:** age, prior treatments, cross-sell concerns (ED / weight / energy / athletic), ED combo upsell, convenience preference, budget, email.
- **Female path:** pregnancy status, PCOS, email.
- **Unwanted-hair path:** location of growth, email.
- Auth gate (Clerk; supports Google OAuth round-trip).
- Personalized recommendation (DB-driven; ranks `hairProducts` by intent keywords).
- Confirm & checkout slide (or "Show me other options" → alt slide).
- Medical history (DOB, state, conditions, current meds, allergies, prior side effects, treatment-format preference).
- Upsell add-ons (ED Tadalafil, NAD+, Weight Loss free consult, biotin, ketoconazole shampoo) — items dynamically filtered by earlier answers.
- Subscription discount, photo upload (3 angles), free-consultation cross-sell.
- Confirmation slide explaining the next 4 steps (physician review → approval → pharmacy → ongoing care) and a CTA into `ProductSelection`.

---

## 7 — Patient dashboard

> `/dashboard`   (auth-gated, Clerk)

Server component that pulls the signed-in user's most recent consultation and order from Prisma to compute a **5-step status tracker** (Intake → Doctor Review → Pharmacy → Shipping → Delivered). Layout: tracker on top, then a grid containing `ActivePrescriptionCard`, `CareTeamChat`, `OrdersAndHistory`, plus small profile cards (Payment method, Shipping address, Documents).

#### Cards
- **TreatmentStatusTracker** — visual 5-step pipeline tied to consultation + order status.
- **ActivePrescriptionCard** — current prescription, dose, next refill, auto-ship toggle.
- **DoseCheckIn** — single-tap dose logging with adherence streak.
- **CareTeamChat** — secure messaging with the assigned MDI provider.
- **OrdersAndHistory** — list of past orders with statuses (`AWAITING_PAYMENT`, `PROCESSING`, `SENT_TO_PHARMACY`, `AWAITING_SHIPMENT`, `SHIPPED`, `DELIVERED`, `CANCELED`, etc.).
- **Profile mini-cards** — Payment, Address, Documents links.

---

## 8 — Content & static pages

| Route | Page | What it does |
| --- | --- | --- |
| `/about` | About | Mission, values (Personalization, Accessibility, Quality, Compassion), team / story and a CTA back to the home page. Soft cream hero (`#FBF6F0`) with the wordmark logo. |
| `/contact` | Contact | Two-column layout: contact form (name, email, message) and contact info (email, phone, hours). Cream hero. Used for support, partnerships and brand inquiries. |
| `/faq` | FAQ | Categorized accordion with the most-asked questions across treatments, billing, shipping and clinical safety. |
| `/pricing` | Pricing | Public pricing summary that complements `/membership`. Tabular comparison of per-treatment costs and add-ons. |
| `/membership` | Membership | Premium **dark** plan-detail page. Each membership benefit has its own modal (*"Your Care Team"*, etc.) with a glass UI on the dashboard background. Tier comparison, FAQ, sticky CTA. |
| `/consultation` | Consultation | Standalone page describing the consultation experience and routing into intake. |
| `/foothils-consult` | Foothills consult sandbox | Internal sandbox page that talks to `/api/foothils-products` and `/api/foothills/create-order`. Used to test direct order submission to the Foothills Pharmacy API. |
| `/blog`, `/blog/[slug]`, `/blog/category/[categorySlug]` | Blog | Magazine-style blog. Hero (top 3 posts), latest articles list (excludes "News"), condition guides (Weight Loss / Hair / Longevity). Slug page renders rich text with `RichText` + a sticky table of contents. |
| `/guides`, `/guides/[slug]` | Guides | Long-form clinical guides — same content shape as blog, separate IA. |
| `/health-data-notice` | Health Data Notice | Plain-English explanation of how Clyne handles patient health information. |
| `/privacy` | Privacy Policy | Standard privacy policy page. |
| `/terms` | Terms of Service | Standard terms-of-service page. |
| `/order-success` | Order success | Post-checkout confirmation with order ID, next-step explainer and a link into the dashboard tracker. |
| `/brand` | Brand guidelines | Public, on-site brand page that mirrors the design system: principles, logo, colors, gradients, Liquid Glass, typography, motion, components and the category color map. (See the brand-system PDF for the print version.) |

---

## 9 — Admin & internal tools

| Route | Page | What it does |
| --- | --- | --- |
| `/admin` | Admin dashboard | Server component that aggregates 30-day revenue, sales count, new customers and pending orders. Surfaces top-selling products, recent orders and a daily sales chart. Rendered by `DashboardClient` inside `DashboardLayout`. |
| `/admin/products`, `/admin/products/new`, `/admin/products/[id]` | Products CRUD | Full product catalog management — create, edit, archive products, manage variants, images (S3 + Vercel Blob), pricing, drug name, MDI mapping. |
| `/admin/categories` | Categories | Manage treatment categories displayed on storefront. |
| `/admin/blog` | Blog | Tiptap-powered blog editor (`TiptapEditor`) with category selector, hero image, SEO fields, draft/publish state. |
| `/admin/faqs` | FAQs | `FaqManager` for global and product-specific FAQs. |
| `/admin/orders` | Orders | Order management table with status transitions, pharmacy submission, tracking carrier + number entry. Includes `TestScenarios` for QA. |
| `/admin/intake/[categorySlug]` | Intake builder | Drag-and-drop / form-driven builder for category-specific intake flows. Defines questions, options, conditional logic, info screens, BMI / state selectors, file uploads. The same configs are consumed by the universal `IntakeFlow`. |
| `/admin/unauthorized` & `/unauthorized` | Unauthorized | Friendly 403 pages — admin-only attempts and signed-out attempts respectively. |
| `/studio/[[...tool]]` | Sanity Studio | Embedded Sanity Studio for content authoring (blog posts, structured CMS content). Uses `sanity.config.ts`. |
| `/content-dashboard` | Content dashboard | Password-gated client tool (`ContentDashboardClient`) for editing copy across the marketing site without redeploying. |

---

## 10 — Modal & pop-up catalog

| Surface | Trigger | Component |
| --- | --- | --- |
| Cart drawer | Cart icon · Add-to-cart actions | `CartSidebar.tsx` |
| Semantic search modal | Search icon (header + mobile) | `SemanticSearchModal.tsx` |
| Mobile nav sheet | Hamburger button | `Header.tsx` (AnimatePresence) |
| Sign-in modal | User icon when signed out | Clerk `SignInButton` (`mode="modal"`) |
| Oral GLP-1 promo pop-up | Auto, 3.5s after homepage load | `OralGLP1Popup.tsx` |
| Membership benefit modals | Click any membership feature card | `membership/page.tsx` |
| Intake exit confirmation | User clicks Back / Close mid-flow | `IntakeFlow.tsx` Dialog |
| Intake payment modal | Reaching the pricing/checkout step | `PaymentModal.tsx` |
| Chat preview pane (desktop) | Tool action card or AI navigation | `ChatPage.tsx` (split) |
| Chat preview sheet (mobile) | Same trigger, mobile breakpoint | `ChatPage.tsx` (sheet) |
| Demo dashboard chat panel | FAB bottom-right | `DemoDashboard.tsx` |
| Admin alert / confirm dialogs | Destructive admin actions | `ui/alert-dialog.tsx` |

---

## Closing notes

All routes above are served from the `(user)`, `(chat)` and `(admin)` route groups in the Next.js App Router. The chat page intentionally lives in its own group so it can opt out of the global header/footer and run as an immersive split-screen experience. Auth is handled by Clerk (modal sign-in everywhere except intake, which uses Clerk's programmatic API for the email-code + Google flows).

---

## Logos in this folder

The `logos/` subfolder contains every Clyne wordmark that ships with the app:

| File | Use |
| --- | --- |
| `logos/clyne-logo.svg` | Primary teal wordmark — vector. Use this whenever possible. |
| `logos/clyne-logo-blue.png` | Teal/blue raster wordmark — for places that need a PNG. |
| `logos/clyne-logo-white.png` | White wordmark — for dark backgrounds (used on `/brand` dark section, dashboard top bar, etc.). |
| `logos/clyne-logo-header-marketing.png` | Hi-res blob-storage wordmark used in the About-page hero. Largest raster available. |
| `logos/clyne-favicon.ico` | Browser tab favicon shipped as `app/favicon.ico`. |

> Need a different format (mono, transparent SVG inversion, app icon, social avatar)? Ping the design team — these five are the ones that exist in the codebase today.
