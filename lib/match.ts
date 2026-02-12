import { Opportunity, UserProfile } from "./types";
import { opportunities } from "@/data/opportunities";

export function scoreOpportunity(opp: Opportunity, profile: UserProfile): number {
  let score = 0;

  // Ward match (10 points)
  if (!profile.ward || opp.ward === profile.ward) {
    score += 10;
  }

  // Availability match (20 points)
  if (opp.availabilityTypes.includes(profile.availabilityType)) {
    score += 20;
  }

  // Time commitment match (15 points)
  if (opp.timeCommitment === profile.timeBudget) {
    score += 15;
  }

  // Skills overlap (25 points max, 5 per match)
  const skillMatches = opp.skillsNeeded.filter((s) => profile.skills.includes(s));
  score += Math.min(25, skillMatches.length * 5);

  // Cause overlap (25 points max, 8 per match)
  const causeMatches = opp.causes.filter((c) => profile.causes.includes(c));
  score += Math.min(25, causeMatches.length * 8);

  // Accessibility match (5 points per match)
  if (profile.accessibility && profile.accessibility.length > 0) {
    const accessMatches = opp.accessibility.filter((a) =>
      profile.accessibility?.includes(a)
    );
    score += accessMatches.length * 5;
  }

  return score;
}

export function findTopMatches(profile: UserProfile, limit: number = 10): Opportunity[] {
  const scored = opportunities.map((opp) => ({
    opportunity: opp,
    score: scoreOpportunity(opp, profile),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.opportunity);
}

export function findSimilarOpportunities(
  opp: Opportunity,
  limit: number = 4
): Opportunity[] {
  const similar = opportunities
    .filter((o) => o.id !== opp.id)
    .map((o) => {
      let similarity = 0;
      // Same cause
      const causeOverlap = opp.causes.filter((c) => o.causes.includes(c));
      similarity += causeOverlap.length * 10;
      // Same skill
      const skillOverlap = opp.skillsNeeded.filter((s) => o.skillsNeeded.includes(s));
      similarity += skillOverlap.length * 5;
      // Same ward
      if (opp.ward === o.ward) similarity += 5;
      return { opportunity: o, similarity };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map((item) => item.opportunity);

  return similar;
}

export function generateDeterministicReason(
  opp: Opportunity,
  profile: UserProfile
): string {
  const causeMatches = opp.causes.filter((c) => profile.causes.includes(c));
  const skillMatches = opp.skillsNeeded.filter((s) => profile.skills.includes(s));

  if (causeMatches.length > 0 && skillMatches.length > 0) {
    return `Great match! You expressed interest in ${causeMatches[0]} and this opportunity needs ${skillMatches[0]} skills. ${opp.impactStatement}`;
  } else if (causeMatches.length > 0) {
    return `Perfect fit for your passion for ${causeMatches[0]}! ${opp.impactStatement}`;
  } else if (skillMatches.length > 0) {
    return `Your ${skillMatches[0]} skills are exactly what they need. ${opp.impactStatement}`;
  } else {
    return `This opportunity aligns with your availability and time commitment. ${opp.impactStatement}`;
  }
}
