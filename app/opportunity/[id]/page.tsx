"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Opportunity, UserProfile, OutreachMessage } from "@/lib/types";
import { opportunities } from "@/data/opportunities";
import { findSimilarOpportunities } from "@/lib/match";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { OpportunityCard } from "@/components/OpportunityCard";
import { ToastContainer } from "@/components/ui/Toast";
import {
  AVAILABILITY_LABELS,
  CAUSE_LABELS,
  SKILL_LABELS,
  ACCESSIBILITY_LABELS,
} from "@/lib/constants";
import { copyToClipboard, loadFromLocalStorage } from "@/lib/utils";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export default function OpportunityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [similar, setSimilar] = useState<Opportunity[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState<OutreachMessage | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [userName, setUserName] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const opp = opportunities.find((o) => o.id === params.id);
    if (!opp) {
      router.push("/opportunities");
      return;
    }
    setOpportunity(opp);
    setSimilar(findSimilarOpportunities(opp, 4));

    const profile = loadFromLocalStorage<UserProfile>("volunteer-profile");
    if (profile) {
      setUserProfile(profile);
      setUserName(profile.userName || "");
    }
  }, [params.id, router]);

  const addToast = (message: string, type: "success" | "error" | "info" = "info") => {
    const id = Date.now().toString();
    setToasts([...toasts, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(toasts.filter((t) => t.id !== id));
  };

  const handleGenerateMessage = async () => {
    if (!opportunity || !userProfile) {
      addToast("Please complete your profile first", "error");
      router.push("/match");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userProfile,
          opportunityId: opportunity.id,
          userName: userName || userProfile.userName,
          preferredSchedule,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate message");
      }

      const data = await response.json();
      setMessage(data);
    } catch (error) {
      console.error("Message generation error:", error);
      addToast("Failed to generate message. Please try again.", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await copyToClipboard(text);
      addToast(`${label} copied to clipboard!`, "success");
    } catch (error) {
      addToast("Failed to copy to clipboard", "error");
    }
  };

  if (!opportunity) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-slate-600">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          {" / "}
          <Link href="/results" className="hover:text-blue-600">
            Results
          </Link>
          {" / "}
          <span className="text-slate-900">{opportunity.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent>
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">
                    {opportunity.title}
                  </h1>
                  <p className="text-xl text-slate-600">{opportunity.organization}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-3">
                    Description
                  </h2>
                  <p className="text-slate-700 leading-relaxed">
                    {opportunity.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-3">
                    Impact
                  </h2>
                  <p className="text-slate-700 font-medium text-emerald-600">
                    {opportunity.impactStatement}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">
                      Location
                    </h3>
                    <p className="text-slate-600">
                      Ward {opportunity.ward} • {opportunity.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">
                      Time Commitment
                    </h3>
                    <p className="text-slate-600">{opportunity.timeCommitment}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">
                      Availability
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {opportunity.availabilityTypes.map((type) => (
                        <Badge key={type}>{AVAILABILITY_LABELS[type]}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">
                      Contact
                    </h3>
                    {opportunity.contact.method === "email" ? (
                      <a
                        href={`mailto:${opportunity.contact.value}`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        {opportunity.contact.value}
                      </a>
                    ) : (
                      <a
                        href={opportunity.contact.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Visit Website
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">
                    Skills Needed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.skillsNeeded.map((skill) => (
                      <Badge key={skill} variant="accent">
                        {SKILL_LABELS[skill] || skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">
                    Causes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.causes.map((cause) => (
                      <Badge key={cause} variant="secondary">
                        {CAUSE_LABELS[cause] || cause}
                      </Badge>
                    ))}
                  </div>
                </div>

                {opportunity.accessibility.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3">
                      Accessibility
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {opportunity.accessibility.map((acc) => (
                        <Badge key={acc} variant="primary">
                          {ACCESSIBILITY_LABELS[acc] || acc}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Similar Opportunities */}
            {similar.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Similar Opportunities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {similar.map((opp) => (
                    <OpportunityCard
                      key={opp.id}
                      opportunity={opp}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  Ready to Volunteer?
                </h2>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full mb-4"
                  onClick={() => setIsModalOpen(true)}
                >
                  I&apos;m Interested
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    const saved = loadFromLocalStorage<Opportunity[]>("saved-opportunities") || [];
                    saved.push(opportunity);
                    localStorage.setItem("saved-opportunities", JSON.stringify(saved));
                    addToast("Opportunity saved!", "success");
                  }}
                >
                  Save for Later
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Commitment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setMessage(null);
        }}
        title="Generate Outreach Message"
        size="lg"
      >
        <div className="space-y-4">
          {!message ? (
            <>
              <p className="text-slate-600">
                Tell us more to generate your personalized outreach message:
              </p>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Preferred Day/Time
                </label>
                <input
                  type="text"
                  value={preferredSchedule}
                  onChange={(e) => setPreferredSchedule(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Saturday mornings, weekday evenings"
                />
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleGenerateMessage}
                isLoading={isGenerating}
              >
                Generate Outreach Message
              </Button>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Subject Line
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message.subject}
                    readOnly
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(message.subject, "Subject")}
                  >
                    Copy
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Body
                </label>
                <textarea
                  value={message.body}
                  readOnly
                  rows={12}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 mb-2"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(message.body, "Email body")}
                  >
                    Copy Body
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      handleCopy(
                        `Subject: ${message.subject}\n\n${message.body}`,
                        "Full email"
                      )
                    }
                  >
                    Copy Full Email
                  </Button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-sm text-slate-600 mb-2">
                  Copy the message above and send it to:{" "}
                  {opportunity.contact.method === "email" ? (
                    <a
                      href={`mailto:${opportunity.contact.value}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {opportunity.contact.value}
                    </a>
                  ) : (
                    <a
                      href={opportunity.contact.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {opportunity.contact.value}
                    </a>
                  )}
                </p>
              </div>
            </>
          )}
        </div>
      </Modal>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
