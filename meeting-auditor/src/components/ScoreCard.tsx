import { useEffect, useState } from 'react';
import type { Analysis } from '../engine';

interface ScoreCardProps {
  analysis: Analysis;
  totalCost: string;
}

export function ScoreCard({ analysis, totalCost }: ScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let current = 0;
    const target = analysis.score;
    const increment = target / 20;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setAnimatedScore(target);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [analysis.score]);

  const scoreColor =
    analysis.score >= 7
      ? 'text-emerald-500'
      : analysis.score >= 5
      ? 'text-amber-500'
      : 'text-red-500';

  const borderColor =
    analysis.score >= 7
      ? 'border-emerald-500/20'
      : analysis.score >= 5
      ? 'border-amber-500/20'
      : 'border-red-500/20';

  return (
    <div className={`rounded-xl p-8 border-2 ${borderColor} bg-white shadow-lg space-y-6`}>
      {/* Verdict */}
      <div className="text-center space-y-3">
        <div className="text-6xl" aria-hidden="true">
          {analysis.score >= 7 ? '✅' : analysis.score >= 5 ? '⚠️' : '❌'}
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          {analysis.justified ? 'Meeting Justified' : 'Questionable Value'}
        </h2>
      </div>

      {/* Score */}
      <div className="text-center" aria-live="polite">
        <div className={`text-7xl font-mono font-bold ${scoreColor} transition-colors`}>
          {animatedScore}
          <span className="text-4xl text-gray-500">/10</span>
        </div>
        <p className="text-xl text-gray-600 mt-2">Total Cost: {totalCost}</p>
      </div>

      {/* Keywords */}
      {analysis.keywords.found.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Agenda Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.keywords.found.map((keyword, index) => {
              const isPositive = keyword.includes('+');
              const isNegative = keyword.includes('-');
              const bgColor = isPositive
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : isNegative
                ? 'bg-red-50 text-red-700 border-red-200'
                : 'bg-gray-100 text-gray-600 border-gray-200';

              return (
                <span
                  key={index}
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${bgColor}`}
                >
                  {keyword}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Warnings */}
      {analysis.warnings.length > 0 && (
        <div className="rounded-lg p-4 bg-amber-500/10 border border-amber-500/20">
          <div className="flex gap-3">
            <span className="text-amber-500 text-xl" aria-hidden="true">
              ⚠️
            </span>
            <div className="flex-1 space-y-2">
              <h3 className="text-sm font-semibold text-amber-700">Warnings</h3>
              <ul className="space-y-1">
                {analysis.warnings.map((warning, index) => (
                  <li key={index} className="text-sm text-amber-800">
                    {warning}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {analysis.recommendations.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Recommendations
          </h3>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, index) => (
              <li key={index} className="flex gap-2 text-sm text-gray-600">
                <span className="text-indigo-500 mt-0.5">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
