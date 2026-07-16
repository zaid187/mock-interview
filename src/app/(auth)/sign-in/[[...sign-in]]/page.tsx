import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import { DEFAULT_AFTER_AUTH_URL, DEFAULT_SIGN_UP_URL } from "@/lib/auth/routes";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your InterviewAI account",
};

export default function SignInPage() {
  return (
    <SignIn
      routing="path"
      path="/sign-in"
      signUpUrl={DEFAULT_SIGN_UP_URL}
      forceRedirectUrl={DEFAULT_AFTER_AUTH_URL}
      fallbackRedirectUrl={DEFAULT_AFTER_AUTH_URL}
    />
  );
}
