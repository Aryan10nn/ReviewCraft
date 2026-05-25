# ReviewCraft — Full Detailed Prompt (No API Version)

## Project Overview

Build a modern, responsive single-page web application called **"ReviewCraft"** that allows users to input keywords describing real issues and generates 50 unique, human-sounding review variations using a smart JavaScript template engine. No backend, no API, no API keys — everything runs purely in the browser. The app is primarily aimed at helping people write honest Google Reviews without sounding repetitive or coordinated.

---

## Tech Stack

- **Frontend:** React (functional components, hooks)
- **Styling:** Tailwind CSS
- **Review Generation:** Pure JavaScript template engine (built from scratch)
- **State Management:** React `useState` only
- **Clipboard:** Native browser Clipboard API
- **Icons:** Lucide React
- **Fonts:** Inter (Google Fonts)
- **No backend, no API, no external dependencies beyond above**

---

## App Structure & Sections

### 1. Landing / Hero Section

- App name **"ReviewCraft"** with a tagline: *"Turn your real experience into 50 unique reviews — instantly."*
- Short one-liner explaining what the app does
- A single **"Start Generating"** CTA button that smoothly scrolls down to the generator section
- Clean, minimal dark design — no clutter, no distractions

---

### 2. Review Generator Section (Main Feature)

#### Input Panel

- **Keywords Input Box** — Large textarea where the user types comma-separated keywords or short phrases describing the issue
  - Placeholder example: *"broken smith machine, low grade treadmill, owner neglecting gym, curl machine not working"*
  - Live character counter shown below (max 500 characters)
- **Business / Place Name Field** — Optional text input that gets injected into some reviews naturally
  - Placeholder: *"e.g. PowerFit Gym, Bengaluru"*
- **Review Tone Selector** — Pill-style toggle buttons with 5 options:
  - 😤 Frustrated
  - 😐 Neutral / Matter-of-fact
  - 😔 Disappointed
  - 🔥 Strongly Critical
  - ⚠️ Warning Others
- **Review Length Selector** — Three radio button style options:
  - Short (1–2 sentences)
  - Medium (3–4 sentences)
  - Long (5–6 sentences)
- **Number of Reviews Slider** — Default **50**, min 10, max 50, step 5 with live number display
- **Generate Reviews Button** — Large, prominent CTA
  - Shows a loading spinner with text *"Crafting your reviews…"* for a brief simulated delay (800ms) to feel natural
  - Disabled while generating to prevent double clicks

---

### 3. Generated Reviews Panel

- Displays all generated reviews in a **scrollable card grid** (2 columns on desktop, 1 column on mobile)
- Each review card contains:
  - **Review text** — fully rendered and readable
  - **Copy button** (clipboard icon + "Copy" label) — copies that specific review to clipboard
  - On copy: button turns green with ✅ *"Copied!"* for 2 seconds then resets back
  - **Tone badge** — small pill tag showing the sub-tone of that review (e.g. "Frustrated", "Strongly Critical", "Warning")
  - **Character count** — shown subtly at the bottom right of each card
- **Top action bar** above the grid containing:
  - Total count label: *"50 reviews generated"*
  - **"Copy All"** button — copies all reviews as a numbered list to clipboard
  - **"Regenerate"** button — re-runs generation with same inputs producing fresh variations
  - **"Clear All"** button — wipes results and resets the panel
- Auto-scroll to results panel after generation completes

---

### 4. How It Works Section

Three-step visual explainer placed below the generator:

1. 🔑 **Enter Keywords** — Describe the real issue in a few short words or phrases
2. ⚡ **Generate** — Our engine creates 50 unique, human-sounding reviews instantly
3. 📋 **Copy & Post** — Pick any review, copy it, paste directly into Google Maps

---

### 5. Footer

- App name + tagline: *"Built for honest voices."*
- Clean and minimal — no unnecessary links or clutter

---

## Core JavaScript Template Engine Logic

This is the heart of the app. Built entirely in vanilla JavaScript inside a utility file `reviewEngine.js`.

### Step 1 — Keyword Parsing

- Split the user's input by commas
- Trim whitespace from each keyword
- Store as an array: `["broken smith machine", "low grade treadmill", "owner neglecting gym"]`

### Step 2 — Template Bank

Build a large bank of sentence templates organized into categories:

**Opening sentences (how the review starts):**

- Experience-based: *"I've been a member at [place] for a while now and things have gone really downhill."*
- Warning-based: *"If you're thinking of joining [place], please read this first."*
- Emotion-based: *"Honestly really disappointed with [place]."*
- Question-based: *"How does a gym stay open with [keyword] being completely ignored?"*
- Direct-based: *"The [keyword] at [place] has been broken for weeks."*
- Time-based: *"It's been months and [keyword] is still not fixed at [place]."*
- Comparison-based: *"Used to love this gym but [keyword] ruined it for me."*
- Community-based: *"Multiple members have complained about [keyword] and nothing changes."*

**Middle / body sentences:**

- *"The [keyword] is either broken or barely functioning on most days."*
- *"Every time I come in, [keyword] is the same problem — no improvement."*
- *"I've personally told the staff about [keyword] multiple times."*
- *"It's not just one issue — [keyword] and [keyword2] are both problems."*
- *"Management clearly doesn't prioritize fixing [keyword]."*
- *"You pay good money and still have to deal with [keyword] not working."*
- *"Other gyms in the area don't have this problem with [keyword]."*
- *"What's most frustrating is that [keyword] has been reported and ignored."*

