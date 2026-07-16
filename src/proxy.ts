import {
  clerkMiddleware,
  createRouteMatcher,
} from "@clerk/nextjs/server";
import {
  AUTH_ROUTES,
  DEFAULT_SIGN_IN_URL,
  PUBLIC_ROUTES,
} from "@/lib/auth/routes";

const isPublicRoute = createRouteMatcher([...PUBLIC_ROUTES]);
const isAuthRoute = createRouteMatcher([...AUTH_ROUTES]);

export default clerkMiddleware(async (auth, req) => {
  if (isAuthRoute(req)) {
    const { userId } = await auth();
    if (userId) {
      return Response.redirect(new URL("/dashboard", req.url));
    }
    return;
  }

  if (!isPublicRoute(req)) {
    await auth.protect({
      unauthenticatedUrl: DEFAULT_SIGN_IN_URL,
    });
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
