"use client"

import { useState } from "react"
import {
  Pencil,
  MapPin,
  IndianRupee,
  Star,
  TrendingUp,
  Briefcase,
  Clock,
  Check,
  X,
} from "lucide-react"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import {
  incomingJobRequests,
  workerOwnReviews,
  getWorkerById,
} from "@/lib/workers-data"

const profile = getWorkerById("rajesh-kumar")!

function StarRow({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          width={size}
          height={size}
          className={cn(
            "shrink-0",
            n <= Math.round(value)
              ? "fill-warning text-warning"
              : "fill-muted text-muted-foreground/40",
          )}
        />
      ))}
    </div>
  )
}

export default function WorkerDashboardPage() {
  const [active, setActive] = useState(true)
  const [requests, setRequests] = useState(incomingJobRequests)
  const [decisions, setDecisions] = useState<Record<string, "accepted" | "rejected">>({})

  const decide = (id: string, action: "accepted" | "rejected") => {
    setDecisions((d) => ({ ...d, [id]: action }))
  }

  const stats = [
    { label: "Jobs this month", value: "24", icon: Briefcase },
    { label: "Earnings (MTD)", value: "₹38,400", icon: TrendingUp },
    { label: "Avg. response", value: "8 min", icon: Clock },
    { label: "Rating", value: `${profile.rating.toFixed(1)} ★`, icon: Star },
  ]

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteNavbar />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
          {/* Profile header card */}
          <Card>
            <CardContent className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  {profile.initials}
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    Welcome back, {profile.name.split(" ")[0]}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" /> {profile.skill}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {profile.location}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <IndianRupee className="h-3.5 w-3.5" />
                      {profile.hourlyRate}/hr
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Active/Inactive toggle */}
                <div
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-lg border px-4 py-2.5 transition-colors",
                    active
                      ? "border-success/30 bg-success/5"
                      : "border-destructive/30 bg-destructive/5",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex h-2 w-2 rounded-full",
                        active ? "bg-success" : "bg-destructive",
                      )}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-foreground">
                      {active ? "Active" : "Inactive"}
                    </span>
                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      {active ? "Receiving jobs" : "Not receiving jobs"}
                    </span>
                  </div>
                  <Switch
                    checked={active}
                    onCheckedChange={setActive}
                    aria-label="Toggle active status"
                    className={cn(
                      active
                        ? "data-[state=checked]:bg-success"
                        : "data-[state=unchecked]:bg-destructive",
                    )}
                  />
                </div>

                <Button variant="outline" className="gap-2">
                  <Pencil className="h-4 w-4" />
                  Edit profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon
              return (
                <li key={s.label}>
                  <Card>
                    <CardContent className="flex items-center gap-3 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          {s.label}
                        </p>
                        <p className="text-lg font-semibold text-foreground">{s.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              )
            })}
          </ul>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Job requests */}
            <section className="lg:col-span-2" aria-labelledby="job-requests-heading">
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2
                        id="job-requests-heading"
                        className="text-base font-semibold text-foreground"
                      >
                        Incoming job requests
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {requests.length} new requests near you
                      </p>
                    </div>
                    {!active && (
                      <Badge variant="secondary" className="bg-destructive/10 text-destructive">
                        You&apos;re inactive
                      </Badge>
                    )}
                  </div>

                  <ul className="mt-4 space-y-3">
                    {requests.map((req) => {
                      const decision = decisions[req.id]
                      return (
                        <li key={req.id}>
                          <div
                            className={cn(
                              "rounded-lg border p-4 transition-colors",
                              decision === "accepted"
                                ? "border-success/30 bg-success/5"
                                : decision === "rejected"
                                  ? "border-destructive/20 bg-destructive/5 opacity-70"
                                  : "border-border bg-card hover:border-primary/30",
                            )}
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex min-w-0 items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                  {req.customerInitials}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-foreground">
                                    {req.jobTitle}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    From {req.customerName} · {req.postedAt}
                                  </p>
                                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1">
                                      <MapPin className="h-3 w-3" /> {req.location} ·{" "}
                                      {req.distanceKm} km
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                                      <IndianRupee className="h-3 w-3" /> Budget ₹{req.budget}
                                    </span>
                                  </div>
                                  <p className="mt-2 text-sm text-muted-foreground">
                                    {req.description}
                                  </p>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch lg:flex-row">
                                {decision ? (
                                  <Badge
                                    className={cn(
                                      "justify-center capitalize",
                                      decision === "accepted"
                                        ? "bg-success text-success-foreground hover:bg-success"
                                        : "bg-destructive text-destructive-foreground hover:bg-destructive",
                                    )}
                                  >
                                    {decision}
                                  </Badge>
                                ) : (
                                  <>
                                    <Button
                                      size="sm"
                                      onClick={() => decide(req.id, "accepted")}
                                      className="gap-1"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                      Accept
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => decide(req.id, "rejected")}
                                      className="gap-1"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                      Reject
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Reviews received */}
            <section aria-labelledby="reviews-heading">
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h2
                      id="reviews-heading"
                      className="text-base font-semibold text-foreground"
                    >
                      Reviews received
                    </h2>
                    <Badge
                      variant="secondary"
                      className="border border-primary/15 bg-primary/5 text-primary"
                    >
                      {profile.rating.toFixed(1)} ★ avg
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-4">
                    {workerOwnReviews.map((r) => (
                      <li key={r.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                            {r.authorInitials}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-foreground">
                                {r.author}
                              </p>
                              <span className="text-xs text-muted-foreground">
                                {r.timestamp}
                              </span>
                            </div>
                            <div className="mt-0.5 flex items-center gap-2">
                              <StarRow value={r.rating} size={12} />
                              <span className="text-xs text-muted-foreground">· {r.job}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                              {r.comment}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
