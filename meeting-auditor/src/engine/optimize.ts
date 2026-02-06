import type { Calculation, Optimization, DurationMinutes } from './types';
import { OPTIMIZATION_RATES } from './constants';

export function optimize(calculation: Calculation, durationMinutes: DurationMinutes): Optimization[] {
  const optimizations: Optimization[] = [];

  if (durationMinutes > OPTIMIZATION_RATES.MIN_DURATION_FOR_REDUCTION) {
    const savings = calculation.totalCost * (OPTIMIZATION_RATES.DURATION_REDUCTION / durationMinutes);
    const newDuration = durationMinutes - OPTIMIZATION_RATES.DURATION_REDUCTION;
    
    optimizations.push({
      type: 'duration',
      description: `Reduce from ${durationMinutes}min to ${newDuration}min`,
      savings,
      newValue: newDuration,
    });
  }

  if (calculation.breakdown.length > OPTIMIZATION_RATES.MIN_ATTENDEES_FOR_REDUCTION) {
    const keepCount = Math.ceil(calculation.breakdown.length * OPTIMIZATION_RATES.ATTENDEE_KEEP_RATIO);
    const savings = calculation.totalCost * (1 - OPTIMIZATION_RATES.ATTENDEE_KEEP_RATIO);
    
    optimizations.push({
      type: 'attendees',
      description: `Keep ${keepCount} essential attendees instead of ${calculation.breakdown.length}`,
      savings,
      newValue: keepCount,
    });
  }

  const asyncSavings = calculation.totalCost * OPTIMIZATION_RATES.ASYNC_SAVINGS_RATIO;
  optimizations.push({
    type: 'async',
    description: 'Send pre-read 24h early, focus meeting on decisions only',
    savings: asyncSavings,
  });

  return optimizations.sort((a, b) => b.savings - a.savings);
}
