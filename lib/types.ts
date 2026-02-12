export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  ward: number; // 1-8
  location: string;
  availabilityTypes: ("one-time" | "weekend" | "weekly" | "remote")[];
  timeCommitment: "1–2 hrs" | "3–5 hrs" | "5+ hrs";
  skillsNeeded: string[];
  causes: string[];
  accessibility: string[];
  description: string;
  impactStatement: string;
  contact: {
    method: "email" | "link";
    value: string;
  };
}

export interface UserProfile {
  ward?: number;
  availabilityType: "one-time" | "weekend" | "weekly" | "remote";
  timeBudget: "1–2 hrs" | "3–5 hrs" | "5+ hrs";
  skills: string[];
  causes: string[];
  accessibility?: string[];
  userName?: string;
  contactEmail?: string;
}

export interface MatchResult {
  id: string;
  reason: string;
  score?: number;
}

export interface OutreachMessage {
  subject: string;
  body: string;
  smsVariant?: string;
}
