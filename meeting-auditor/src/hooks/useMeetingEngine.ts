import { useState, useMemo, useCallback } from 'react';
import { generateReport, type Attendee, type Report, type DurationMinutes } from '../engine';

export function useMeetingEngine() {
  const [attendees, setAttendees] = useState<Attendee[]>([
    { id: crypto.randomUUID(), role: '', hourlyRate: 0 }
  ]);
  const [durationMinutes, setDurationMinutes] = useState<DurationMinutes>(60);
  const [agenda, setAgenda] = useState('');
  const [report, setReport] = useState<Report | null>(null);

  const canCalculate = useMemo(() =>
    attendees.length > 0 && attendees.some(a => a.hourlyRate > 0),
    [attendees]
  );

  const addAttendee = useCallback(() => {
    setAttendees(prev => [...prev, { id: crypto.randomUUID(), role: '', hourlyRate: 0 }]);
  }, []);

  const removeAttendee = useCallback((id: string) => {
    setAttendees(prev => prev.length > 1 ? prev.filter(a => a.id !== id) : prev);
  }, []);

  const updateAttendee = useCallback((id: string, updates: Partial<Attendee>) => {
    setAttendees(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const calculateReport = useCallback(() => {
    if (!canCalculate) return;
    
    const data = { attendees, durationMinutes, agenda };
    const result = generateReport(data);
    setReport(result);
  }, [attendees, durationMinutes, agenda, canCalculate]);

  const reset = useCallback(() => {
    setAttendees([{ id: crypto.randomUUID(), role: '', hourlyRate: 0 }]);
    setDurationMinutes(60);
    setAgenda('');
    setReport(null);
  }, []);

  return {
    attendees,
    durationMinutes,
    agenda,
    report,
    canCalculate,
    addAttendee,
    removeAttendee,
    updateAttendee,
    setDuration: setDurationMinutes,
    setAgenda,
    calculate: calculateReport,
    reset,
  };
}
