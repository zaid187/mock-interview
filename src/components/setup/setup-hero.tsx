"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { APP_NAME } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/shared/glass-card";
import { GradientBackground } from "@/components/shared/gradient-background";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { isConvexConfigured } from "@/components/providers/convex-provider";

const setupItems = [
  { label: "Next.js 15+ App Router", done: true },
  { label: "React 19 + TypeScript", done: true },
  { label: "Tailwind CSS v4", done: true },
  { label: "shadcn/ui Components", done: true },
  { label: "Framer Motion", done: true },
  { label: "Convex Database Schema", done: true },
  { label: "Dark / Light Mode", done: true },
  { label: "Clerk Authentication", done: false, phase: "Phase 2" },
  { label: "Dashboard", done: false, phase: "Phase 3" },
] as const;

function ConvexStatus() {
  const configured = isConvexConfigured();
  const ping = useQuery(api.health.ping, configured ? {} : "skip");

  if (!configured) {
    return (
      <Badge variant="outline" className="border-amber-500/50 text-amber-500">
        Convex: Configure .env.local
      </Badge>
    );
  }

  if (ping === undefined) {
    return (
      <Badge variant="outline" className="animate-pulse">
        Convex: Connecting...
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="border-emerald-500/50 text-emerald-500">
      Convex: {ping.status}
    </Badge>
  );
}

export function SetupHero() {
  return (
    <div className="relative min-h-screen">
      <GradientBackground />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="size-4 text-primary-foreground" />
            </div>
            <span className="font-semibold tracking-tight">{APP_NAME}</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Badge variant="secondary" className="mb-6">
            Phase 1 Complete — Project Setup
          </Badge>
          <h1 className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
            AI Mock Interview SaaS
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Production-ready foundation initialized. Premium SaaS architecture with
            Next.js, Convex, shadcn/ui, and Framer Motion.
          </p>
          <div className="mt-8 flex justify-center">
            <ConvexStatus />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid gap-6 md:grid-cols-2"
        >
          <GlassCard className="p-8">
            <h2 className="text-lg font-semibold">Stack Initialized</h2>
            <ul className="mt-6 space-y-3">
              {setupItems.map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-sm">
                  {item.done ? (
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="size-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className={item.done ? "" : "text-muted-foreground"}>
                    {item.label}
                  </span>
                  {"phase" in item && item.phase && (
                    <Badge variant="outline" className="ml-auto text-xs">
                      {item.phase}
                    </Badge>
                  )}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-8">
            <h2 className="text-lg font-semibold">Quick Start</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-lg bg-muted/50 p-4 font-mono text-xs">
                <p className="text-muted-foreground"># Terminal 1 — Next.js</p>
                <p>npm run dev</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 font-mono text-xs">
                <p className="text-muted-foreground"># Terminal 2 — Convex</p>
                <p>npm run convex:dev</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 font-mono text-xs">
                <p className="text-muted-foreground"># Copy environment template</p>
                <p>cp .env.example .env.local</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center text-sm text-muted-foreground"
        >
          Confirm to proceed with Phase 2: Authentication (Clerk)
        </motion.div>
      </main>
    </div>
  );
}
