import type { Attendee } from '../engine';

interface AttendeeListProps {
  attendees: Attendee[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Attendee>) => void;
  getRateForRole: (role: string) => number;
}

export function AttendeeList({ attendees, onAdd, onRemove, onUpdate, getRateForRole }: AttendeeListProps) {
  const handleRoleChange = (id: string, role: string) => {
    const rate = getRateForRole(role);
    onUpdate(id, { role, hourlyRate: rate });
  };
  return (
    <div className="rounded-xl p-6 border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold tracking-tight text-gray-900">Attendees</h2>
        <button
          onClick={onAdd}
          className="rounded-lg py-2 px-4 font-semibold transition-all bg-indigo-600 hover:bg-indigo-500 text-white text-sm"
        >
          + Add Attendee
        </button>
      </div>

      <div className="space-y-2">
        {attendees.map((attendee, index) => (
          <div key={attendee.id} className="flex items-center gap-2">
            <div className="flex-1 grid grid-cols-2 gap-2">
              <input
                id={`role-${attendee.id}`}
                type="text"
                value={attendee.role}
                onChange={(e) => handleRoleChange(attendee.id, e.target.value)}
                placeholder="Role (e.g., Senior Dev)"
                list={`roles-${attendee.id}`}
                className="rounded-lg py-2 px-3 bg-gray-50 border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-gray-900 text-sm transition-colors"
              />
              <datalist id={`roles-${attendee.id}`}>
                <option value="Senior Developer" />
                <option value="Junior Developer" />
                <option value="Product Manager" />
                <option value="Designer" />
                <option value="Engineering Manager" />
                <option value="Tech Lead" />
                <option value="CTO" />
                <option value="CEO" />
                <option value="QA Engineer" />
                <option value="DevOps Engineer" />
              </datalist>
              
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">£</span>
                <input
                  id={`rate-${attendee.id}`}
                  type="number"
                  min="0"
                  step="1"
                  value={attendee.hourlyRate || ''}
                  onChange={(e) => onUpdate(attendee.id, { hourlyRate: Number(e.target.value) })}
                  placeholder="50"
                  className="w-full rounded-lg py-2 pl-7 pr-3 bg-gray-50 border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-gray-900 text-sm transition-colors font-mono"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">/hr</span>
              </div>
            </div>

            {attendees.length > 1 && (
              <button
                onClick={() => onRemove(attendee.id)}
                aria-label={`Remove ${attendee.role || `attendee ${index + 1}`}`}
                className="text-red-500 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
