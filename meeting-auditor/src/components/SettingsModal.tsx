import { useState } from 'react';
import type { RoleRate } from '../engine/types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  roleRates: RoleRate[];
  onUpdateRate: (role: string, rate: number) => void;
  onAddRole: (role: string, rate: number) => void;
  onRemoveRole: (role: string) => void;
  onReset: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  roleRates,
  onUpdateRate,
  onAddRole,
  onRemoveRole,
  onReset,
}: SettingsModalProps) {
  const [newRole, setNewRole] = useState('');
  const [newRate, setNewRate] = useState('');

  if (!isOpen) return null;

  const handleAddRole = () => {
    if (newRole.trim() && newRate && Number(newRate) > 0) {
      onAddRole(newRole.trim(), Number(newRate));
      setNewRole('');
      setNewRate('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close settings"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Description */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <p className="text-sm text-indigo-900">
              Set default hourly rates for different roles. These rates will be automatically applied when you select a role in manual mode or when the AI extracts roles from your conversation.
            </p>
          </div>

          {/* Role Rates List */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Default Hourly Rates</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {roleRates.map((roleRate) => (
                <div
                  key={roleRate.role}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-900">{roleRate.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">£</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={roleRate.defaultRate}
                      onChange={(e) => onUpdateRate(roleRate.role, Number(e.target.value))}
                      className="w-20 rounded-lg py-1.5 px-2 bg-white border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-gray-900 text-sm font-mono"
                    />
                    <span className="text-sm text-gray-500">/hr</span>
                  </div>
                  <button
                    onClick={() => onRemoveRole(roleRate.role)}
                    className="text-red-500 hover:text-red-600 transition-colors p-1"
                    aria-label={`Remove ${roleRate.role}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add Custom Role */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Add Custom Role</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                placeholder="Role name (e.g., Data Scientist)"
                className="flex-1 rounded-lg py-2 px-3 bg-white border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-900 text-sm"
              />
              <div className="flex items-center gap-1">
                <span className="text-sm text-gray-500">£</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={newRate}
                  onChange={(e) => setNewRate(e.target.value)}
                  placeholder="60"
                  className="w-20 rounded-lg py-2 px-2 bg-white border border-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-900 text-sm font-mono"
                />
                <span className="text-sm text-gray-500">/hr</span>
              </div>
              <button
                onClick={handleAddRole}
                disabled={!newRole.trim() || !newRate || Number(newRate) <= 0}
                className="px-4 py-2 rounded-lg font-semibold transition-all bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-lg font-semibold transition-all bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm"
          >
            Reset to Defaults
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg font-semibold transition-all bg-indigo-600 hover:bg-indigo-500 text-white text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
