import type { DemoCase } from '../types';

interface CaseQueueProps {
  cases: DemoCase[];
  selectedCaseId: string;
  onSelect: (caseId: string) => void;
}

export function CaseQueue({ cases, selectedCaseId, onSelect }: CaseQueueProps) {
  return (
    <section className="demo-panel queue-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Live queue</p>
          <h2>FRM case triage</h2>
        </div>
        <span className="subtle-pill">{cases.length} active stories</span>
      </div>

      <div className="case-list">
        {cases.map((caseItem) => {
          const selected = caseItem.id === selectedCaseId;

          return (
            <button
              key={caseItem.id}
              className={`case-card${selected ? ' case-card--selected' : ''}`}
              onClick={() => onSelect(caseItem.id)}
              type="button"
            >
              <div className="case-card__topline">
                <span className={`priority-badge priority-badge--${caseItem.priority.toLowerCase()}`}>
                  {caseItem.priority}
                </span>
                <span className="status-badge">{caseItem.status}</span>
              </div>

              <div className="case-card__title-row">
                <strong>{caseItem.patientAlias}</strong>
                <span>{caseItem.id}</span>
              </div>

              <p className="case-card__therapy">{caseItem.therapy}</p>
              <p className="case-card__reason">{caseItem.reason}</p>

              <div className="case-card__meta">
                <span>{caseItem.payer}</span>
                <span>{caseItem.dueLabel}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
