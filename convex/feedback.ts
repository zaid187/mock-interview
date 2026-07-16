import { query } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);

    const feedbackEntries = await ctx.db
      .query("feedback")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .collect();

    return await Promise.all(
      feedbackEntries.map(async (feedback) => {
        const interview = await ctx.db.get(feedback.interviewId);

        return {
          _id: feedback._id,
          interviewId: feedback.interviewId,
          title: interview?.title ?? "Unknown Interview",
          company: interview?.company,
          overallScore: feedback.overallScore,
          communication: feedback.communication,
          technicalKnowledge: feedback.technicalKnowledge,
          problemSolving: feedback.problemSolving,
          strengths: feedback.strengths,
          weaknesses: feedback.weaknesses,
          createdAt: feedback.createdAt,
        };
      })
    );
  },
});
