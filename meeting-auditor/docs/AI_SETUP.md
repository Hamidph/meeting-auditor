# AI Chat Setup

## OpenAI Integration

The AI chat uses OpenAI's function calling to audit meetings via natural language.

### Setup

1. Get API key from https://platform.openai.com/api-keys
2. Create `.env`:
   ```
   VITE_OPENAI_API_KEY=your_key_here
   ```
3. Restart dev server

### Features

- Natural language meeting descriptions
- Automatic data extraction
- Calendar integration via MCP
- Custom role rates from settings

### Usage

**Manual audit**:
```
"We have a 60-minute planning meeting with 3 senior developers to decide on Q1 priorities"
```

**Calendar audit**:
```
"check my meetings"
```

The AI extracts meeting data, calls the deterministic engine, and returns conversational insights.
