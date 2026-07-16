import { query } from "./_generated/server";

export const ping = query({
  args: {},
  handler: async () => {
    return {
      status: "ok" as const,
      service: "mock-interview-api",
      timestamp: Date.now(),
    };
  },
});
