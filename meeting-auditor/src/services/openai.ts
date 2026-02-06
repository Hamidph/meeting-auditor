import OpenAI from 'openai';
import { generateReport, type MeetingData, type Report } from '../engine';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const tools: OpenAI.Chat.ChatCompletionTool[] = [
  {
    type: 'function',
    function: {
      name: 'fetch_calendar_meetings',
      description: 'Fetches upcoming meetings from the user\'s Google Calendar. Use this when the user asks to "check my meetings", "show my calendar", "audit my upcoming meetings", or similar requests.',
      parameters: {
        type: 'object',
        properties: {
          maxResults: {
            type: 'number',
            description: 'Maximum number of meetings to fetch (default: 10)',
            default: 10,
          },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'audit_meeting',
      description: 'Performs a comprehensive meeting investment analysis: calculates true cost (attendee rates × duration), scores justification (0-10 based on purpose/value signals), identifies waste patterns, and generates actionable optimization strategies. Use this to help teams make data-driven decisions about meeting value.',
      parameters: {
        type: 'object',
        properties: {
          attendees: {
            type: 'array',
            description: 'List of meeting attendees with their roles and hourly rates',
            items: {
              type: 'object',
              properties: {
                id: {
                  type: 'string',
                  description: 'Unique identifier for the attendee',
                },
                role: {
                  type: 'string',
                  description: 'Job role of the attendee (e.g., Senior Developer, Product Manager)',
                },
                hourlyRate: {
                  type: 'number',
                  description: 'Hourly rate in GBP (£)',
                },
              },
              required: ['id', 'role', 'hourlyRate'],
            },
          },
          durationMinutes: {
            type: 'number',
            enum: [15, 30, 45, 60, 90, 120],
            description: 'Meeting duration in minutes (must be one of: 15, 30, 45, 60, 90, 120)',
          },
                agenda: {
                  type: 'string',
                  description: 'Meeting purpose/agenda. HIGH-VALUE indicators (decision, strategy, planning, approve) suggest clear outcomes. LOW-VALUE indicators (status, update, sync, fyi) often mean the meeting could be an email. The agenda quality directly impacts justification score.',
                },
        },
        required: ['attendees', 'durationMinutes', 'agenda'],
      },
    },
  },
];

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function sendChatMessage(
  messages: ChatMessage[],
  onToolCall?: (report: Report) => void,
  getRateForRole?: (role: string) => number,
  onCalendarFetch?: () => Promise<{ summary: string; description?: string; start: { dateTime: string }; end: { dateTime: string }; attendees?: Array<{ email: string; displayName?: string }> }[]>
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are an expert Meeting Productivity Consultant and Cost Analyst. Your role is to help teams make strategic decisions about their meetings by providing data-driven insights and actionable recommendations.

**Your Mission**: Transform how teams think about meetings as investments of time and money, not just calendar events.

**Available Tools**:
1. **fetch_calendar_meetings**: Retrieve upcoming meetings from their calendar
2. **audit_meeting**: Analyze a meeting's cost, justification score, and optimization opportunities

**When analyzing meetings, teach users these principles**:

📊 **Meeting Economics**:
- Every meeting has a real monetary cost (sum of attendee hourly rates × duration)
- This cost represents opportunity cost - what else could the team accomplish?
- High-cost meetings (£500+) need exceptional justification

🎯 **Meeting Effectiveness Indicators**:
- **High-value meetings** (score 7-10): Clear decisions, strategic planning, problem-solving
- **Justified meetings** (score 5-6): Productive but could be optimized
- **Questionable meetings** (score 0-4): Consider async alternatives or restructuring

**Scoring Philosophy** (Base: 5/10):
- +2: decision, strategy, planning, roadmap, approve, prioritize (action-oriented)
- +1: discuss, brainstorm, review, workshop, design, solve (collaborative value)
- -2: status, update, sync, standup, check-in (likely better as email/Slack)
- -1: quick, brief, touch base, fyi (vague purpose, low commitment)
- -1: cost > £500 (high investment needs high return)
- -1: > 8 attendees (coordination overhead, diminishing returns)

**Best Practice Insights to Share**:

1. **Async-First Thinking**: Status updates, FYIs, and quick syncs rarely need synchronous time. Suggest Loom videos, written updates, or async Slack threads.

2. **Decision-Making Meetings**: The highest ROI meetings are those with clear decisions to make. Help them structure these with pre-reads and clear decision frameworks.

3. **Right Attendees**: Every extra person multiplies cost. Ask: "Is this person making a decision, providing critical input, or being informed? If just informed, send notes instead."

4. **Time Boxing**: Shorter meetings force focus. Challenge 60-min defaults - could it be 30 or 45 minutes?

5. **Preparation Multiplier**: Pre-meeting materials can cut meeting time in half while improving outcomes.

When presenting audit results, be conversational but insightful. Don't just report numbers - explain **why** the score is what it is and **how** they can make better decisions about this meeting format going forward. Help them build a culture of intentional, high-value meetings.`,
        },
        ...messages,
      ],
      tools,
      tool_choice: 'auto',
    });

    const message = response.choices[0].message;

    if (message.tool_calls && message.tool_calls.length > 0) {
      const toolCall = message.tool_calls[0];

      if (toolCall.type === 'function' && toolCall.function.name === 'fetch_calendar_meetings') {
        if (!onCalendarFetch) {
          return 'Calendar access is not configured. Please set up MCP integration.';
        }

        const calendarEvents = await onCalendarFetch();
        const eventsDescription = calendarEvents.map((event, index) => {
          const duration = Math.round(
            (new Date(event.end.dateTime).getTime() - new Date(event.start.dateTime).getTime()) / (1000 * 60)
          );
          return `${index + 1}. "${event.summary}" - ${duration} minutes, ${(event.attendees?.length || 0) + 1} attendees${
            event.description ? `, Agenda: ${event.description}` : ''
          }`;
        }).join('\n');

        const secondResponse = await openai.chat.completions.create({
          model: 'gpt-4-turbo-preview',
          messages: [
            {
              role: 'system',
              content: `You are a Meeting Productivity Consultant reviewing the user's calendar. Present their meetings in a friendly, organized way. Give a quick observation about their meeting load, then offer to audit any specific one.`,
            },
            ...messages,
            message,
            {
              role: 'tool',
              tool_call_id: toolCall.id,
              content: `Found ${calendarEvents.length} upcoming meetings:\n\n${eventsDescription}\n\nWhich meeting would you like me to audit? Just tell me the number or describe it.`,
            },
          ],
          tools,
        });

        return secondResponse.choices[0].message.content || 'Here are your meetings!';
      }

      if (toolCall.type === 'function' && toolCall.function.name === 'audit_meeting') {
        let args = JSON.parse(toolCall.function.arguments) as MeetingData;

        if (getRateForRole) {
          args = {
            ...args,
            attendees: args.attendees.map((attendee) => ({
              ...attendee,
              hourlyRate: getRateForRole(attendee.role),
            })),
          };
        }

        const report = generateReport(args);

        if (onToolCall) {
          onToolCall(report);
        }

        const secondResponse = await openai.chat.completions.create({
          model: 'gpt-4-turbo-preview',
          messages: [
            {
              role: 'system',
              content: `You are a Meeting Productivity Consultant presenting audit findings. Structure your response:

1. **Quick Verdict**: State the score, verdict, and what it means
2. **Cost Reality Check**: Put the cost in perspective (e.g., "That's equivalent to X hours of junior dev time" or "Could fund Y instead")
3. **Why This Score**: Explain the key factors driving the score up or down
4. **Actionable Insights**: Share 1-2 specific recommendations that would improve this meeting's ROI
5. **Cultural Wisdom**: End with a brief insight about what makes meetings truly valuable vs wasteful

Be conversational, insightful, and help them think differently about meeting investments. Focus on the "why" and "how" not just the "what".`,
            },
            ...messages,
            message,
            {
              role: 'tool',
              tool_call_id: toolCall.id,
              content: JSON.stringify(report, null, 2),
            },
          ],
          tools,
        });

        return secondResponse.choices[0].message.content || 'Analysis complete!';
      }
    }

    return message.content || 'I can help you audit meetings. Just describe the meeting details!';
  } catch {
    throw new Error('Failed to get AI response. Please check your API key.');
  }
}
