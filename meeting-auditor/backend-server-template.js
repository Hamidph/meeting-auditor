/**
 * MCP Backend Proxy Server
 * 
 * This Node.js server acts as a proxy between your React frontend
 * and the Google Calendar MCP server.
 * 
 * Setup:
 * 1. npm install express cors @modelcontextprotocol/sdk
 * 2. Authorize Google Calendar: npx @modelcontextprotocol/server-google-calendar
 * 3. node backend-server-template.js
 * 4. Frontend will connect to http://localhost:3001
 */

import express from 'express';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let mcpClient = null;

/**
 * Initialize MCP connection to Google Calendar server
 */
async function initMCP() {
  try {
    console.log('🔄 Initializing MCP connection to Google Calendar...');
    
    const transport = new StdioClientTransport({
      command: 'npx',
      args: ['@modelcontextprotocol/server-google-calendar'],
    });

    mcpClient = new Client({
      name: 'meeting-auditor-backend',
      version: '1.0.0',
    }, {
      capabilities: {},
    });

    await mcpClient.connect(transport);
    console.log('✅ MCP connected to Google Calendar successfully');
  } catch (error) {
    console.error('❌ Failed to initialize MCP:', error);
    throw error;
  }
}

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    mcpConnected: mcpClient !== null,
    timestamp: new Date().toISOString()
  });
});

/**
 * Fetch calendar events endpoint
 */
app.post('/api/calendar/events', async (req, res) => {
  if (!mcpClient) {
    return res.status(503).json({ 
      error: 'MCP not initialized',
      message: 'Calendar service is not connected'
    });
  }

  try {
    const { maxResults = 10 } = req.body;
    
    console.log(`📅 Fetching ${maxResults} calendar events...`);

    // Get current time for timeMin
    const now = new Date();
    const timeMin = now.toISOString();

    // Call MCP server to list events
    const response = await mcpClient.callTool({
      name: 'list_events',
      arguments: {
        calendarId: 'primary',
        maxResults,
        timeMin,
        singleEvents: true,
        orderBy: 'startTime',
      },
    });

    // Parse the response
    const responseContent = response.content;
    let events = [];

    if (Array.isArray(responseContent) && responseContent.length > 0) {
      const textContent = responseContent[0].text;
      events = JSON.parse(textContent);
    }

    console.log(`✅ Found ${events.length} events`);

    // Transform to our CalendarEvent format
    const transformedEvents = events.map(event => ({
      summary: event.summary || 'No title',
      description: event.description || '',
      start: {
        dateTime: event.start?.dateTime || event.start?.date,
      },
      end: {
        dateTime: event.end?.dateTime || event.end?.date,
      },
      attendees: event.attendees?.map(attendee => ({
        email: attendee.email,
        displayName: attendee.displayName || attendee.email.split('@')[0],
        responseStatus: attendee.responseStatus,
      })) || [],
      organizer: event.organizer ? {
        email: event.organizer.email,
        displayName: event.organizer.displayName || event.organizer.email.split('@')[0],
      } : undefined,
    }));

    res.json(transformedEvents);
  } catch (error) {
    console.error('❌ Error fetching calendar events:', error);
    res.status(500).json({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * List available calendars endpoint
 */
app.get('/api/calendar/list', async (req, res) => {
  if (!mcpClient) {
    return res.status(503).json({ error: 'MCP not initialized' });
  }

  try {
    console.log('📋 Listing calendars...');

    const response = await mcpClient.callTool({
      name: 'list_calendars',
      arguments: {},
    });

    const responseContent = response.content;
    let calendars = [];

    if (Array.isArray(responseContent) && responseContent.length > 0) {
      const textContent = responseContent[0].text;
      calendars = JSON.parse(textContent);
    }

    console.log(`✅ Found ${calendars.length} calendars`);
    res.json(calendars);
  } catch (error) {
    console.error('❌ Error listing calendars:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Start the server
 */
const PORT = process.env.PORT || 3001;

async function start() {
  try {
    // Initialize MCP connection first
    await initMCP();

    // Start Express server
    app.listen(PORT, () => {
      console.log('');
      console.log('🚀 Meeting Auditor Backend Server');
      console.log(`📍 Running on http://localhost:${PORT}`);
      console.log('');
      console.log('Available endpoints:');
      console.log(`  GET  http://localhost:${PORT}/api/health`);
      console.log(`  POST http://localhost:${PORT}/api/calendar/events`);
      console.log(`  GET  http://localhost:${PORT}/api/calendar/list`);
      console.log('');
      console.log('💡 Frontend should set: VITE_BACKEND_URL=http://localhost:3001');
      console.log('');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

start();
