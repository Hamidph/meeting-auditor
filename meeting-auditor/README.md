# Meeting Auditor

A React + TypeScript app that calculates meeting costs and judges whether meetings should exist.

---

## The Idea

Most meeting cost calculators just show a number. This one **scores meetings 0-10** based on agenda analysis and tells you whether the meeting is justified, along with actionable ways to reduce cost.

The scoring engine is pure TypeScript — no LLM, no API calls, fully deterministic. Same input always gives the same output.

**Scoring at a glance:**
```
Base: 5/10
+2: decision, strategy, planning, approve
+1: discuss, brainstorm, review, design
-2: status, sync, update, standup
-1: quick, brief, fyi
-1: cost > £500
-1: > 8 attendees

Justified: score >= 5
```

---

## Install & Run

```bash
npm install
npm run dev
```

Visit http://localhost:5173

### AI Chat (optional)

Create a `.env` file:
```
VITE_OPENAI_API_KEY=your_key_here
```

The AI mode lets you describe meetings in natural language and get the same analysis. It uses OpenAI function calling to extract details and run them through the scoring engine.

---

## Features

**Manual Mode**
- Add attendees with roles and hourly rates
- Pick duration, write an agenda
- Get instant cost breakdown, score, comparisons, and optimization tips

**AI Chat Mode**
- Natural language input ("We have a 60-min planning meeting with 3 senior devs")
- Calendar integration via MCP (mock data included, ready for real backend)
- Uses your configured role rates

**Settings**
- Configure default hourly rates per role
- Add custom roles
- Persisted in localStorage

---

## Architecture

```
src/
├── engine/       # Pure TS — no React, no side effects
├── components/   # React UI
├── hooks/        # State management
└── services/     # OpenAI + MCP calendar
```

The engine is framework-agnostic. You could plug it into a CLI, a Slack bot, or an automation pipeline without touching React.

---

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- OpenAI SDK (optional, for chat mode)
- MCP SDK (for calendar integration)
