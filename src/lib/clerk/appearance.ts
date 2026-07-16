import { shadcn } from "@clerk/ui/themes";

export const clerkAppearance = {
  theme: shadcn,
  variables: {
    colorPrimary: "oklch(0.65 0.2 286)",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: "w-full",
    card: "shadow-none border-0 bg-transparent",
    headerTitle: "text-2xl font-bold tracking-tight",
    headerSubtitle: "text-muted-foreground",
    socialButtonsBlockButton:
      "border border-border bg-background hover:bg-accent transition-colors",
    formButtonPrimary:
      "bg-primary text-primary-foreground hover:bg-primary/90 transition-colors",
    footerActionLink: "text-primary hover:text-primary/80",
    formFieldInput:
      "border-border bg-background focus:ring-2 focus:ring-primary/20",
    identityPreviewEditButton: "text-primary",
  },
} as const;
