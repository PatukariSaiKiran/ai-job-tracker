export type ApplicationStatus = 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  appliedDate: string; // ISO date
  jobUrl?: string;
  notes?: string;
}

export interface JdAnalysis {
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  fitSummary: string;
}
