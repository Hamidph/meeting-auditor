import type { Calculation, Analysis, KeywordMatch } from './types';
import { KEYWORD_SCORES, SCORE_IMPACTS, THRESHOLDS } from './constants';

export function analyze(calculation: Calculation, agenda: string): Analysis {
  const agendaLower = agenda.toLowerCase();
  let score: number = THRESHOLDS.BASE_SCORE;
  const warnings: string[] = [];
  const recommendations: string[] = [];

  const keywords: KeywordMatch = {
    found: [],
    impact: 0,
  };

  const highValueFound = KEYWORD_SCORES.HIGH_VALUE.find((kw) => agendaLower.includes(kw));
  if (highValueFound) {
    keywords.found.push(`${highValueFound} (+${SCORE_IMPACTS.HIGH_VALUE})`);
    keywords.impact += SCORE_IMPACTS.HIGH_VALUE;
    score += SCORE_IMPACTS.HIGH_VALUE;
  }

  const mediumValueFound = KEYWORD_SCORES.MEDIUM_VALUE.find((kw) => agendaLower.includes(kw));
  if (mediumValueFound) {
    keywords.found.push(`${mediumValueFound} (+${SCORE_IMPACTS.MEDIUM_VALUE})`);
    keywords.impact += SCORE_IMPACTS.MEDIUM_VALUE;
    score += SCORE_IMPACTS.MEDIUM_VALUE;
  }

  const lowValueFound = KEYWORD_SCORES.LOW_VALUE.find((kw) => agendaLower.includes(kw));
  if (lowValueFound) {
    keywords.found.push(`${lowValueFound} (${SCORE_IMPACTS.LOW_VALUE})`);
    keywords.impact += SCORE_IMPACTS.LOW_VALUE;
    score += SCORE_IMPACTS.LOW_VALUE;
    warnings.push('Appears to be a status/sync meeting — consider async alternatives');
  }

  const weakFound = KEYWORD_SCORES.WEAK.find((kw) => agendaLower.includes(kw));
  if (weakFound) {
    keywords.found.push(`${weakFound} (${SCORE_IMPACTS.WEAK})`);
    keywords.impact += SCORE_IMPACTS.WEAK;
    score += SCORE_IMPACTS.WEAK;
  }

  if (calculation.totalCost > THRESHOLDS.HIGH_COST) {
    score -= 1;
    warnings.push(`High cost meeting (£${calculation.totalCost.toFixed(2)}) — ensure value justifies expense`);
  }

  if (calculation.breakdown.length > THRESHOLDS.LARGE_MEETING) {
    score -= 1;
    warnings.push('Very large meeting — decision-making becomes difficult with this many people');
  }

  const durationMinutes = calculation.totalHours / calculation.breakdown.length * 60;
  if (durationMinutes > THRESHOLDS.LONG_MEETING) {
    warnings.push('Meeting exceeds 1 hour — attention typically drops after 45-60 minutes');
  }

  if (calculation.breakdown.length > THRESHOLDS.LARGE_MEETING_WARNING) {
    warnings.push('Large meeting — some attendees may not actively contribute');
  }

  score = Math.max(THRESHOLDS.MIN_SCORE, Math.min(THRESHOLDS.MAX_SCORE, score));
  const justified = score >= THRESHOLDS.JUSTIFIED_MIN;
  if (!justified) {
    recommendations.push('Consider if this meeting is necessary or if async communication would suffice');
  }

  if (score < 7 && !highValueFound) {
    recommendations.push('Add clear decision-making or strategic planning objectives to increase value');
  }

  if (calculation.breakdown.length > 5) {
    recommendations.push('Consider splitting into smaller focused groups or having optional attendees');
  }

  if (lowValueFound) {
    recommendations.push('Status updates are better suited for async tools (Slack, email, project boards)');
  }

  if (keywords.found.length === 0) {
    recommendations.push('Agenda lacks clear purpose — define specific outcomes or decisions needed');
  }

  return {
    justified,
    score,
    keywords,
    warnings,
    recommendations,
  };
}
