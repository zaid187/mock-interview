import { currentUser } from "@clerk/nextjs/server";
import { Sparkles, ArrowRight, Shield, Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { GradientBackground } from "@/components/shared/gradient-background";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your InterviewAI dashboard",
};

export default async function DashboardPage() {
  const user = await currentUser();
  const displayName =
    user?.fullName ??
    user?.firstName ??
    user?.emailAddresses[0]?.emailAddress ??
    "there";

  return (
    <div className="relative">
      <GradientBackground className="opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-4">
            Phase 2 Complete — Authentication
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {displayName}
          </h1>
          <p className="mt-2 text-muted-foreground">
            Your account is authenticated and synced. The full dashboard arrives
            in Phase 3.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard className="p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="size-5 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold">Clerk Auth</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Google, GitHub, and email/password sign-in with protected routes.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="size-5 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold">Convex Sync</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              User profile synced to Convex database on sign-in.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="size-5 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold">Free Plan</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              3 interview credits included. Upgrade anytime in Phase 9.
            </p>
          </GlassCard>
        </div>

        <GlassCard className="mt-8 p-8">
          <h2 className="text-lg font-semibold">What&apos;s next?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Phase 3 builds the full dashboard with sidebar navigation, interview
            stats, and subscription overview.
          </p>
          <Link href="/">
            <Button className="mt-6">
              Back to home
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
