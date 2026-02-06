import { useState, useEffect, useCallback } from 'react';
import type { UserSettings } from '../engine/types';

const DEFAULT_ROLE_RATES = [
  { role: 'CTO', defaultRate: 100 },
  { role: 'CEO', defaultRate: 100 },
  { role: 'VP', defaultRate: 90 },
  { role: 'Director', defaultRate: 90 },
  { role: 'Engineering Manager', defaultRate: 75 },
  { role: 'Tech Lead', defaultRate: 70 },
  { role: 'Senior Developer', defaultRate: 70 },
  { role: 'Senior Engineer', defaultRate: 70 },
  { role: 'Product Manager', defaultRate: 65 },
  { role: 'Developer', defaultRate: 55 },
  { role: 'Engineer', defaultRate: 55 },
  { role: 'Designer', defaultRate: 55 },
  { role: 'QA Engineer', defaultRate: 45 },
  { role: 'Junior Developer', defaultRate: 40 },
  { role: 'Junior Engineer', defaultRate: 40 },
];

const DEFAULT_SETTINGS: UserSettings = {
  roleRates: DEFAULT_ROLE_RATES,
  currency: '£',
};

const STORAGE_KEY = 'meeting-auditor-settings';

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return DEFAULT_SETTINGS;
      }
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const updateRoleRate = useCallback((role: string, rate: number) => {
    setSettings((prev) => ({
      ...prev,
      roleRates: prev.roleRates.map((rr) =>
        rr.role === role ? { ...rr, defaultRate: rate } : rr
      ),
    }));
  }, []);

  const addCustomRole = useCallback((role: string, rate: number) => {
    setSettings((prev) => ({
      ...prev,
      roleRates: [...prev.roleRates, { role, defaultRate: rate }],
    }));
  }, []);

  const removeCustomRole = useCallback((role: string) => {
    setSettings((prev) => ({
      ...prev,
      roleRates: prev.roleRates.filter((rr) => rr.role !== role),
    }));
  }, []);

  const getRateForRole = useCallback(
    (role: string): number => {
      const exactMatch = settings.roleRates.find(
        (rr) => rr.role.toLowerCase() === role.toLowerCase()
      );
      if (exactMatch) return exactMatch.defaultRate;

      const partialMatch = settings.roleRates.find((rr) =>
        role.toLowerCase().includes(rr.role.toLowerCase())
      );
      if (partialMatch) return partialMatch.defaultRate;

      return 50;
    },
    [settings.roleRates]
  );

  const resetToDefaults = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return {
    settings,
    updateRoleRate,
    addCustomRole,
    removeCustomRole,
    getRateForRole,
    resetToDefaults,
  };
}
