"use client"

import { useState } from "react"
import Link from "next/link"
import { Briefcase, User, Wrench, Phone, Lock, Eye, EyeOff } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type Role = "customer" | "worker"

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("signup")
  const [role, setRole] = useState<Role>("customer")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col bg-secondary/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Work<span className="text-primary">Match</span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
          {/* Side panel */}
          <div className="hidden lg:block">
            <div className="rounded-2xl bg-primary p-8 text-primary-foreground shadow-lg">
              <Briefcase className="h-9 w-9" />
              <h2 className="mt-6 text-balance text-3xl font-bold leading-tight">
                Join thousands building trusted local connections.
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-primary-foreground/85">
                Whether you need a skilled hand or you&apos;re ready to grow your business, WorkMatch makes it effortless.
              </p>

              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
                  <div>
                    <p className="font-semibold">Verified profiles</p>
                    <p className="text-primary-foreground/80">Every worker is ID and background checked.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
                  <div>
                    <p className="font-semibold">Smart matching</p>
                    <p className="text-primary-foreground/80">Skill, distance, rating and availability — ranked.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
                  <div>
                    <p className="font-semibold">Transparent pricing</p>
                    <p className="text-primary-foreground/80">No surprises — see hourly rates upfront.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <Card className="border-border/70 shadow-md">
            <CardContent className="p-6 sm:p-8">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {mode === "signup" ? "Create your account" : "Welcome back"}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {mode === "signup"
                  ? "Sign up in seconds — choose your role to get started."
                  : "Log in to manage your bookings."}
              </p>

              <Tabs
                value={mode}
                onValueChange={(v) => setMode(v as "login" | "signup")}
                className="mt-6"
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signup">Sign up</TabsTrigger>
                  <TabsTrigger value="login">Log in</TabsTrigger>
                </TabsList>

                <TabsContent value="signup" className="mt-6">
                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    {/* Role selector */}
                    <div>
                      <Label className="text-sm font-medium">I&apos;m signing up as</Label>
                      <div
                        role="radiogroup"
                        aria-label="Account role"
                        className="mt-2 grid grid-cols-2 gap-3"
                      >
                        <RoleOption
                          icon={User}
                          label="Customer"
                          description="Book skilled workers"
                          selected={role === "customer"}
                          onSelect={() => setRole("customer")}
                        />
                        <RoleOption
                          icon={Wrench}
                          label="Worker"
                          description="Find local jobs"
                          selected={role === "worker"}
                          onSelect={() => setRole("worker")}
                        />
                      </div>
                    </div>

                    <Field id="signup-name" label="Full name">
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="e.g. Aarav Mehta"
                        autoComplete="name"
                        required
                      />
                    </Field>

                    <Field id="signup-phone" label="Phone number" icon={Phone}>
                      <Input
                        id="signup-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        className="pl-9"
                        required
                      />
                    </Field>

                    <Field id="signup-password" label="Password" icon={Lock}>
                      <Input
                        id="signup-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Min. 8 characters"
                        autoComplete="new-password"
                        className="pl-9 pr-10"
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </Field>

                    <Button type="submit" size="lg" className="w-full">
                      Create {role === "worker" ? "worker" : "customer"} account
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      By signing up you agree to our{" "}
                      <Link href="/" className="font-medium text-primary hover:underline">
                        Terms
                      </Link>{" "}
                      and{" "}
                      <Link href="/" className="font-medium text-primary hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                </TabsContent>

                <TabsContent value="login" className="mt-6">
                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <Label className="text-sm font-medium">Log in as</Label>
                      <div
                        role="radiogroup"
                        aria-label="Account role"
                        className="mt-2 grid grid-cols-2 gap-3"
                      >
                        <RoleOption
                          icon={User}
                          label="Customer"
                          description="Manage bookings"
                          selected={role === "customer"}
                          onSelect={() => setRole("customer")}
                        />
                        <RoleOption
                          icon={Wrench}
                          label="Worker"
                          description="Manage jobs"
                          selected={role === "worker"}
                          onSelect={() => setRole("worker")}
                        />
                      </div>
                    </div>

                    <Field id="login-phone" label="Phone number" icon={Phone}>
                      <Input
                        id="login-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        className="pl-9"
                        required
                      />
                    </Field>

                    <Field id="login-password" label="Password" icon={Lock}>
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Your password"
                        autoComplete="current-password"
                        className="pl-9 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </Field>

                    <div className="flex items-center justify-end">
                      <Link
                        href="/"
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Log in
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function RoleOption({
  icon: Icon,
  label,
  description,
  selected,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  description: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "group flex flex-col items-start gap-2 rounded-lg border p-3 text-left transition-all",
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border bg-background hover:border-primary/40 hover:bg-primary/5",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-md transition-colors",
          selected
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary",
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </button>
  )
}

function Field({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative mt-1.5">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        )}
        {children}
      </div>
    </div>
  )
}
