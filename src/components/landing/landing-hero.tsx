"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mic, Sparkles, Video } from "lucide-react";
import Link from "next/link";
import { Show, SignUpButton } from "@clerk/nextjs";
import { AuthHeader } from "@/components/auth/auth-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { GradientBackground } from "@/components/shared/gradient-background";
import { APP_NAME } from "@/lib/constants";
import { DEFAULT_AFTER_AUTH_URL } from "@/lib/auth/routes";

const features = [
  {
    icon: Video,
    title: "Streaming Avatar Interviews",
    description:
      "Practice with a lifelike AI interviewer that speaks questions in real time.",
  },
  {
    icon: Mic,
    title: "Voice-Powered Answers",
    description:
      "Answer naturally with speech recognition and live transcription.",
  },
  {
    icon: Sparkles,
    title: "AI Feedback & Scoring",
    description:
      "Get detailed feedback on communication, technical skills, and behavior.",
  },
];

export function LandingHero() {
  return (
    <div className="relative min-h-screen">
      <GradientBackground />
      <AuthHeader showNav />

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Badge variant="secondary" className="mb-6">
            AI-Powered Interview Preparation
          </Badge>
          <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">Ace your next interview</span>
            <br />
            with AI coaching
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            {APP_NAME} delivers realistic mock interviews with streaming avatars,
            personalized questions from your resume, and actionable feedback —
            so you walk in confident.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Show when="signed-out">
              <SignUpButton mode="redirect" forceRedirectUrl={DEFAULT_AFTER_AUTH_URL}>
                <Button size="lg" className="h-12 px-8 text-base">
                  Start free trial
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </SignUpButton>
              <Link href="/sign-in">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Sign in
                </Button>
              </Link>
            </Show>
            <Show when="signed-in">
              <Link href={DEFAULT_AFTER_AUTH_URL}>
                <Button size="lg" className="h-12 px-8 text-base">
                  Go to dashboard
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
            </Show>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              3 free interviews
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              Google & GitHub login
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24 grid gap-6 md:grid-cols-3"
          id="features"
        >
          {features.map((feature, index) => (
            <GlassCard key={feature.title} className="p-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="size-5 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center text-sm text-muted-foreground"
          id="pricing"
        >
          Full landing page, pricing, and FAQ coming in upcoming phases.
        </motion.div>
      </main>
    </div>
  );
}
