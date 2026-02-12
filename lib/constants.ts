export const SKILLS = [
  "tutoring",
  "event_help",
  "coding",
  "design",
  "data_analysis",
  "writing",
  "photography",
  "translation",
  "admin",
  "legal",
  "healthcare",
  "construction",
] as const;

export const CAUSES = [
  "education",
  "food_insecurity",
  "environment",
  "homelessness",
  "healthcare",
  "seniors",
  "immigration",
  "animals",
  "community_safety",
  "youth",
  "arts_culture",
] as const;

export const AVAILABILITY_TYPES = [
  "one-time",
  "weekend",
  "weekly",
  "remote",
] as const;

export const TIME_BUDGETS = ["1–2 hrs", "3–5 hrs", "5+ hrs"] as const;

export const ACCESSIBILITY_OPTIONS = [
  "remote_only",
  "wheelchair_accessible",
  "indoors_only",
  "outdoors_only",
  "public_transit_accessible",
] as const;

export const WARDS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export const SKILL_LABELS: Record<string, string> = {
  tutoring: "Tutoring",
  event_help: "Event Help",
  coding: "Coding",
  design: "Design",
  data_analysis: "Data Analysis",
  writing: "Writing",
  photography: "Photography",
  translation: "Translation",
  admin: "Administrative",
  legal: "Legal",
  healthcare: "Healthcare",
  construction: "Construction",
};

export const CAUSE_LABELS: Record<string, string> = {
  education: "Education",
  food_insecurity: "Food Insecurity",
  environment: "Environment",
  homelessness: "Homelessness",
  healthcare: "Healthcare",
  seniors: "Seniors",
  immigration: "Immigration",
  animals: "Animals",
  community_safety: "Community Safety",
  youth: "Youth",
  arts_culture: "Arts & Culture",
};

export const AVAILABILITY_LABELS: Record<string, string> = {
  "one-time": "One-Time",
  weekend: "Weekend",
  weekly: "Weekly",
  remote: "Remote",
};

export const ACCESSIBILITY_LABELS: Record<string, string> = {
  remote_only: "Remote Only",
  wheelchair_accessible: "Wheelchair Accessible",
  indoors_only: "Indoors Only",
  outdoors_only: "Outdoors Only",
  public_transit_accessible: "Public Transit Accessible",
};
