"use client";

import { MatchForm } from "@/components/MatchForm";
import { Sparkles, ArrowRight } from "@/components/icons";

export default function MatchPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-blue-500/50">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 gradient-text">
            Find Your Perfect Match
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Answer a few questions and we&apos;ll find the best volunteer opportunities for you in under 60 seconds.
          </p>
        </div>

        <div className="glass rounded-2xl p-6 md:p-8 animate-slide-up">
          <MatchForm />
        </div>
      </div>
    </div>
  );
}
