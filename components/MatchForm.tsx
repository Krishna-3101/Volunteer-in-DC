"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { UserProfile } from "@/lib/types";
import { Button } from "./ui/Button";
import { MultiSelect } from "./ui/MultiSelect";
import {
  SKILLS,
  CAUSES,
  AVAILABILITY_TYPES,
  TIME_BUDGETS,
  ACCESSIBILITY_OPTIONS,
  WARDS,
  SKILL_LABELS,
  CAUSE_LABELS,
  AVAILABILITY_LABELS,
  ACCESSIBILITY_LABELS,
} from "@/lib/constants";
import { saveToLocalStorage, loadFromLocalStorage } from "@/lib/utils";

interface MatchFormProps {
  onSuccess?: (profile: UserProfile) => void;
}

export function MatchForm({ onSuccess }: MatchFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<UserProfile>({
    availabilityType: "weekly",
    timeBudget: "3–5 hrs",
    skills: [],
    causes: [],
    accessibility: [],
  });

  useEffect(() => {
    const saved = loadFromLocalStorage<UserProfile>("volunteer-profile");
    if (saved) {
      setFormData(saved);
    }
  }, []);

  const skillOptions = SKILLS.map((s) => ({
    value: s,
    label: SKILL_LABELS[s] || s,
  }));

  const causeOptions = CAUSES.map((c) => ({
    value: c,
    label: CAUSE_LABELS[c] || c,
  }));

  const accessibilityOptions = ACCESSIBILITY_OPTIONS.map((a) => ({
    value: a,
    label: ACCESSIBILITY_LABELS[a] || a,
  }));

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (formData.skills.length === 0) {
      newErrors.skills = "Please select at least one skill";
    }

    if (formData.causes.length === 0) {
      newErrors.causes = "Please select at least one cause";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    saveToLocalStorage("volunteer-profile", formData);

    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Match request failed");
      }

      const data = await response.json();
      saveToLocalStorage("match-results", data);

      if (onSuccess) {
        onSuccess(formData);
      } else {
        router.push("/results");
      }
    } catch (error) {
      console.error("Match error:", error);
      setErrors({ submit: "Failed to find matches. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Ward (Optional)
        </label>
        <select
          value={formData.ward || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              ward: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Any Ward</option>
          {WARDS.map((ward) => (
            <option key={ward} value={ward}>
              Ward {ward}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Availability Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {AVAILABILITY_TYPES.map((type) => (
            <label
              key={type}
              className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.availabilityType === type
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-300 hover:border-slate-400"
              }`}
            >
              <input
                type="radio"
                name="availabilityType"
                value={type}
                checked={formData.availabilityType === type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    availabilityType: e.target.value as UserProfile["availabilityType"],
                  })
                }
                className="sr-only"
              />
              <span className="text-sm font-medium text-slate-700">
                {AVAILABILITY_LABELS[type]}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Time Budget <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {TIME_BUDGETS.map((budget) => (
            <label
              key={budget}
              className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.timeBudget === budget
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-300 hover:border-slate-400"
              }`}
            >
              <input
                type="radio"
                name="timeBudget"
                value={budget}
                checked={formData.timeBudget === budget}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    timeBudget: e.target.value as UserProfile["timeBudget"],
                  })
                }
                className="sr-only"
              />
              <span className="text-sm font-medium text-slate-700">{budget}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Skills <span className="text-red-500">*</span>
        </label>
        <MultiSelect
          options={skillOptions}
          selected={formData.skills}
          onChange={(skills) => setFormData({ ...formData, skills })}
          placeholder="Select your skills..."
        />
        {errors.skills && (
          <p className="mt-1 text-sm text-red-600">{errors.skills}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Causes <span className="text-red-500">*</span> (Max 3 recommended)
        </label>
        <MultiSelect
          options={causeOptions}
          selected={formData.causes}
          onChange={(causes) => setFormData({ ...formData, causes })}
          placeholder="Select causes you care about..."
          maxSelections={3}
        />
        {errors.causes && (
          <p className="mt-1 text-sm text-red-600">{errors.causes}</p>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          {showAdvanced ? "−" : "+"} Advanced Preferences
        </button>

        {showAdvanced && (
          <div className="mt-4 space-y-4 p-4 bg-slate-50 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Accessibility Needs
              </label>
              <MultiSelect
                options={accessibilityOptions}
                selected={formData.accessibility || []}
                onChange={(accessibility) =>
                  setFormData({ ...formData, accessibility })
                }
                placeholder="Select accessibility needs..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Name (Optional - for personalized messages)
              </label>
              <input
                type="text"
                value={formData.userName || ""}
                onChange={(e) =>
                  setFormData({ ...formData, userName: e.target.value })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Contact Email (Optional)
              </label>
              <input
                type="email"
                value={formData.contactEmail || ""}
                onChange={(e) =>
                  setFormData({ ...formData, contactEmail: e.target.value })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your.email@example.com"
              />
            </div>
          </div>
        )}
      </div>

      {errors.submit && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{errors.submit}</p>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        className="w-full"
      >
        Match Me
      </Button>
    </form>
  );
}
