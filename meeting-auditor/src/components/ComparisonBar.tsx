import type { Comparisons } from '../engine';

interface ComparisonBarProps {
  comparisons: Comparisons;
}

export function ComparisonBar({ comparisons }: ComparisonBarProps) {
  const items = [
    { emoji: '☕', value: comparisons.coffees, label: 'coffees' },
    { emoji: '📺', value: comparisons.netflixMonths, label: 'months Netflix' },
    { emoji: '🍕', value: comparisons.teamLunches, label: 'team lunches' },
    { emoji: '👨‍💻', value: comparisons.juniorDevHours, label: 'h junior dev' },
  ];

  return (
    <div className="rounded-xl p-6 border border-gray-200 bg-white shadow-sm">
      <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-4">
        This Meeting Could Buy
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-lg p-4 bg-gray-50 border border-gray-200 text-center space-y-2"
          >
            <div className="text-3xl" aria-hidden="true">
              {item.emoji}
            </div>
            <div className="font-mono font-bold text-2xl text-gray-900">
              {item.value}
            </div>
            <div className="text-xs text-gray-600">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
