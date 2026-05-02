"use client"

import { Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type FilterKey =
  | "availability"
  | "priceLowHigh"
  | "experience"
  | "rating4plus"
  | "distance"

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "availability", label: "Availability" },
  { key: "priceLowHigh", label: "Price: Low → High" },
  { key: "experience", label: "Experience" },
  { key: "rating4plus", label: "Rating 4★+" },
  { key: "distance", label: "Distance" },
]

type Props = {
  active: FilterKey[]
  onToggle: (key: FilterKey) => void
  onClear: () => void
  resultCount: number
}

export function FilterBar({ active, onToggle, onClear, resultCount }: Props) {
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Filter className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-medium text-foreground">Filters</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{resultCount} matches</span>
        </div>
        {active.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-8 self-start text-xs text-muted-foreground hover:text-foreground sm:self-auto"
          >
            <X className="mr-1 h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = active.includes(f.key)
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => onToggle(f.key)}
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
              )}
            >
              {f.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
