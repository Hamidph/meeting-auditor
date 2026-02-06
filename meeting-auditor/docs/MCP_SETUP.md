# MCP Calendar Integration

## How It Works

1. User asks: "check my meetings"
2. AI calls `fetch_calendar_meetings` tool
3. Calendar events are fetched and presented
4. User selects a meeting to audit

Currently uses mock data in `src/services/mcp-client.ts`. To connect a real calendar, set up the backend proxy below.

## Backend Setup (for real calendar data)

1. Install deps: `npm install express cors @modelcontextprotocol/sdk`
2. Authorize Google Calendar: `npx @modelcontextprotocol/server-google-calendar`
3. Run: `node backend-server-template.js`
4. Set `VITE_BACKEND_URL=http://localhost:3001` in `.env`

See `backend-server-template.js` for the full server implementation and `src/services/mcp-client.ts` for the client interface.
