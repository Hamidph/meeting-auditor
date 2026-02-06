# Meeting Auditor

A meeting cost calculator that judges whether meetings should exist. Instead of just showing cost, it **scores meetings 0-10** based on agenda analysis and tells you if they're justified.

Built because I got tired of sitting in meetings that could've been an email.

---

## Quick Start

```bash
cd meeting-auditor
npm install
npm run dev
```

Visit http://localhost:5173

---

## Features

- **Cost Calculator** — real cost of a meeting based on attendee rates and duration
- **Justification Scoring** — deterministic 0-10 score using keyword heuristics (no LLM needed)
- **Guilt Trip Comparisons** — "this meeting costs 47 coffees"
- **Optimization Suggestions** — actionable ways to cut meeting costs
- **AI Chat Mode** — natural language meeting analysis powered by OpenAI
- **Calendar Integration** — MCP-based Google Calendar connection (mock data included for demo)
- **Configurable Rates** — set default hourly rates per role, persisted in localStorage

---

## How Scoring Works

Starts at 5/10, then adjusts based on agenda keywords:

| Category | Keywords | Impact |
|----------|----------|--------|
| High Value | decision, strategy, planning, review, approve | +2 |
| Medium Value | discuss, brainstorm, workshop, design, solve | +1 |
| Low Value | status, update, sync, standup, check-in | -2 |
| Weak | quick, brief, touch base, fyi | -1 |

Structural penalties: cost > £500 (-1), attendees > 8 (-1). Clamped to 0-10.

---

## AI Chat Mode

Set `VITE_OPENAI_API_KEY` in a `.env` file to enable the AI chat. It uses OpenAI function calling to extract meeting details from natural language and run them through the same scoring engine.

```bash
cp .env.example .env
# add your OpenAI API key
```

---

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- OpenAI SDK (for chat mode)
- MCP SDK (for calendar integration)

---

## Architecture

The scoring engine is pure TypeScript with zero React dependencies — same input always produces the same output. UI is a thin layer on top.

```
src/
├── engine/           # Pure functions, no side effects
│   ├── types.ts
│   ├── constants.ts
│   ├── calculate.ts
│   ├── analyze.ts
│   ├── optimize.ts
│   └── index.ts
├── components/
├── hooks/
├── services/
└── App.tsx
```

---

## Future Ideas

- Real Google Calendar integration via MCP server
- Team-level analytics (aggregate meeting costs per week/month)
- Slack bot for pre-meeting audits
- Export reports as PDF
- Meeting culture score for organizations
