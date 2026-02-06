export const COMPARISON_PRICES = {
  coffee: 4.50,
  netflixMonth: 10.99,
  teamLunchPerPerson: 15,
  juniorDevHour: 25,
  seniorDevHour: 60,
} as const;


export const KEYWORD_SCORES = {
  HIGH_VALUE: ['decision', 'strategy', 'planning', 'review', 'approve', 'prioritize'],
  MEDIUM_VALUE: ['discuss', 'brainstorm', 'workshop', 'design', 'solve'],
  LOW_VALUE: ['status', 'update', 'sync', 'standup', 'check-in', 'catchup'],
  WEAK: ['quick', 'brief', 'touch base', 'fyi'],
} as const;


export const SCORE_IMPACTS = {
  HIGH_VALUE: 2,
  MEDIUM_VALUE: 1,
  LOW_VALUE: -2,
  WEAK: -1,
} as const;


export const THRESHOLDS = {
  BASE_SCORE: 5,
  JUSTIFIED_MIN: 5,
  HIGH_COST: 500,
  LARGE_MEETING: 8,
  LONG_MEETING: 60,
  LARGE_MEETING_WARNING: 6,
  MAX_SCORE: 10,
  MIN_SCORE: 0,
} as const;


export const OPTIMIZATION_RATES = {
  DURATION_REDUCTION: 15,
  ATTENDEE_KEEP_RATIO: 0.6,
  ASYNC_SAVINGS_RATIO: 0.3,
  MIN_ATTENDEES_FOR_REDUCTION: 3,
  MIN_DURATION_FOR_REDUCTION: 30,
} as const;
