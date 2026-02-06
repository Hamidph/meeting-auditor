import type { Optimization } from '../engine';

interface OptimizationListProps {
  optimizations: Optimization[];
}

export function OptimizationList({ optimizations }: OptimizationListProps) {
  const totalSavings = optimizations.reduce((sum, opt) => sum + opt.savings, 0);

  const getIcon = (type: string): string => {
    switch (type) {
      case 'duration':
        return '⏱️';
      case 'attendees':
        return '👥';
      case 'async':
        return '📝';
      default:
        return '💡';
    }
  };

  return (
    <div className="rounded-xl p-6 border border-gray-200 bg-white shadow-sm">
      <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-4">Ways to Save</h2>

      <div className="space-y-3">
        {optimizations.map((opt, index) => (
          <div
            key={index}
            className="rounded-lg p-4 bg-gray-50 border-l-4 border-emerald-500 flex items-start gap-3"
          >
            <span className="text-2xl" aria-hidden="true">
              {getIcon(opt.type)}
            </span>
            <div className="flex-1">
              <p className="text-gray-700 text-sm mb-1">{opt.description}</p>
              <p className="text-emerald-600 font-mono font-semibold">
                Save £{opt.savings.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-600">Maximum Potential Savings</span>
          <span className="text-2xl font-mono font-bold text-emerald-600">
            £{totalSavings.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
