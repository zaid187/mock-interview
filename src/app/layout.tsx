import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { ErrorBoundary } from "@/components/shared/error-boundary";
import { clerkAppearance } from "@/lib/clerk/appearance";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  keywords: [
    "mock interview",
    "AI interview",
    "job preparation",
    "interview practice",
    "career coaching",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <body className="min-h-full font-sans antialiased">
        <ClerkProvider appearance={clerkAppearance}>
          <AppProviders>
            <ErrorBoundary>{children}</ErrorBoundary>
          </AppProviders>
        </ClerkProvider>
      </body>
    </html>
  );
}