**Closing sentences:**

- *"Would not recommend until these issues are actually fixed."*
- *"Save your money and find a gym that actually maintains its equipment."*
- *"Hoping management takes this seriously before more members leave."*
- *"One star until [keyword] is properly replaced, not just patched up."*
- *"This review reflects the experience of multiple members, not just mine."*
- *"Do better. Your members deserve working equipment."*
- *"Still waiting for real action, not temporary fixes."*
- *"I'll update this review when things genuinely improve."*

### Step 3 — Variation Engine

For each of the 50 reviews, the engine must:

- **Randomly pick an opening template** from the opening bank
- **Randomly pick 1–3 body sentence templates** depending on length preference:
  - Short = 0 body sentences
  - Medium = 1–2 body sentences
  - Long = 2–3 body sentences
- **Randomly pick a closing template**
- **Inject keywords** into `[keyword]` and `[keyword2]` placeholders — rotate through keywords so not all reviews use the same ones
- **Inject business name** into `[place]` if provided, otherwise replace with generic terms like *"this gym"*, *"this place"*, *"the facility"* — rotated randomly
- **Apply tone modifiers** — each tone has a word/phrase bank that gets naturally inserted:
  - Frustrated → *"honestly", "fed up", "unbelievable", "again and again"*
  - Disappointed → *"expected better", "let down", "unfortunately", "sad to say"*
  - Strongly Critical → *"completely unacceptable", "disgraceful", "zero accountability"*
  - Warning → *"beware", "think twice", "fair warning", "heads up"*
  - Neutral → no strong modifiers, plain factual language
- **Vary sentence starters** — never start two consecutive reviews with the same word
- **Vary punctuation style** — some reviews use ellipsis, some use em-dash, some plain periods
- **Vary formality** — some reviews use contractions (*"don't", "it's", "they've"*), some don't

### Step 4 — Deduplication Check

- After generating all reviews, run a simple similarity check
- If any two reviews are more than 80% identical (simple character comparison), regenerate one of them
- Ensure all 50 reviews are meaningfully different from each other

### Step 5 — Output Structure

Each generated review is a JavaScript object:

```js
{
  id: 1,
  review: "Full review text here...",
  tone: "Frustrated",
  charCount: 187
}
```

Stored in a React state array and rendered into the cards.

---

## UI/UX Design Guidelines

### Theme

- **Dark mode by default**
- Background: `#0f0f0f` (near black)
- Card background: `#1a1a1a`
- Accent color: **Vibrant orange** `#f97316` — used for buttons, highlights, badges
- Secondary accent: Subtle grey `#374151` for borders and inactive states
- Text: `#f9fafb` (near white) for headings, `#9ca3af` (grey) for subtitles and meta

### Typography

- Font: **Inter** loaded from Google Fonts
- Hero heading: `4xl` bold
- Section headings: `2xl` semibold
- Card text: `sm` regular with `1.6` line height for readability
- Meta text (char count, tone badge): `xs` muted grey

### Animations & Interactions

- Review cards fade in with a staggered animation — each card appears slightly after the previous one (50ms delay per card)
- Skeleton loading cards pulse while the 800ms generation delay runs
- Buttons have subtle scale-up + glow on hover
- Copy button has a smooth color transition to green on success
- Smooth scroll to results after generation
- Toast notification appears bottom-right on copy success: *"Review copied to clipboard!"*

### Responsiveness

- Desktop: 2-column card grid, input panel full width
- Tablet: 2-column grid, slightly compressed inputs
- Mobile: Single column, all inputs stacked, generate button sticky at bottom of screen

---

## File Structure

```
/src
  /components
    Hero.jsx
    GeneratorForm.jsx
    ReviewCard.jsx
    ReviewGrid.jsx
    HowItWorks.jsx
    Footer.jsx
    Toast.jsx
    SkeletonCard.jsx
  /utils
    reviewEngine.js       ← core template + variation logic
    templateBank.js       ← all sentence templates organized by type
    toneModifiers.js      ← tone word banks
  App.jsx
  index.css
```

---

## Validations & Edge Cases

- Keywords field empty → inline error: *"Please enter at least one keyword to generate reviews"*
- Keywords field exceeds 500 characters → show character count in red, disable generate button
- If fewer than 50 unique reviews can be generated (very short keyword list) → fill remaining slots by re-running engine with more randomness
- Regenerate always produces a fresh set — never the exact same output twice
- Business name field left blank → all `[place]` placeholders replaced with natural generic alternatives rotated randomly

---

## Optional Enhancements (Nice to Have — Build After Core)

- **Star Rating Selector** — 1 to 3 stars that influences the closing sentence tone
- **Save to History** — store last 3 generated sets in `localStorage`
- **Platform Selector** — subtle phrasing shifts for Google Maps vs Zomato vs others
- **Export as TXT** — download all 50 reviews as a `.txt` file

---

*This is the complete project prompt for ReviewCraft — pure React + JavaScript, zero external AI API, zero backend.*
