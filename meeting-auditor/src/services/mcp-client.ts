export interface CalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime: string;
  };
  end: {
    dateTime: string;
  };
  attendees?: Array<{
    email: string;
    displayName?: string;
  }>;
  organizer: {
    email: string;
    displayName?: string;
  };
}

// TODO: replace with real MCP server connection via backend proxy
export async function fetchCalendarMeetings(
  maxResults: number = 10,
): Promise<CalendarEvent[]> {
  // Mock data for demo — swap this out when connecting a real calendar
  const mockEvents: CalendarEvent[] = [
    {
      id: '1',
      summary: 'Q1 Planning Meeting',
      description: 'Decide on Q1 roadmap priorities and approve architecture decisions',
      start: {
        dateTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      },
      end: {
        dateTime: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
      },
      attendees: [
        { email: 'alice@company.com', displayName: 'Alice Chen (Senior Developer)' },
        { email: 'bob@company.com', displayName: 'Bob Smith (Tech Lead)' },
        { email: 'carol@company.com', displayName: 'Carol Davis (Product Manager)' },
      ],
      organizer: {
        email: 'you@company.com',
        displayName: 'You (Engineering Manager)',
      },
    },
    {
      id: '2',
      summary: 'Daily Standup',
      description: 'Quick status sync',
      start: {
        dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      },
      end: {
        dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 15 * 60 * 1000).toISOString(),
      },
      attendees: [
        { email: 'dev1@company.com', displayName: 'Developer 1' },
        { email: 'dev2@company.com', displayName: 'Developer 2' },
        { email: 'dev3@company.com', displayName: 'Developer 3' },
        { email: 'dev4@company.com', displayName: 'Developer 4' },
      ],
      organizer: {
        email: 'lead@company.com',
        displayName: 'Team Lead',
      },
    },
    {
      id: '3',
      summary: 'Sprint Review',
      description: 'Review sprint progress, discuss achievements, plan next sprint',
      start: {
        dateTime: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      },
      end: {
        dateTime: new Date(Date.now() + 48 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
      },
      attendees: [
        { email: 'senior1@company.com', displayName: 'Senior Dev 1' },
        { email: 'senior2@company.com', displayName: 'Senior Dev 2' },
        { email: 'junior1@company.com', displayName: 'Junior Dev 1' },
        { email: 'pm@company.com', displayName: 'Product Manager' },
      ],
      organizer: {
        email: 'scrum@company.com',
        displayName: 'Scrum Master',
      },
    },
  ];

  return mockEvents.slice(0, maxResults);
}

export async function fetchCalendarMeetingsProduction(
  maxResults: number = 10,
  backendUrl: string = '/api/calendar/meetings'
): Promise<CalendarEvent[]> {
  const response = await fetch(`${backendUrl}?maxResults=${maxResults}`);
  if (!response.ok) {
    throw new Error(`Calendar fetch failed: ${response.status}`);
  }
  return response.json() as Promise<CalendarEvent[]>;
}
