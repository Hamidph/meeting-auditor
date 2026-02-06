import type { MeetingData, Calculation, AttendeeBreakdown, Comparisons } from './types';
import { COMPARISON_PRICES } from './constants';

export function calculate(data: MeetingData): Calculation {
  if (data.attendees.length === 0) {
    throw new Error('Meeting must have at least one attendee');
  }

  const durationHours = data.durationMinutes / 60;

  const breakdown: AttendeeBreakdown[] = data.attendees.map((attendee) => ({
    attendee,
    cost: attendee.hourlyRate * durationHours,
  }));

  const totalCost = breakdown.reduce((sum, item) => sum + item.cost, 0);
  const costPerMinute = totalCost / data.durationMinutes;
  const costPerAttendee = totalCost / data.attendees.length;
  const totalHours = durationHours * data.attendees.length;

  const comparisons: Comparisons = {
    coffees: Math.floor(totalCost / COMPARISON_PRICES.coffee),
    netflixMonths: Math.round((totalCost / COMPARISON_PRICES.netflixMonth) * 10) / 10,
    teamLunches: Math.floor(totalCost / (COMPARISON_PRICES.teamLunchPerPerson * data.attendees.length)),
    juniorDevHours: Math.round(totalCost / COMPARISON_PRICES.juniorDevHour),
  };

  return {
    totalCost,
    costPerMinute,
    costPerAttendee,
    totalHours,
    breakdown,
    comparisons,
  };
}
