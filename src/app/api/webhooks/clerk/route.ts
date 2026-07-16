import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { ConvexHttpClient } from "convex/browser";
import type { NextRequest } from "next/server";
import { api } from "@convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function POST(req: NextRequest) {
  let event;

  try {
    event = await verifyWebhook(req);
  } catch (error) {
    console.error("Clerk webhook verification failed:", error);
    return new Response("Verification failed", { status: 400 });
  }

  const syncSecret = process.env.CLERK_WEBHOOK_SYNC_SECRET;
  if (!syncSecret) {
    console.error("CLERK_WEBHOOK_SYNC_SECRET is not configured");
    return new Response("Server misconfigured", { status: 500 });
  }

  try {
    if (event.type === "user.created" || event.type === "user.updated") {
      const { id, email_addresses, first_name, last_name, image_url } =
        event.data;

      const email = email_addresses[0]?.email_address ?? "";
      const name = [first_name, last_name].filter(Boolean).join(" ") || undefined;

      await convex.mutation(api.users.upsertFromWebhook, {
        webhookSecret: syncSecret,
        clerkId: id,
        email,
        name,
        imageUrl: image_url,
      });
    }

    if (event.type === "user.deleted") {
      const { id } = event.data;

      if (id) {
        await convex.mutation(api.users.upsertFromWebhook, {
          webhookSecret: syncSecret,
          clerkId: id,
          email: "",
          deleted: true,
        });
      }
    }
  } catch (error) {
    console.error("Clerk webhook processing failed:", error);
    return new Response("Processing failed", { status: 500 });
  }

  return new Response("OK", { status: 200 });
}
