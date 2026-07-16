import { query } from "./_generated/server";
import { getCurrentMonthKey, requireUser } from "./lib/auth";

export const getOverview = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const monthKey = getCurrentMonthKey();

    const interviews = await ctx.db
      .query("interviews")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(5);

    const allInterviews = await ctx.db
      .query("interviews")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const completedCount = allInterviews.filter(
      (i) => i.status === "completed"
    ).length;

    const feedbackEntries = await ctx.db
      .query("feedback")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const averageScore =
      feedbackEntries.length > 0
        ? Math.round(
            feedbackEntries.reduce((sum, f) => sum + f.overallScore, 0) /
              feedbackEntries.length
          )
        : null;

    const usage = await ctx.db
      .query("usage")
      .withIndex("by_user_month", (q) =>
        q.eq("userId", user._id).eq("month", monthKey)
      )
      .unique();

    const recentInterviews = await Promise.all(
      interviews.map(async (interview) => {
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
          createdAt: interview.createdAt,
          completedAt: interview.completedAt,
          score: feedback?.overallScore ?? null,
        };
      })
    );

    return {
      user: {
        name: user.name,
        email: user.email,
        imageUrl: user.imageUrl,
        subscriptionTier: user.subscriptionTier,
        interviewCredits: user.interviewCredits,
        totalInterviews: user.totalInterviews,
        streak: user.streak ?? 0,
      },
      stats: {
        interviewCount: allInterviews.length,
        completedCount,
        averageScore,
        creditsRemaining: user.interviewCredits,
        streak: user.streak ?? 0,
      },
      usage: {
        month: monthKey,
        interviewsCreated: usage?.interviewsCreated ?? 0,
        interviewsCompleted: usage?.interviewsCompleted ?? 0,
        aiTokensUsed: usage?.aiTokensUsed ?? 0,
      },
      recentInterviews,
    };
  },
});
