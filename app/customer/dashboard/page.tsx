"use client"

import { useMemo, useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { WorkerCard } from "@/components/worker-card"
import { FilterBar, type FilterKey } from "@/components/filter-bar"
import { workers } from "@/lib/workers-data"
import { Badge } from "@/components/ui/badge"

export default function CustomerDashboardPage() {
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>([])

  const toggle = (key: FilterKey) =>
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    )

  const filtered = useMemo(() => {
    let list = [...workers]
    if (activeFilters.includes("availability")) {
      list = list.filter((w) => w.availability === "now")
    }
    if (activeFilters.includes("rating4plus")) {
      list = list.filter((w) => w.rating >= 4)
    }
    if (activeFilters.includes("priceLowHigh")) {
      list = list.sort((a, b) => a.hourlyRate - b.hourlyRate)
    } else if (activeFilters.includes("distance")) {
      list = list.sort((a, b) => a.distanceKm - b.distanceKm)
    } else if (activeFilters.includes("experience")) {
      list = list.sort((a, b) => b.experienceYears - a.experienceYears)
    } else {
      list = list.sort((a, b) => b.suitabilityScore - a.suitabilityScore)
    }
    return list
  }, [activeFilters])

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteNavbar />

      <main className="flex-1">
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <Badge
              variant="secondary"
              className="mb-3 border border-success/30 bg-success/10 text-success"
            >
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Job posted successfully
            </Badge>
            <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Top matches for{" "}
              <span className="text-primary">&ldquo;Kitchen sink leak repair&rdquo;</span>
            </h1>
            <p className="mt-2 max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
              We ranked nearby workers by skill match, distance, availability and rating. Tap{" "}
              <span className="font-medium text-foreground">Why this worker?</span> on any card
              to see exactly why they matched.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <FilterBar
            active={activeFilters}
            onToggle={toggle}
            onClear={() => setActiveFilters([])}
            resultCount={filtered.length}
          />

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-10 text-center">
              <p className="text-sm text-muted-foreground">
                No workers match the selected filters. Try removing a few.
              </p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((worker) => (
                <li key={worker.id}>
                  <WorkerCard worker={worker} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
