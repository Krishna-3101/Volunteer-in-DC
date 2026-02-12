import Link from "next/link";
import { Opportunity } from "@/lib/types";
import { Card, CardContent, CardFooter } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { MapPin, Clock, Sparkles, Building2 } from "@/components/icons";
import {
  AVAILABILITY_LABELS,
  CAUSE_LABELS,
  SKILL_LABELS,
} from "@/lib/constants";

interface OpportunityCardProps {
  opportunity: Opportunity;
  showMatchReason?: string;
  matchScore?: number;
  variant?: "default" | "compact";
}

export function OpportunityCard({
  opportunity,
  showMatchReason,
  matchScore,
  variant = "default",
}: OpportunityCardProps) {
  if (variant === "compact") {
    return (
      <Card className="relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/5 to-purple-400/5 rounded-full blur-2xl"></div>
        <CardContent className="relative z-10">
          <Link href={`/opportunity/${opportunity.id}`}>
            <h3 className="text-lg font-bold text-slate-900 mb-2 hover:text-blue-600 transition-colors group-hover:translate-x-1 inline-block">
              {opportunity.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-3 h-3 text-slate-400" />
            <p className="text-sm text-slate-600">{opportunity.organization}</p>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="primary" className="text-xs">
              <MapPin className="w-3 h-3 inline mr-1" />
              Ward {opportunity.ward}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              <Clock className="w-3 h-3 inline mr-1" />
              {opportunity.timeCommitment}
            </Badge>
            {opportunity.availabilityTypes.slice(0, 2).map((type) => (
              <Badge key={type} className="text-xs">{AVAILABILITY_LABELS[type]}</Badge>
            ))}
          </div>
          <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed">
            {opportunity.description}
          </p>
        </CardContent>
        <CardFooter className="relative z-10">
          <Link href={`/opportunity/${opportunity.id}`} className="w-full">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden group">
      {/* Gradient Background Effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-emerald-400/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
      
      <CardContent className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
              {opportunity.title}
            </h3>
            <div className="flex items-center gap-2 text-slate-600 mb-3">
              <Building2 className="w-4 h-4" />
              <p className="text-sm font-medium">{opportunity.organization}</p>
            </div>
          </div>
          {matchScore !== undefined && (
            <div className="text-right ml-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/50">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{matchScore}</div>
                  <div className="text-xs text-blue-100">Match</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="primary" className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            Ward {opportunity.ward}
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {opportunity.timeCommitment}
          </Badge>
          {opportunity.availabilityTypes.map((type) => (
            <Badge key={type}>{AVAILABILITY_LABELS[type]}</Badge>
          ))}
        </div>

        <p className="text-slate-700 mb-4 leading-relaxed">{opportunity.description}</p>

        {showMatchReason && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-600 p-4 mb-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-semibold text-blue-900">Why this match:</p>
            </div>
            <p className="text-sm text-blue-800 leading-relaxed">{showMatchReason}</p>
          </div>
        )}

        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-700 mb-2">Skills Needed:</p>
          <div className="flex flex-wrap gap-2">
            {opportunity.skillsNeeded.map((skill) => (
              <Badge key={skill} variant="accent">
                {SKILL_LABELS[skill] || skill}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-700 mb-2">Causes:</p>
          <div className="flex flex-wrap gap-2">
            {opportunity.causes.map((cause) => (
              <Badge key={cause} variant="secondary">
                {CAUSE_LABELS[cause] || cause}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex gap-3 w-full relative z-10">
          <Link href={`/opportunity/${opportunity.id}`} className="flex-1">
            <Button variant="primary" className="w-full">
              View Details
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
