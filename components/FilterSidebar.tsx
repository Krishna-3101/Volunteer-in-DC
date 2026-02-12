"use client";

import { useState } from "react";
import { Button } from "./ui/Button";
import { MultiSelect } from "./ui/MultiSelect";
import {
  WARDS,
  CAUSES,
  SKILLS,
  AVAILABILITY_TYPES,
  TIME_BUDGETS,
  ACCESSIBILITY_OPTIONS,
  CAUSE_LABELS,
  SKILL_LABELS,
  AVAILABILITY_LABELS,
  ACCESSIBILITY_LABELS,
} from "@/lib/constants";

export interface FilterState {
  wards: number[];
  causes: string[];
  skills: string[];
  availabilityTypes: string[];
  timeCommitments: string[];
  accessibility: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function FilterSidebar({
  filters,
  onFiltersChange,
  onReset,
}: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const wardOptions = WARDS.map((ward) => ({
    value: ward.toString(),
    label: `Ward ${ward}`,
  }));

  const causeOptions = CAUSES.map((c) => ({
    value: c,
    label: CAUSE_LABELS[c] || c,
  }));

  const skillOptions = SKILLS.map((s) => ({
    value: s,
    label: SKILL_LABELS[s] || s,
  }));

  const availabilityOptions = AVAILABILITY_TYPES.map((a) => ({
    value: a,
    label: AVAILABILITY_LABELS[a] || a,
  }));

  const timeOptions = TIME_BUDGETS.map((t) => ({
    value: t,
    label: t,
  }));

  const accessibilityOptions = ACCESSIBILITY_OPTIONS.map((a) => ({
    value: a,
    label: ACCESSIBILITY_LABELS[a] || a,
  }));

  const sidebarContent = (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Ward</h3>
        <MultiSelect
          options={wardOptions}
          selected={filters.wards.map((w) => w.toString())}
          onChange={(selected) =>
            updateFilter("wards", selected.map((s) => parseInt(s)))
          }
          placeholder="All wards"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Causes</h3>
        <MultiSelect
          options={causeOptions}
          selected={filters.causes}
          onChange={(selected) => updateFilter("causes", selected)}
          placeholder="All causes"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Skills</h3>
        <MultiSelect
          options={skillOptions}
          selected={filters.skills}
          onChange={(selected) => updateFilter("skills", selected)}
          placeholder="All skills"
          searchable={true}
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          Availability
        </h3>
        <MultiSelect
          options={availabilityOptions}
          selected={filters.availabilityTypes}
          onChange={(selected) => updateFilter("availabilityTypes", selected)}
          placeholder="All types"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          Time Commitment
        </h3>
        <MultiSelect
          options={timeOptions}
          selected={filters.timeCommitments}
          onChange={(selected) => updateFilter("timeCommitments", selected)}
          placeholder="All commitments"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          Accessibility
        </h3>
        <MultiSelect
          options={accessibilityOptions}
          selected={filters.accessibility}
          onChange={(selected) => updateFilter("accessibility", selected)}
          placeholder="All options"
        />
      </div>

      <div className="flex gap-2 pt-4 border-t border-slate-200">
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            // Trigger filter application
            setIsOpen(false);
          }}
          className="flex-1"
        >
          Apply Filters
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            onReset();
            setIsOpen(false);
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile: Collapsible */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg flex items-center justify-between"
        >
          <span className="font-medium text-slate-700">Filters</span>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform ${
              isOpen ? "transform rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {isOpen && (
          <div className="mt-4 p-4 bg-white border border-slate-300 rounded-lg">
            {sidebarContent}
          </div>
        )}
      </div>

      {/* Desktop: Always visible sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20 p-4 bg-white border border-slate-200 rounded-lg">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Filters</h2>
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
