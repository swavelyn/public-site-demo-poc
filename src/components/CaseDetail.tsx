import { ArrowRight, FileText, Forward, Sparkles } from 'lucide-react';
import type { DemoCase } from '../types';

interface CaseDetailProps {
  caseItem: DemoCase;
  note: string;
  onAdvance: () => void;
  onGenerateNote: () => void;
}

export function CaseDetail({ caseItem, note, onAdvance, onGenerateNote }: CaseDetailProps) {
  return (
    <section className="demo-panel detail-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Selected case</p>
          <h2>{caseItem.patientAlias}</h2>
        </div>
        <span className="subtle-pill subtle-pill--accent">{caseItem.status}</span>
      </div>

      <div className="detail-hero">
        <div>
          <p className="detail-hero__label">Access summary</p>
          <h3>{caseItem.reason}</h3>
          <p>{caseItem.summary}</p>
        </div>

        <div className="detail-grid">
          <div>
            <span className="detail-grid__label">Payer</span>
            <strong>{caseItem.payer}</strong>
          </div>
          <div>
            <span className="detail-grid__label">Prescriber</span>
            <strong>{caseItem.prescriber}</strong>
          </div>
          <div>
            <span className="detail-grid__label">Owner</span>
            <strong>{caseItem.owner}</strong>
          </div>
          <div>
            <span className="detail-grid__label">Next milestone</span>
            <strong>{caseItem.dueLabel}</strong>
          </div>
        </div>
      </div>

      <div className="detail-columns">
        <section className="detail-card">
          <div className="detail-card__title">
            <FileText size={16} />
            <h3>Case highlights</h3>
          </div>
          <div className="pill-row">
            {caseItem.highlights.map((highlight) => (
              <span key={highlight} className="mini-pill">
                {highlight}
              </span>
            ))}
          </div>
          <ul className="detail-list">
            {caseItem.blockers.map((blocker) => (
              <li key={blocker}>{blocker}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card">
          <div className="detail-card__title">
            <Forward size={16} />
            <h3>Recommended next step</h3>
          </div>
          <p className="detail-emphasis">{caseItem.nextStep}</p>
          <div className="action-row">
            <button className="action-button action-button--primary" onClick={onAdvance} type="button">
              Advance case
              <ArrowRight size={16} />
            </button>
            <button className="action-button" onClick={onGenerateNote} type="button">
              Generate follow-up note
              <Sparkles size={16} />
            </button>
          </div>
        </section>
      </div>

      <div className="detail-columns detail-columns--timeline">
        <section className="detail-card">
          <div className="detail-card__title">
            <Sparkles size={16} />
            <h3>Generated handoff note</h3>
          </div>
          <div className="generated-note">
            <p>{note}</p>
          </div>
        </section>

        <section className="detail-card">
          <div className="detail-card__title">
            <Forward size={16} />
            <h3>Timeline</h3>
          </div>
          <div className="timeline">
            {caseItem.timeline.map((event) => (
              <article key={event.id} className="timeline__item">
                <span className="timeline__dot" />
                <div>
                  <div className="timeline__header">
                    <strong>{event.title}</strong>
                    <span>{event.timeLabel}</span>
                  </div>
                  <p>{event.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
