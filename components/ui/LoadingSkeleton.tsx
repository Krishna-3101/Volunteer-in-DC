import React from "react";
import { cn } from "@/lib/utils";

export function LoadingSkeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded bg-[length:200%_100%] animate-shimmer",
        className
      )}
      {...props}
    />
  );
}

export function OpportunityCardSkeleton() {
  return (
    <div className="glass rounded-2xl p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <LoadingSkeleton className="h-6 w-3/4 mb-3 rounded-lg" />
          <LoadingSkeleton className="h-4 w-1/2 rounded-lg" />
        </div>
        <LoadingSkeleton className="h-16 w-16 rounded-2xl" />
      </div>
      <div className="flex gap-2 mb-4">
        <LoadingSkeleton className="h-7 w-20 rounded-full" />
        <LoadingSkeleton className="h-7 w-20 rounded-full" />
        <LoadingSkeleton className="h-7 w-20 rounded-full" />
      </div>
      <LoadingSkeleton className="h-4 w-full mb-2 rounded-lg" />
      <LoadingSkeleton className="h-4 w-5/6 mb-4 rounded-lg" />
      <div className="flex gap-2 mb-4">
        <LoadingSkeleton className="h-6 w-24 rounded-full" />
        <LoadingSkeleton className="h-6 w-24 rounded-full" />
        <LoadingSkeleton className="h-6 w-24 rounded-full" />
      </div>
      <LoadingSkeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}
