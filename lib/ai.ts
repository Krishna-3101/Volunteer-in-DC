import { GoogleGenerativeAI } from "@google/generative-ai";
import { Opportunity, UserProfile, MatchResult, OutreachMessage } from "./types";
import { generateDeterministicReason } from "./match";

const API_KEY = process.env.GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;

if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

export async function rankWithAI(
  opportunities: Opportunity[],
  profile: UserProfile
): Promise<MatchResult[]> {
  if (!genAI || opportunities.length === 0) {
    // Fallback to deterministic
    return opportunities.slice(0, 3).map((opp) => ({
      id: opp.id,
      reason: generateDeterministicReason(opp, profile),
      score: undefined,
    }));
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const profileSummary = `
Ward: ${profile.ward || "Any"}
Availability: ${profile.availabilityType}
Time Budget: ${profile.timeBudget}
Skills: ${profile.skills.join(", ")}
Causes: ${profile.causes.join(", ")}
${profile.accessibility ? `Accessibility: ${profile.accessibility.join(", ")}` : ""}
`;

    const opportunitiesText = opportunities
      .map(
        (opp, idx) => `
${idx + 1}. ${opp.title} at ${opp.organization}
   Ward ${opp.ward}, ${opp.location}
   Needs: ${opp.skillsNeeded.join(", ")}
   Causes: ${opp.causes.join(", ")}
   Availability: ${opp.availabilityTypes.join(", ")}
   Time: ${opp.timeCommitment}
   Impact: ${opp.impactStatement}
   Description: ${opp.description}
`
      )
      .join("\n");

    const prompt = `You are a volunteer coordinator helping match volunteers to opportunities in Washington DC.

Volunteer Profile:
${profileSummary}

Here are ${opportunities.length} opportunities to rank:
${opportunitiesText}

Rank the top 3 opportunities that best match this volunteer's profile. For each, provide:
1. The opportunity number (1-${opportunities.length})
2. A compelling 1-2 sentence reason explaining why this is a great match, focusing on impact and fit
3. A match score from 0-100 (optional)

Return your response as a JSON array with this exact format:
[
  {
    "index": 1,
    "reason": "Compelling reason here...",
    "score": 85
  },
  {
    "index": 2,
    "reason": "Another reason...",
    "score": 80
  },
  {
    "index": 3,
    "reason": "Third reason...",
    "score": 75
  }
]

Only return the JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON from response
    let jsonText = text.trim();
    // Remove markdown code blocks if present
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    }

    const rankings = JSON.parse(jsonText) as Array<{
      index: number;
      reason: string;
      score?: number;
    }>;

    const top3 = rankings.slice(0, 3).map((rank) => {
      const opp = opportunities[rank.index - 1];
      if (!opp) {
        // Fallback if index is out of bounds
        const fallbackOpp = opportunities[0];
        return {
          id: fallbackOpp.id,
          reason: generateDeterministicReason(fallbackOpp, profile),
          score: rank.score,
        };
      }
      return {
        id: opp.id,
        reason: rank.reason,
        score: rank.score,
      };
    });

    return top3;
  } catch (error) {
    console.error("AI ranking error:", error);
    // Fallback to deterministic
    return opportunities.slice(0, 3).map((opp) => ({
      id: opp.id,
      reason: generateDeterministicReason(opp, profile),
      score: undefined,
    }));
  }
}

export async function generateOutreachMessage(
  opportunity: Opportunity,
  profile: UserProfile,
  preferredSchedule?: string,
  userName?: string
): Promise<OutreachMessage> {
  if (!genAI) {
    // Fallback template
    return {
      subject: `Volunteer Interest: ${opportunity.title}`,
      body: `Dear ${opportunity.organization} Team,

I am writing to express my interest in volunteering for ${opportunity.title}.

${userName ? `My name is ${userName}. ` : ""}I am passionate about ${profile.causes.join(" and ")} and have experience with ${profile.skills.join(", ")}. I am available for ${profile.availabilityType} opportunities with a time commitment of ${profile.timeBudget}.

${preferredSchedule ? `My preferred schedule is ${preferredSchedule}. ` : ""}

I would love to learn more about how I can contribute to ${opportunity.impactStatement}.

Thank you for your consideration, and I look forward to hearing from you.

Best regards,
${userName || "A DC Resident"}`,
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a volunteer outreach assistant. Write a professional email expressing interest in volunteering.

Opportunity Details:
- Title: ${opportunity.title}
- Organization: ${opportunity.organization}
- Location: ${opportunity.location}, Ward ${opportunity.ward}
- Description: ${opportunity.description}
- Impact: ${opportunity.impactStatement}
- Skills Needed: ${opportunity.skillsNeeded.join(", ")}
- Causes: ${opportunity.causes.join(", ")}

Volunteer Profile:
- Name: ${userName || "A DC resident"}
- Skills: ${profile.skills.join(", ")}
- Causes of Interest: ${profile.causes.join(", ")}
- Availability: ${profile.availabilityType}
- Time Budget: ${profile.timeBudget}
- Preferred Schedule: ${preferredSchedule || "flexible"}

Generate:
1. A subject line (under 60 characters, professional and specific)
2. An email body (under 200 words, warm but professional)

The email should include:
- Brief introduction
- Why they&apos;re interested (reference their skills/causes)
- Preferred availability
- Request for next steps
- Thank you

Return your response as JSON with this exact format:
{
  "subject": "Subject line here",
  "body": "Email body here"
}

Only return the JSON, no other text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON from response
    let jsonText = text.trim();
    // Remove markdown code blocks if present
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    }

    const message = JSON.parse(jsonText) as OutreachMessage;
    return message;
  } catch (error) {
    console.error("AI message generation error:", error);
    // Fallback template
    return {
      subject: `Volunteer Interest: ${opportunity.title}`,
      body: `Dear ${opportunity.organization} Team,

I am writing to express my interest in volunteering for ${opportunity.title}.

${userName ? `My name is ${userName}. ` : ""}I am passionate about ${profile.causes.join(" and ")} and have experience with ${profile.skills.join(", ")}. I am available for ${profile.availabilityType} opportunities with a time commitment of ${profile.timeBudget}.

${preferredSchedule ? `My preferred schedule is ${preferredSchedule}. ` : ""}

I would love to learn more about how I can contribute to ${opportunity.impactStatement}.

Thank you for your consideration, and I look forward to hearing from you.

Best regards,
${userName || "A DC Resident"}`,
    };
  }
}
