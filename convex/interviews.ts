import { v } from "convex/values";
import { query } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const list = query({
  args: {
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("generating"),
        v.literal("ready"),
        v.literal("in_progress"),
        v.literal("completed"),
        v.literal("failed")
      )
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const limit = args.limit ?? 50;

    let interviewsQuery = ctx.db
      .query("interviews")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc");

    const interviews = await interviewsQuery.take(limit);

    const filtered = args.status
      ? interviews.filter((i) => i.status === args.status)
      : interviews;

    return await Promise.all(
      filtered.map(async (interview) => {
        const feedback = await ctx.db
          .query("feedback")
          .withIndex("by_interview", (q) => q.eq("interviewId", interview._id))
          .unique();

        return {
          _id: interview._id,
          title: interview.title,
          company: interview.company,
          status: interview.status,
          difficulty: interview.difficulty,
          interviewType: interview.interviewType,
          techStack: interview.techStack,
          createdAt: interview.createdAt,
          completedAt: interview.completedAt,
          score: feedback?.overallScore ?? null,
        };
      })
    );
  },
});
