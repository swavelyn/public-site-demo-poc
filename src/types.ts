export type CasePriority = 'High' | 'Medium' | 'Low';

export type CaseStatus = 'Needs review' | 'In progress' | 'Escalated' | 'Ready for handoff';

export interface TimelineEvent {
  id: string;
  title: string;
  detail: string;
  timeLabel: string;
}

export interface DemoCase {
  id: string;
  patientAlias: string;
  therapy: string;
  priority: CasePriority;
  status: CaseStatus;
  reason: string;
  payer: string;
  prescriber: string;
  owner: string;
  dueLabel: string;
  nextStep: string;
  summary: string;
  blockers: string[];
  highlights: string[];
  timeline: TimelineEvent[];
}
