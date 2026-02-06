import type { AttendeeBreakdown } from '../engine';

interface BreakdownTableProps {
  breakdown: AttendeeBreakdown[];
  totalCost: number;
  costPerMinute: number;
}

export function BreakdownTable({ breakdown, totalCost, costPerMinute }: BreakdownTableProps) {
  return (
    <div className="rounded-xl p-6 border border-gray-200 bg-white shadow-sm">
      <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-4">Cost Breakdown</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-xs uppercase tracking-widest text-gray-500 font-semibold">
                Role
              </th>
              <th className="text-right py-3 px-2 text-xs uppercase tracking-widest text-gray-500 font-semibold">
                Rate (£/hr)
              </th>
              <th className="text-right py-3 px-2 text-xs uppercase tracking-widest text-gray-500 font-semibold">
                Cost
              </th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((item, index) => (
              <tr
                key={item.attendee.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-2 text-gray-700">
                  {item.attendee.role || `Attendee ${index + 1}`}
                </td>
                <td className="py-3 px-2 text-right font-mono text-gray-600">
                  £{item.attendee.hourlyRate.toFixed(0)}
                </td>
                <td className="py-3 px-2 text-right font-mono text-gray-900 font-semibold">
                  £{item.cost.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-300">
              <td className="py-3 px-2 text-gray-900 font-bold">Total</td>
              <td></td>
              <td className="py-3 px-2 text-right font-mono text-gray-900 font-bold text-lg">
                £{totalCost.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="text-sm text-gray-500 mt-4 text-center">
        £{costPerMinute.toFixed(2)} per minute
      </p>
    </div>
  );
}
