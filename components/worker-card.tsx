"use client"

import Link from "next/link"
import { Star, MapPin, Clock, CheckCircle2, XCircle, Info } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { Worker } from "@/lib/workers-data"

function MatchRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className="flex items-center justify-between gap-4 text-xs">
      <span className="text-muted-foreground">{label}</span>
      {ok ? (
        <CheckCircle2 className="h-4 w-4 text-success" aria-label="Matched" />
      ) : (
        <XCircle className="h-4 w-4 text-muted-foreground" aria-label="Not matched" />
      )}
    </li>
  )
}

export function WorkerCard({ worker }: { worker: Worker }) {
  const isAvailableNow = worker.availability === "now"

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border-border/70 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
              {worker.initials}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-foreground">
                {worker.name}
              </h3>
              <div className="mt-0.5 flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className="border border-primary/15 bg-primary/5 text-primary"
                >
                  {worker.skill}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {worker.experienceYears} yrs
                </span>
              </div>
            </div>
          </div>
          <Badge
            className={cn(
              "shrink-0 whitespace-nowrap",
              isAvailableNow
                ? "bg-success text-success-foreground hover:bg-success"
                : "bg-warning text-warning-foreground hover:bg-warning",
            )}
          >
            {isAvailableNow ? "Available Now" : "Available Later"}
          </Badge>
        </div>

        {/* Suitability score */}
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-primary">Suitability Score</span>
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label="Why this worker?"
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full text-primary/70 transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <Info className="h-3.5 w-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="w-56 p-3">
                    <p className="mb-2 text-xs font-semibold text-foreground">
                      Why this worker?
                    </p>
                    <ul className="space-y-1.5">
                      <MatchRow ok={worker.whyMatch.skillMatch} label="Skill Match" />
                      <MatchRow ok={worker.whyMatch.distanceMatch} label="Distance" />
                      <MatchRow
                        ok={worker.whyMatch.availabilityMatch}
                        label="Availability"
                      />
                      <MatchRow ok={worker.whyMatch.ratingMatch} label="Rating" />
                    </ul>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-lg font-bold text-primary">
              {worker.suitabilityScore}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-primary/10">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${worker.suitabilityScore}%` }}
            />
          </div>
        </div>

        {/* Stats grid */}
        <dl className="grid grid-cols-3 gap-2">
          <div className="rounded-md bg-secondary/50 p-2.5">
            <dt className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              <Star className="h-3 w-3" /> Rating
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-foreground">
              {worker.rating.toFixed(1)}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                ({worker.reviewsCount})
              </span>
            </dd>
          </div>
          <div className="rounded-md bg-secondary/50 p-2.5">
            <dt className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              <MapPin className="h-3 w-3" /> Distance
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-foreground">
              {worker.distanceKm} km
            </dd>
          </div>
          <div className="rounded-md bg-secondary/50 p-2.5">
            <dt className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              <Clock className="h-3 w-3" /> Rate
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-foreground">
              ₹{worker.hourlyRate}
              <span className="text-xs font-normal text-muted-foreground">/hr</span>
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-auto flex gap-2 pt-1">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/worker/${worker.id}`}>View profile</Link>
          </Button>
          <Button asChild className="flex-1">
            <Link href={`/worker/${worker.id}`}>Book now</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
