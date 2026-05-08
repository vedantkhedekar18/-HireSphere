import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Calendar,
  ArrowLeft,
} from "lucide-react"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getWorkerById } from "@/lib/workers-data"
import { cn } from "@/lib/utils"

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

export default async function WorkerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const worker = getWorkerById(id)
  if (!worker) notFound()

  const isAvailableNow = worker.availability === "now"

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteNavbar />

      <main className="flex-1 pb-28 lg:pb-12">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/customer/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to matches
          </Link>

          {/* Profile header */}
          <Card className="mt-4 overflow-hidden border-border/70">
            <div className="h-24 bg-gradient-to-r from-primary/15 via-primary/10 to-primary/5 sm:h-32" />
            <CardContent className="-mt-12 p-5 sm:-mt-16 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                  <div
                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-card bg-primary text-2xl font-bold text-primary-foreground shadow-sm sm:h-28 sm:w-28"
                    aria-label={`${worker.name} avatar placeholder`}
                  >
                    {worker.initials}
                  </div>
                  <div className="pb-1">
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {worker.name}
                      </h1>
                      <ShieldCheck
                        className="h-5 w-5 text-primary"
                        aria-label="Verified worker"
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="border border-primary/15 bg-primary/5 text-primary"
                      >
                        {worker.skill}
                      </Badge>
                      <Badge
                        className={cn(
                          isAvailableNow
                            ? "bg-success text-success-foreground hover:bg-success"
                            : "bg-warning text-warning-foreground hover:bg-warning",
                        )}
                      >
                        {isAvailableNow ? "Available Now" : "Available Later"}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {worker.experienceYears} years experience
                      </span>
                    </div>
                  </div>
                </div>
                <Button size="lg" className="hidden lg:inline-flex">
                  Book now · ₹{worker.hourlyRate}/hr
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {/* Left column */}
            <div className="space-y-6 lg:col-span-2">
              {/* Quick stats */}
              <Card>
                <CardContent className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                      <Star className="h-3.5 w-3.5" /> Rating
                    </div>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-xl font-semibold text-foreground">
                        {worker.rating.toFixed(1)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({worker.reviewsCount})
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                      <Wrench className="h-3.5 w-3.5" /> Rate
                    </div>
                    <div className="mt-1 text-xl font-semibold text-foreground">
                      ₹{worker.hourlyRate}
                      <span className="text-xs font-normal text-muted-foreground">/hr</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> Location
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-foreground">
                      {worker.location.split(",")[0]}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> Distance
                    </div>
                    <div className="mt-1 text-xl font-semibold text-foreground">
                      {worker.distanceKm} km
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardContent className="p-5">
                  <h2 className="text-base font-semibold text-foreground">Skills</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {worker.skills.map((s) => (
                      <li key={s}>
                        <Badge
                          variant="secondary"
                          className="border border-border bg-secondary/60 font-medium"
                        >
                          {s}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-foreground">
                      Reviews{" "}
                      <span className="text-sm font-normal text-muted-foreground">
                        ({worker.reviewsCount})
                      </span>
                    </h2>
                    <div className="flex items-center gap-2">
                      <StarRow value={worker.rating} />
                      <span className="text-sm font-semibold text-foreground">
                        {worker.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {worker.reviewTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="border border-primary/15 bg-primary/5 text-primary"
                      >
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Separator className="my-5" />

                  <ul className="space-y-5">
                    {worker.recentReviews.map((review, i) => (
                      <li key={i} className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                          {review.author
                            .split(" ")
                            .map((s) => s[0])
                            .join("")}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-foreground">
                              {review.author}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {review.timestamp}
                            </span>
                          </div>
                          <div className="mt-0.5">
                            <StarRow value={review.rating} size={12} />
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {review.comment}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Right column */}
            <div className="space-y-6">
              <Card>
                <CardContent className="space-y-4 p-5">
                  <h2 className="text-base font-semibold text-foreground">Details</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Location
                        </p>
                        <p className="font-medium text-foreground">{worker.location}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Working hours
                        </p>
                        <p className="font-medium text-foreground">{worker.workingHours}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Verification
                        </p>
                        <p className="font-medium text-foreground">
                          ID & background verified
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hidden lg:block">
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">
                    Typical response time
                  </p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    Under 10 minutes
                  </p>
                  <Button size="lg" className="mt-4 w-full">
                    Book now · ₹{worker.hourlyRate}/hr
                  </Button>
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Free cancellation up to 1 hour before
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky mobile book bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-1">
          <div>
            <p className="text-xs text-muted-foreground">Hourly rate</p>
            <p className="text-lg font-semibold text-foreground">₹{worker.hourlyRate}/hr</p>
          </div>
          <Button size="lg" className="flex-1 max-w-[60%]">
            Book now
          </Button>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
