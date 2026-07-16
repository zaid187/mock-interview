import type { PricingPlan } from "@/types";

export const APP_NAME = "InterviewAI";
export const APP_DESCRIPTION =
  "AI-powered mock interviews with real-time feedback, streaming avatars, and personalized coaching.";

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "Perfect for getting started with AI mock interviews.",
    price: 0,
    interval: "month",
    interviewLimit: 3,
    features: [
      "3 interviews per month",
      "Basic AI feedback",
      "Resume upload",
      "Question generation",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For serious job seekers preparing for top roles.",
    price: 29,
    interval: "month",
    interviewLimit: 30,
    highlighted: true,
    features: [
      "30 interviews per month",
      "Advanced AI feedback & scoring",
      "Streaming avatar interviews",
      "PDF feedback export",
      "Priority support",
      "Interview history & analytics",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For teams and bootcamps scaling interview prep.",
    price: 99,
    interval: "month",
    interviewLimit: -1,
    features: [
      "Unlimited interviews",
      "Team dashboard",
      "Custom branding",
      "API access",
      "Dedicated support",
      "SSO & admin controls",
    ],
  },
];

export const INTERVIEW_TYPES = [
  "Technical",
  "Behavioral",
  "System Design",
  "Mixed",
  "Leadership",
  "Product",
] as const;

export const EXPERIENCE_LEVELS = [
  "Intern",
  "Junior",
  "Mid-Level",
  "Senior",
  "Staff",
  "Principal",
] as const;

export const DIFFICULTY_LEVELS = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
] as const;
