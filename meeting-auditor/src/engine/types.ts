export interface Attendee {
  id: string;
  role: string;
  hourlyRate: number;
}


export type DurationMinutes = 15 | 30 | 45 | 60 | 90 | 120;


export interface MeetingData {
  attendees: Attendee[];
  durationMinutes: DurationMinutes;
  agenda: string;
}


export interface AttendeeBreakdown {
  attendee: Attendee;
  cost: number;
}


export interface Comparisons {
  coffees: number;
  netflixMonths: number;
  teamLunches: number;
  juniorDevHours: number;
}


export interface Calculation {
  totalCost: number;
  costPerMinute: number;
  costPerAttendee: number;
  totalHours: number;
  breakdown: AttendeeBreakdown[];
  comparisons: Comparisons;
}


export interface KeywordMatch {
  found: string[];
  impact: number;
}


export interface Analysis {
  justified: boolean;
  score: number;
  keywords: KeywordMatch;
  warnings: string[];
  recommendations: string[];
}


export type OptimizationType = 'duration' | 'attendees' | 'async';


export interface Optimization {
  type: OptimizationType;
  description: string;
  savings: number;
  newValue?: number;
}


export type VerdictEmoji = '✅' | '⚠️' | '❌';


export interface Summary {
  verdict: string;
  verdictEmoji: VerdictEmoji;
  totalCost: string;
  score: string;
  bestSaving: string;
}

export interface Report {
  calculation: Calculation;
  analysis: Analysis;
  optimizations: Optimization[];
  summary: Summary;
}

export interface RoleRate {
  role: string;
  defaultRate: number;
}

export interface UserSettings {
  roleRates: RoleRate[];
  currency: string;
}
