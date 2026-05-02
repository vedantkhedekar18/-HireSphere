import Link from "next/link"
import {
  ArrowRight,
  ClipboardList,
  Search,
  CheckCircle2,
  Star,
  ShieldCheck,
  MapPin,
  Clock,
  Wrench,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

const steps = [
  {
    icon: ClipboardList,
    title: "Post your job",
    description:
      "Tell us what you need — plumbing, cleaning, electrical work — in under a minute.",
  },
  {
    icon: Search,
    title: "Get matched instantly",
    description:
      "Our smart matching ranks nearby workers by skill, distance, rating and availability.",
  },
  {
    icon: CheckCircle2,
    title: "Book with confidence",
    description:
      "Review profiles, see why each worker matched, and book the right pro in one tap.",
  },
]

const stats = [
  { label: "Verified workers", value: "12,400+" },
  { label: "Jobs completed", value: "98,000+" },
  { label: "Average rating", value: "4.8 ★" },
  { label: "Cities served", value: "32" },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background"
          />
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
            <div>
              <Badge
                variant="secondary"
                className="mb-5 border border-primary/20 bg-primary/5 text-primary"
              >
                Trusted by 100,000+ households
              </Badge>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Find Skilled Workers <span className="text-primary">Near You</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Book verified plumbers, electricians, carpenters, cleaners and more in minutes.
                Smart matching, transparent pricing, and a quality guarantee on every job.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-6 text-base">
                  <Link href="/customer/dashboard">
                    I Need a Worker
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                  <Link href="/worker/dashboard">I&apos;m a Worker</Link>
                </Button>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {s.label}
                    </dt>
                    <dd className="mt-1 text-xl font-semibold text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Visual card stack */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <Card className="relative z-20 border-primary/10 shadow-xl">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                        RK
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Rajesh Kumar</p>
                        <p className="text-xs text-muted-foreground">Plumber · 8 yrs exp</p>
                      </div>
                    </div>
                    <Badge className="bg-success text-success-foreground hover:bg-success">
                      Available Now
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-lg bg-secondary/60 p-2.5">
                      <div className="flex items-center justify-center gap-1 text-sm font-semibold text-foreground">
                        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                        4.8
                      </div>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                        Rating
                      </p>
                    </div>
                    <div className="rounded-lg bg-secondary/60 p-2.5">
                      <div className="flex items-center justify-center gap-1 text-sm font-semibold text-foreground">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        1.8 km
                      </div>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                        Distance
                      </p>
                    </div>
                    <div className="rounded-lg bg-secondary/60 p-2.5">
                      <div className="text-sm font-semibold text-foreground">₹350/hr</div>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                        Rate
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary">Suitability Score</span>
                      <span className="text-lg font-bold text-primary">94%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-primary/10">
                      <div className="h-full w-[94%] rounded-full bg-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="absolute -right-4 -top-6 z-10 hidden w-72 rotate-3 border-primary/10 shadow-lg sm:block">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/15 text-success">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Verified pro</p>
                      <p className="text-xs text-muted-foreground">ID & background checked</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="absolute -bottom-6 -left-4 z-10 hidden w-64 -rotate-3 border-primary/10 shadow-lg sm:block">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Booked in 90s</p>
                      <p className="text-xs text-muted-foreground">Average match time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                How it works
              </Badge>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Three simple steps to get the job done
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">
                From posting to booking, we&apos;ve made hiring trusted local pros effortless.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step, idx) => {
                const Icon = step.icon
                return (
                  <li key={step.title}>
                    <Card className="h-full border-border/70 transition-shadow hover:shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="text-sm font-semibold text-primary">
                            Step {idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {step.description}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* CTA strip */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <Card className="overflow-hidden border-primary/15 bg-primary text-primary-foreground">
              <CardContent className="flex flex-col items-start gap-6 p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                    <Wrench className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">
                      Ready to get started?
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-primary-foreground/85">
                      Join thousands of customers and skilled workers building trusted local
                      connections every day.
                    </p>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto">
                  <Button asChild size="lg" variant="secondary" className="h-11">
                    <Link href="/customer/dashboard">Find a worker</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-11 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  >
                    <Link href="/worker/dashboard">Become a worker</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
