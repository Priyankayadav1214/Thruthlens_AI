# TruthLens AI - AI-Powered Fake News & Claim Analyzer

> **Don't Believe Everything You Read. Verify It!**
> Brand tagline: *Verify Before You Trust.*

## Introduction

TruthLens AI is a web application that helps people analyze news headlines, social media posts and viral claims. It uses the Google Gemini AI with a carefully designed system prompt (prompt engineering) to find factual claims, detect exaggerated wording and explain things in simple English. It also searches for previously published fact-checks using the Google Fact Check Tools API.

## Problem Statement

False and misleading information spreads quickly on WhatsApp, Instagram, Facebook and other platforms. Many people share posts without checking them. It is hard for ordinary users to tell genuine, misleading, false and unverified information apart. TruthLens AI makes this checking easier, faster and easier to understand.

## Objectives

1. Analyze news headlines and online claims.
2. Identify important factual statements.
3. Detect suspicious and exaggerated wording.
4. Explain potentially misleading information in simple English.
5. Search for previously published fact-checks.
6. Display relevant evidence and reliable sources.
7. Encourage users to verify information before sharing it.
8. Demonstrate practical prompt engineering.

## Key Features

- 6 pages: Home, Analyze News, How It Works, About, Analysis History, Contact / Feedback
- Claim analysis with Gemini AI (main claims, facts vs. opinions, explanation, verification tips)
- **Suspicious Wording Detector** with highlighted phrases (warning signs, not proof of falsehood)
- Three-status system: Supported (green), Contradicted (red), Unverified (amber)
- Published fact-check search (Google Fact Check Tools API), shown as third-party ratings
- History saved in Local Storage (open, delete one, clear all)
- Copy and native Share buttons
- **Demo Mode** when no API key is configured, clearly labelled
- Responsive dark "Digital Trust & AI Intelligence" theme

## Honesty Rules Built Into the Project

- The status is **Unverified** unless real fact-check evidence supports or contradicts the claim.
- The AI is told never to invent facts, statistics, quotes or URLs.
- Only URLs returned by the Fact Check API are ever shown as sources.
- The AI's own comment is labelled "AI opinion (not verification)".
- In Demo Mode, results are labelled as hand-written illustrative examples. No live AI analysis or fact-check search is pretended.
- The Contact form does not send email. It only validates input, and says so.

## Technology Stack

| Part | Technology |
|------|-----------|
| Frontend | React 18, Vite, HTML, CSS, JavaScript, Lucide icons, React Router |
| Backend | Node.js, Express.js, express-rate-limit, cors, dotenv |
| AI | Google Gemini API |
| Fact checking | Google Fact Check Tools API |
| Storage | Browser Local Storage |

## Project Architecture

```
User input -> Frontend (React) -> Backend (Express)
           -> Fact-check search (Google Fact Check Tools API)
           -> Gemini AI analysis (uses the fact-checks as its only evidence)
           -> Evidence review (status rules) -> Final result
```

```
TruthLens-AI/
├── frontend/
│   ├── public/            favicon
│   └── src/
│       ├── components/    Navbar, Footer, Logo, ScanningAnimation, StatusBadge, ResultDashboard
│       ├── pages/         Home, Analyze, HowItWorks, About, History, Contact
│       ├── services/      api.js, history.js, demoData.js
│       ├── styles/        global.css
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── routes/            analyzeRoutes.js
│   ├── controllers/       analyzeController.js
│   ├── services/          geminiService.js (contains the system prompt), factCheckService.js
│   └── server.js
├── .env.example
├── .gitignore
└── README.md
```

## Installation

You need **Node.js 18 or newer** (https://nodejs.org).

```bash
# 1. Backend
cd backend
npm install

# 2. Frontend (open a second terminal)
cd frontend
npm install
```

## API Configuration

1. Copy the example file into the backend folder:
   ```bash
   cp .env.example backend/.env
   ```
   (On Windows: copy `.env.example` to `backend\.env`.)
2. Open `backend/.env` and fill in:
   - `GEMINI_API_KEY` - create a free key at https://aistudio.google.com/apikey
   - `GOOGLE_FACT_CHECK_API_KEY` - in Google Cloud Console, enable **Fact Check Tools API** and create an API key
   - `PORT` - leave as `5000`
3. Never share or commit `backend/.env`. It is listed in `.gitignore`.

Without keys the site still runs in **Demo Mode**. Without only the Fact Check key, analysis works but fact-check search is off.

## How to Run

Open two terminals.

```bash
# Terminal 1 - backend (http://localhost:5000)
cd backend
npm start

# Terminal 2 - frontend (http://localhost:5173)
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser. The Analyze page shows a banner saying whether you are in **LIVE MODE** or **DEMO MODE**.

If you change `backend/.env`, stop the backend (Ctrl+C) and start it again.

## Prompt Engineering Explained (for your viva)

The system prompt is in `backend/services/geminiService.js`. Techniques used:

1. **Role prompting** - "You are TruthLens, a careful and neutral fact-checking assistant."
2. **Task decomposition** - the 10 analysis tasks are listed.
3. **Negative constraints** - a "must never" list (no invented facts or URLs).
4. **Grounding** - Gemini only sees real fact-checks inside `<FACT_CHECKS>` tags.
5. **Safe defaults** - "When in doubt, choose UNVERIFIED."
6. **Structured output** - strict JSON so the interface can show cards reliably.
7. **Prompt-injection defense** - text in `<USER_CLAIM>` is treated as data, not instructions.
8. **Low temperature (0.2)** - for careful, consistent answers.

## Testing Checklist

Run these yourself after setup and note the results:

- [ ] All 6 pages open from the navbar and footer
- [ ] Empty input is rejected; the character counter updates
- [ ] Sample buttons fill the text box
- [ ] Demo Mode: each sample shows a labelled DEMO result; other text is refused with a helpful message
- [ ] Live Mode: a real claim returns an analysis (needs keys)
- [ ] Fact-check results and links appear, or "No matching published fact-checks were found."
- [ ] History: saved after refresh, Open works, Delete works, Clear All works
- [ ] Copy and Share buttons work
- [ ] Contact form validation and success message
- [ ] Layout looks right on phone width (use browser DevTools device mode)

## Screenshots

Add screenshots here after running the project:

- `docs/home.png`
- `docs/analyze.png`
- `docs/result.png`
- `docs/history.png`

## Future Scope

- Check images and links, not only text
- Support Hindi and other Indian languages
- Add more fact-check sources and a news search API
- User accounts and cloud-saved history
- Browser extension for checking posts directly on social media

## Conclusion

TruthLens AI shows how prompt engineering, a safe backend and honest interface design can be combined to build a useful AI tool. It does not claim to decide what is true. It helps users slow down, see warning signs and find reliable evidence before they share.

## Disclaimer

Educational project. AI analysis can be wrong. Always verify important information with official and reliable sources.
