import { useState } from 'react';
import { useMeetingEngine } from './hooks/useMeetingEngine';
import { useSettings } from './hooks/useSettings';
import { AttendeeList } from './components/AttendeeList';
import { MeetingForm } from './components/MeetingForm';
import { ScoreCard } from './components/ScoreCard';
import { BreakdownTable } from './components/BreakdownTable';
import { ComparisonBar } from './components/ComparisonBar';
import { OptimizationList } from './components/OptimizationList';
import { ChatInterface } from './components/ChatInterface';
import { SettingsModal } from './components/SettingsModal';
import type { Report } from './engine';

type Mode = 'manual' | 'ai';

function App() {
  const {
    attendees,
    durationMinutes,
    agenda,
    report,
    canCalculate,
    addAttendee,
    removeAttendee,
    updateAttendee,
    setDuration,
    setAgenda,
    calculate,
  } = useMeetingEngine();

  const {
    settings,
    updateRoleRate,
    addCustomRole,
    removeCustomRole,
    getRateForRole,
    resetToDefaults,
  } = useSettings();

  const [isCalculating, setIsCalculating] = useState(false);
  const [mode, setMode] = useState<Mode>('manual');
  const [aiReport, setAiReport] = useState<Report | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleCalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      calculate();
      setIsCalculating(false);
    }, 300);
  };

  const displayReport = mode === 'ai' ? aiReport : report;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1" />
            <div className="text-center flex-1">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                Meeting Auditor
              </h1>
              <p className="text-gray-600 mt-2">Should this meeting exist?</p>
            </div>
            <div className="flex-1 flex justify-end">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Settings"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            <button
              onClick={() => setMode('manual')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                mode === 'manual'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Manual Setup
            </button>
            <button
              onClick={() => setMode('ai')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                mode === 'ai'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              AI Chat (with Calendar)
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {mode === 'manual' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
            <AttendeeList
              attendees={attendees}
              onAdd={addAttendee}
              onRemove={removeAttendee}
              onUpdate={updateAttendee}
              getRateForRole={getRateForRole}
            />

            <MeetingForm
              durationMinutes={durationMinutes}
              agenda={agenda}
              onDurationChange={setDuration}
              onAgendaChange={setAgenda}
            />

            <button
              onClick={handleCalculate}
              disabled={!canCalculate || isCalculating}
              className="w-full rounded-lg py-4 px-6 font-semibold transition-all bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-lg"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Auditing...
                </span>
              ) : (
                'Audit This Meeting'
              )}
            </button>
          </div>


            <div className="space-y-6">
              {!displayReport ? (
              <div className="rounded-xl p-12 border border-gray-200 bg-white text-center shadow-sm">
                <p className="text-gray-500">
                  Add attendees with hourly rates and an agenda to see the audit results
                </p>
              </div>
              ) : (
                <>
                  <ScoreCard analysis={displayReport.analysis} totalCost={displayReport.summary.totalCost} />
                  <BreakdownTable
                    breakdown={displayReport.calculation.breakdown}
                    totalCost={displayReport.calculation.totalCost}
                    costPerMinute={displayReport.calculation.costPerMinute}
                  />
                  <ComparisonBar comparisons={displayReport.calculation.comparisons} />
                  <OptimizationList optimizations={displayReport.optimizations} />
                </>
              )}
            </div>
          </div>
        )}
        
        {mode === 'ai' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <ChatInterface 
                onReportGenerated={(report) => setAiReport(report)}
                getRateForRole={getRateForRole}
              />
            </div>


            <div className="space-y-6">
              {!displayReport ? (
                <div className="rounded-xl p-12 border border-gray-200 bg-white text-center shadow-sm">
                  <p className="text-gray-500">
                    Chat with the AI to analyze a meeting and see results here
                  </p>
                </div>
              ) : (
                <>
                  <ScoreCard analysis={displayReport.analysis} totalCost={displayReport.summary.totalCost} />
                  <BreakdownTable
                    breakdown={displayReport.calculation.breakdown}
                    totalCost={displayReport.calculation.totalCost}
                    costPerMinute={displayReport.calculation.costPerMinute}
                  />
                  <ComparisonBar comparisons={displayReport.calculation.comparisons} />
                  <OptimizationList optimizations={displayReport.optimizations} />
                </>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 mt-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-gray-500 text-sm">
            Meetings are investments. Audit them.
          </p>
        </div>
      </footer>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        roleRates={settings.roleRates}
        onUpdateRate={updateRoleRate}
        onAddRole={addCustomRole}
        onRemoveRole={removeCustomRole}
        onReset={resetToDefaults}
      />
    </div>
  );
}

export default App;
