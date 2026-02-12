"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Opportunity, MatchResult } from "@/lib/types";
import { opportunities } from "@/data/opportunities";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Button } from "@/components/ui/Button";
import { LoadingSkeleton, OpportunityCardSkeleton } from "@/components/ui/LoadingSkeleton";
import { Sparkles, ArrowRight } from "@/components/icons";
import { loadFromLocalStorage } from "@/lib/utils";

export default function ResultsPage() {
  const router = useRouter();
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [opportunitiesData, setOpportunitiesData] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const results = loadFromLocalStorage<{ top: MatchResult[] }>("match-results");
    
    if (!results || !results.top) {
      router.push("/match");
      return;
    }

    setMatches(results.top);
    const opps = results.top
      .map((match) => opportunities.find((opp) => opp.id === match.id))
      .filter((opp): opp is Opportunity => opp !== undefined);
    
    setOpportunitiesData(opps);
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-blue-500/50 animate-pulse-slow">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 gradient-text">
              Finding your perfect matches...
            </h1>
            <p className="text-xl text-slate-600">
              Our AI is analyzing opportunities just for you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <OpportunityCardSkeleton />
            <OpportunityCardSkeleton />
            <OpportunityCardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (opportunitiesData.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            No matches found
          </h1>
          <p className="text-slate-600 mb-6">
            Try adjusting your preferences to find more opportunities.
          </p>
          <Link href="/match">
            <Button variant="primary">Refine Your Preferences</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl mb-4 shadow-lg shadow-emerald-500/50">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 gradient-text">
            Your Top 3 Matches
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Based on your preferences, here are the best opportunities for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {opportunitiesData.map((opp, index) => {
            const match = matches.find((m) => m.id === opp.id);
            return (
              <div
                key={opp.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <OpportunityCard
                  opportunity={opp}
                  showMatchReason={match?.reason}
                  matchScore={match?.score}
                />
              </div>
            );
          })}
        </div>

        <div className="glass rounded-2xl p-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Not quite right?
              </h2>
              <p className="text-slate-600">
                Refine your preferences to get better matches.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/match">
                <Button variant="outline" className="group">
                  <span className="flex items-center gap-2">
                    Refine Preferences
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button variant="secondary" className="group">
                  <span className="flex items-center gap-2">
                    Browse All
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
