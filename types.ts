
export type StepType = 'question' | 'result' | 'start';

export interface Choice {
  label: string;
  nextStepId: string;
  value: boolean;
  style?: 'primary' | 'secondary' | 'danger';
}

export interface Step {
  id: string;
  type: StepType;
  title: string;
  description?: string;
  question?: string;
  choices?: Choice[];
  status?: 'success' | 'warning' | 'error' | 'info';
  tips?: string[];
  links?: { label: string; url: string }[];
  checklist?: string[];
}

export interface FlowState {
  currentStepId: string;
  history: string[];
}
