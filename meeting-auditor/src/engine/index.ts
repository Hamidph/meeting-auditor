import { calculate } from './calculate';
import { analyze } from './analyze';
import { optimize } from './optimize';
import type { MeetingData, Report, VerdictEmoji } from './types';

export function generateReport(data: MeetingData): Report {
  const calculation = calculate(data);
  const analysis = analyze(calculation, data.agenda);
  const optimizations = optimize(calculation, data.durationMinutes);

  const verdictEmoji: VerdictEmoji =
    analysis.score >= 7 ? '✅' : 
    analysis.score >= 5 ? '⚠️' : 
    '❌';

  const summary = {
    verdict: analysis.justified ? 'Meeting Justified' : 'Questionable Value',
    verdictEmoji,
    totalCost: `£${calculation.totalCost.toFixed(2)}`,
    score: `${analysis.score}/10`,
    bestSaving: optimizations.length > 0 ? `£${optimizations[0].savings.toFixed(2)}` : '£0.00',
  };

  return {
    calculation,
    analysis,
    optimizations,
    summary,
  };
}

export { calculate } from './calculate';
export { analyze } from './analyze';
export { optimize } from './optimize';
export * from './types';
export * from './constants';
