import { useMemo, useState } from 'react';
import { Activity, ClipboardCheck, Orbit, ShieldCheck } from 'lucide-react';
import { CaseDetail } from './components/CaseDetail';
import { CaseQueue } from './components/CaseQueue';
import { MetricCard } from './components/MetricCard';
import { demoCases as seedCases } from './data/demoData';
import type { CaseStatus, DemoCase } from './types';

type FilterMode = 'all' | 'priority' | 'handoff';

const nextStatus: Record<CaseStatus, CaseStatus> = {
  'Needs review': 'In progress',
  'In progress': 'Ready for handoff',
  Escalated: 'In progress',
  'Ready for handoff': 'Ready for handoff',
};

function buildFollowUp(caseItem: DemoCase) {
  return `Summary for ${caseItem.id}: ${caseItem.reason} Next action: ${caseItem.nextStep} Stakeholders are aligned around ${caseItem.payer} and ${caseItem.prescriber}.`;
}

export default function App() {
  const [cases, setCases] = useState(seedCases);
  const [selectedCaseId, setSelectedCaseId] = useState(seedCases[0].id);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [generatedNotes, setGeneratedNotes] = useState<Record<string, string>>(() =>
    Object.fromEntries(seedCases.map((caseItem) => [caseItem.id, buildFollowUp(caseItem)])),
  );

  const visibleCases = useMemo(() => {
    switch (filterMode) {
      case 'priority':
        return cases.filter((caseItem) => caseItem.priority === 'High');
      case 'handoff':
        return cases.filter((caseItem) => caseItem.status === 'Ready for handoff');
      default:
        return cases;
    }
  }, [cases, filterMode]);

  const selectedCase = visibleCases.find((caseItem) => caseItem.id === selectedCaseId) ?? visibleCases[0];

  const queueMetrics = useMemo(() => {
    const highPriority = cases.filter((caseItem) => caseItem.priority === 'High').length;
    const readyForHandoff = cases.filter(
      (caseItem) => caseItem.status === 'Ready for handoff',
    ).length;

    return {
      active: cases.length,
      highPriority,
      readyForHandoff,
    };
  }, [cases]);

  const handleAdvance = () => {
    if (!selectedCase) return;

    const updatedStatus = nextStatus[selectedCase.status];

    setCases((currentCases) =>
      currentCases.map((caseItem) =>
        caseItem.id === selectedCase.id
          ? {
              ...caseItem,
              status: updatedStatus,
              timeline: [
                {
                  id: `${caseItem.id}-${caseItem.timeline.length + 1}`,
                  title:
                    updatedStatus === 'Ready for handoff'
                      ? 'Case packaged for handoff'
                      : 'FRM review advanced',
                  detail:
                    updatedStatus === 'Ready for handoff'
                      ? 'Case summary updated to show a website-friendly handoff outcome.'
                      : 'FRM workflow advanced after the recommended next step was accepted.',
                  timeLabel: 'Just now',
                },
                ...caseItem.timeline,
              ],
            }
          : caseItem,
      ),
    );
  };

  const handleGenerateNote = () => {
    if (!selectedCase) return;

    setGeneratedNotes((current) => ({
      ...current,
      [selectedCase.id]:
        `${selectedCase.patientAlias} remains in ${selectedCase.status.toLowerCase()} with focus on ${selectedCase.nextStep.toLowerCase()} ` +
        `Current blockers: ${selectedCase.blockers.join('; ')}.`,
    }));
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero__copy">
          <span className="hero__tag">Standalone FRM website demo</span>
          <h1>Show how an FRM moves a patient access case from blocker to handoff.</h1>
          <p>
            This proof of concept is intentionally decoupled from the demo hub app. It keeps the
            case-triage feel of the FRM prototype, but runs as a single self-contained website
            experience with curated mock data.
          </p>

          <div className="hero__actions">
            <button
              className={`filter-chip${filterMode === 'all' ? ' filter-chip--active' : ''}`}
              onClick={() => setFilterMode('all')}
              type="button"
            >
              All active cases
            </button>
            <button
              className={`filter-chip${filterMode === 'priority' ? ' filter-chip--active' : ''}`}
              onClick={() => setFilterMode('priority')}
              type="button"
            >
              High priority only
            </button>
            <button
              className={`filter-chip${filterMode === 'handoff' ? ' filter-chip--active' : ''}`}
              onClick={() => setFilterMode('handoff')}
              type="button"
            >
              Handoff-ready stories
            </button>
          </div>
        </div>

        <aside className="hero__spotlight">
          <div className="spotlight-card">
            <div className="spotlight-card__header">
              <Orbit size={18} />
              <span>Marketing-safe setup</span>
            </div>
            <ul>
              <li>No router, API, or workspace dependencies</li>
              <li>Curated mock cases instead of app-level storage</li>
              <li>Ready to move into a separate repo or website bundle</li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="metrics">
        <MetricCard label="Active cases" value={String(queueMetrics.active)} detail="Marketing story set" />
        <MetricCard
          label="High priority"
          value={String(queueMetrics.highPriority)}
          detail="Best fit for urgency narrative"
        />
        <MetricCard
          label="Handoff ready"
          value={String(queueMetrics.readyForHandoff)}
          detail="Outcome state for website CTA"
        />
      </section>

      <section className="capability-strip">
        <div>
          <Activity size={16} />
          <span>Queue-based case prioritization</span>
        </div>
        <div>
          <ClipboardCheck size={16} />
          <span>Curated next-step guidance</span>
        </div>
        <div>
          <ShieldCheck size={16} />
          <span>Website-safe mock data only</span>
        </div>
      </section>

      {selectedCase ? (
        <section className="demo-layout">
          <CaseQueue
            cases={visibleCases}
            selectedCaseId={selectedCase.id}
            onSelect={setSelectedCaseId}
          />
          <CaseDetail
            caseItem={selectedCase}
            note={generatedNotes[selectedCase.id]}
            onAdvance={handleAdvance}
            onGenerateNote={handleGenerateNote}
          />
        </section>
      ) : (
        <section className="demo-panel empty-state">
          <h2>No cases match this filter.</h2>
          <p>Switch back to a broader view to continue the demo.</p>
        </section>
      )}
    </main>
  );
}
