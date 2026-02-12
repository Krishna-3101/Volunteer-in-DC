"use client";

import { useState, useMemo } from "react";
import { Opportunity } from "@/lib/types";
import { opportunities } from "@/data/opportunities";
import { OpportunityCard } from "@/components/OpportunityCard";
import { FilterSidebar, FilterState } from "@/components/FilterSidebar";
import { Button } from "@/components/ui/Button";

type SortOption = "alphabetical" | "ward" | "time";

export default function OpportunitiesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<SortOption>("alphabetical");
  const [filters, setFilters] = useState<FilterState>({
    wards: [],
    causes: [],
    skills: [],
    availabilityTypes: [],
    timeCommitments: [],
    accessibility: [],
  });

  const filteredAndSorted = useMemo(() => {
    let filtered: Opportunity[] = [...opportunities];

    // Apply filters
    if (filters.wards.length > 0) {
      filtered = filtered.filter((opp) => filters.wards.includes(opp.ward));
    }

    if (filters.causes.length > 0) {
      filtered = filtered.filter((opp) =>
        opp.causes.some((cause) => filters.causes.includes(cause))
      );
    }

    if (filters.skills.length > 0) {
      filtered = filtered.filter((opp) =>
        opp.skillsNeeded.some((skill) => filters.skills.includes(skill))
      );
    }

    if (filters.availabilityTypes.length > 0) {
      filtered = filtered.filter((opp) =>
        opp.availabilityTypes.some((type) =>
          filters.availabilityTypes.includes(type)
        )
      );
    }

    if (filters.timeCommitments.length > 0) {
      filtered = filtered.filter((opp) =>
        filters.timeCommitments.includes(opp.timeCommitment)
      );
    }

    if (filters.accessibility.length > 0) {
      filtered = filtered.filter((opp) =>
        filters.accessibility.some((acc) => opp.accessibility.includes(acc))
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "alphabetical":
          return a.title.localeCompare(b.title);
        case "ward":
          return a.ward - b.ward;
        case "time":
          const timeOrder = { "1–2 hrs": 1, "3–5 hrs": 2, "5+ hrs": 3 };
          return (
            timeOrder[a.timeCommitment] - timeOrder[b.timeCommitment]
          );
        default:
          return 0;
      }
    });

    return sorted;
  }, [filters, sortBy]);

  const resetFilters = () => {
    setFilters({
      wards: [],
      causes: [],
      skills: [],
      availabilityTypes: [],
      timeCommitments: [],
      accessibility: [],
    });
  };

  const hasActiveFilters = Object.values(filters).some(
    (arr) => Array.isArray(arr) && arr.length > 0
  );

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Browse All Opportunities
          </h1>
          <p className="text-slate-600">
            Explore {opportunities.length} volunteer opportunities across DC
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={setFilters}
            onReset={resetFilters}
          />

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls */}
            <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-600">
                    {filteredAndSorted.length} opportunity
                    {filteredAndSorted.length !== 1 ? "ies" : "y"} found
                  </span>
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={resetFilters}
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-slate-600">Sort by:</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="alphabetical">Alphabetical</option>
                      <option value="ward">Ward</option>
                      <option value="time">Time Commitment</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${
                        viewMode === "grid"
                          ? "bg-blue-100 text-blue-600"
                          : "text-slate-400 hover:text-slate-600"
                      }`}
                      aria-label="Grid view"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${
                        viewMode === "list"
                          ? "bg-blue-100 text-blue-600"
                          : "text-slate-400 hover:text-slate-600"
                      }`}
                      aria-label="List view"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredAndSorted.length === 0 ? (
              <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                <p className="text-slate-600 mb-4">
                  No opportunities match your filters.
                </p>
                <Button variant="outline" onClick={resetFilters}>
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredAndSorted.map((opp) => (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    variant={viewMode === "grid" ? "default" : "compact"}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
