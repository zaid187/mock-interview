import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";

const FREE_INTERVIEW_CREDITS = 3;

async function getUserByClerkId(
  ctx: QueryCtx | MutationCtx,
  clerkId: string
) {
  return await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
    .unique();
}

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    return await getUserByClerkId(ctx, identity.subject);
  },
});

export const syncCurrentUser = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const clerkId = identity.subject;
    const email = identity.email ?? "";
    const name = identity.name ?? undefined;
    const imageUrl = identity.pictureUrl ?? undefined;
    const now = Date.now();

    const existing = await getUserByClerkId(ctx, clerkId);

    if (existing) {
      await ctx.db.patch(existing._id, {
        email,
        name,
        imageUrl,
        updatedAt: now,
      });
      return existing._id;
    }

    return await ctx.db.insert("users", {
      clerkId,
      email,
      name,
      imageUrl,
      subscriptionTier: "free",
      interviewCredits: FREE_INTERVIEW_CREDITS,
      totalInterviews: 0,
      streak: 0,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const upsertFromWebhook = mutation({
  args: {
    webhookSecret: v.string(),
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    deleted: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const secret = process.env.CLERK_WEBHOOK_SYNC_SECRET;
    if (!secret || args.webhookSecret !== secret) {
      throw new Error("Unauthorized webhook sync");
    }

    const existing = await getUserByClerkId(ctx, args.clerkId);
    const now = Date.now();

    if (args.deleted) {
      if (existing) {
        await ctx.db.delete(existing._id);
      }
      return null;
    }

    if (existing) {
      await ctx.db.patch(existing._id, {
        email: args.email,
        name: args.name,
        imageUrl: args.imageUrl,
        updatedAt: now,
      });
      return existing._id;
    }

    return await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      name: args.name,
      imageUrl: args.imageUrl,
      subscriptionTier: "free",
      interviewCredits: FREE_INTERVIEW_CREDITS,
      totalInterviews: 0,
      streak: 0,
      createdAt: now,
      updatedAt: now,
    });
  },
});
