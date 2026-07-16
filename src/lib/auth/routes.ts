export const PUBLIC_ROUTES = [
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
] as const;

export const AUTH_ROUTES = ["/sign-in(.*)", "/sign-up(.*)"] as const;

export const PROTECTED_ROUTES = [
  "/dashboard(.*)",
  "/interviews(.*)",
  "/feedback(.*)",
  "/billing(.*)",
  "/settings(.*)",
  "/profile(.*)",
] as const;

export const DEFAULT_SIGN_IN_URL = "/sign-in";
export const DEFAULT_SIGN_UP_URL = "/sign-up";
export const DEFAULT_AFTER_AUTH_URL = "/dashboard";
