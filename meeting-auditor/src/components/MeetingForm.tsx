import type { DurationMinutes } from '../engine';

interface MeetingFormProps {
  durationMinutes: DurationMinutes;
  agenda: string;
  onDurationChange: (minutes: DurationMinutes) => void;
  onAgendaChange: (text: string) => void;
}

const DURATION_OPTIONS: DurationMinutes[] = [15, 30, 45, 60, 90, 120];

const AGENDA_TEMPLATES = [
  'Decide on Q1 roadmap priorities',
  'Review and approve budget allocation',
  'Brainstorm solutions for customer feedback',
  'Plan sprint goals and deliverables',
  'Discuss product strategy and vision',
  'Quick status update and sync',
  'Weekly team standup',
  'Review project progress',
];

export function MeetingForm({
  durationMinutes,
  agenda,
  onDurationChange,
  onAgendaChange,
}: MeetingFormProps) {
  const maxLength = 200;
  const remaining = maxLength - agenda.length;

  const addTemplate = (template: string) => {
    const newAgenda = agenda ? `${agenda}. ${template}` : template;
    if (newAgenda.length <= maxLength) {
      onAgendaChange(newAgenda);
    }
  };

  return (
    <div className="rounded-xl p-6 border border-gray-200 bg-white shadow-sm space-y-6">
      <div>
        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
          Duration
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {DURATION_OPTIONS.map((minutes) => (
            <button
              key={minutes}
              onClick={() => onDurationChange(minutes)}
              className={`rounded-lg py-3 px-4 font-semibold transition-all ${
                durationMinutes === minutes
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {minutes}m
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="agenda"
          className="block text-xs uppercase tracking-widest text-gray-500 mb-2"
        >
          Meeting Agenda
        </label>
        <textarea
          id="agenda"
          value={agenda}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              onAgendaChange(e.target.value);
            }
          }}
          placeholder="What's the purpose? e.g., Decide on Q1 roadmap priorities"
          rows={3}
          className="w-full rounded-lg py-3 px-4 bg-gray-50 border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-900 transition-colors resize-none"
        />
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">Quick add:</p>
            <span className={`text-xs font-mono ${remaining < 20 ? 'text-amber-500' : 'text-gray-500'}`}>
              {remaining}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {AGENDA_TEMPLATES.map((template, index) => (
              <button
                key={index}
                onClick={() => addTemplate(template)}
                className="text-xs px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors border border-indigo-200"
              >
                + {template}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
