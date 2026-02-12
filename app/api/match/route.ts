import { NextRequest, NextResponse } from "next/server";
import { UserProfile } from "@/lib/types";
import { findTopMatches } from "@/lib/match";
import { rankWithAI } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const profile: UserProfile = await request.json();

    // Validate required fields
    if (!profile.availabilityType || !profile.timeBudget || !profile.skills || !profile.causes) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (profile.skills.length === 0 || profile.causes.length === 0) {
      return NextResponse.json(
        { error: "At least one skill and one cause required" },
        { status: 400 }
      );
    }

    // Get top 10 matches using deterministic scoring
    const top10 = findTopMatches(profile, 10);

    // Use AI to rank and generate reasons (with fallback)
    const top3 = await rankWithAI(top10, profile);

    return NextResponse.json({ top: top3 });
  } catch (error) {
    console.error("Match API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
