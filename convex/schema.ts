import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    stripeCustomerId: v.optional(v.string()),
    subscriptionTier: v.union(
      v.literal("free"),
      v.literal("pro"),
      v.literal("enterprise")
    ),
    interviewCredits: v.number(),
    totalInterviews: v.number(),
    averageScore: v.optional(v.number()),
    streak: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_email", ["email"]),

  interviews: defineTable({
    userId: v.id("users"),
    title: v.string(),
    company: v.optional(v.string()),
    experience: v.optional(v.string()),
    difficulty: v.union(
      v.literal("easy"),
      v.literal("medium"),
      v.literal("hard")
    ),
    interviewType: v.string(),
    techStack: v.array(v.string()),
    skills: v.array(v.string()),
    jobDescription: v.optional(v.string()),
    resumeText: v.optional(v.string()),
    extraNotes: v.optional(v.string()),
    status: v.union(
      v.literal("draft"),
      v.literal("generating"),
      v.literal("ready"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("failed")
    ),
    resumeFileId: v.optional(v.id("files")),
    jobDescriptionFileId: v.optional(v.id("files")),
    createdAt: v.number(),
    updatedAt: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_user_status", ["userId", "status"]),

  questions: defineTable({
    interviewId: v.id("interviews"),
    order: v.number(),
    question: v.string(),
    difficulty: v.string(),
    category: v.string(),
    expectedAnswer: v.optional(v.string()),
    hints: v.array(v.string()),
    evaluationRubric: v.optional(v.string()),
    timeLimit: v.number(),
    followUp: v.optional(v.string()),
  }).index("by_interview", ["interviewId"]),

  answers: defineTable({
    interviewId: v.id("interviews"),
    questionId: v.id("questions"),
    userId: v.id("users"),
    transcript: v.string(),
    duration: v.number(),
    confidence: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_interview", ["interviewId"])
    .index("by_question", ["questionId"]),

  feedback: defineTable({
    interviewId: v.id("interviews"),
    userId: v.id("users"),
    overallScore: v.number(),
    communication: v.number(),
    confidence: v.number(),
    technicalKnowledge: v.number(),
    problemSolving: v.number(),
    behavior: v.number(),
    strengths: v.array(v.string()),
    weaknesses: v.array(v.string()),
    improvements: v.array(v.string()),
    questionFeedback: v.array(
      v.object({
        questionId: v.id("questions"),
        score: v.number(),
        feedback: v.string(),
        suggestions: v.array(v.string()),
      })
    ),
    createdAt: v.number(),
  })
    .index("by_interview", ["interviewId"])
    .index("by_user", ["userId"]),

  subscriptions: defineTable({
    userId: v.id("users"),
    stripeSubscriptionId: v.string(),
    stripePriceId: v.string(),
    status: v.string(),
    currentPeriodStart: v.number(),
    currentPeriodEnd: v.number(),
    cancelAtPeriodEnd: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_stripe_subscription", ["stripeSubscriptionId"]),

  usage: defineTable({
    userId: v.id("users"),
    month: v.string(),
    interviewsCreated: v.number(),
    interviewsCompleted: v.number(),
    aiTokensUsed: v.number(),
    updatedAt: v.number(),
  }).index("by_user_month", ["userId", "month"]),

  files: defineTable({
    userId: v.id("users"),
    name: v.string(),
    type: v.string(),
    size: v.number(),
    storageId: v.id("_storage"),
    extractedText: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),
});
