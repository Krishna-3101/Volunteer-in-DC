import { NextRequest, NextResponse } from "next/server";
import { UserProfile } from "@/lib/types";
import { opportunities } from "@/data/opportunities";
import { generateOutreachMessage } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userProfile,
      opportunityId,
      userName,
      preferredSchedule,
    }: {
      userProfile: UserProfile;
      opportunityId: string;
      userName?: string;
      preferredSchedule?: string;
    } = body;

    if (!opportunityId || !userProfile) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const opportunity = opportunities.find((opp) => opp.id === opportunityId);

    if (!opportunity) {
      return NextResponse.json(
        { error: "Opportunity not found" },
        { status: 404 }
      );
    }

    const message = await generateOutreachMessage(
      opportunity,
      userProfile,
      preferredSchedule,
      userName || userProfile.userName
    );

    return NextResponse.json(message);
  } catch (error) {
    console.error("Message API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
