import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import {
  DEFAULT_AFTER_AUTH_URL,
  DEFAULT_SIGN_IN_URL,
} from "@/lib/auth/routes";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your InterviewAI account",
};

export default function SignUpPage() {
  return (
    <SignUp
      routing="path"
      path="/sign-up"
      signInUrl={DEFAULT_SIGN_IN_URL}
      forceRedirectUrl={DEFAULT_AFTER_AUTH_URL}
      fallbackRedirectUrl={DEFAULT_AFTER_AUTH_URL}
    />
  );
}
