"use client";

/**
 * SocialAuthButtons – Reusable social sign-in buttons for Google, Facebook,
 * and Apple. Used on both the login and register pages.
 *
 * Brand marks are inlined as SVG since lucide-react no longer ships brand
 * logos. Click handlers are stubbed (`onProvider`) so a real OAuth flow can be
 * wired in later (e.g. NextAuth/Auth.js `signIn(provider)`).
 */

type Provider = "google" | "facebook" | "apple";

interface SocialAuthButtonsProps {
  /** Verb shown in the label, e.g. "Sign in" or "Sign up". */
  action?: string;
  /** Invoked with the chosen provider when a button is clicked. */
  onProvider?: (provider: Provider) => void;
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.37 12.78c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.1-2.02-3.77-2.04-1.6-.16-3.13.94-3.94.94-.82 0-2.07-.92-3.4-.9-1.75.03-3.36 1.02-4.26 2.58-1.82 3.16-.47 7.83 1.3 10.39.86 1.25 1.89 2.66 3.24 2.61 1.3-.05 1.79-.84 3.36-.84 1.56 0 2 .84 3.37.81 1.39-.02 2.27-1.28 3.12-2.54.98-1.46 1.39-2.87 1.41-2.94-.03-.01-2.71-1.04-2.74-4.13zM13.9 5.18c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.56-.66.77-1.24 2-1.08 3.18 1.15.09 2.32-.59 3.03-1.46z"
      />
    </svg>
  );
}

export default function SocialAuthButtons({
  action = "Continue",
  onProvider,
}: SocialAuthButtonsProps) {
  const buttons: {
    provider: Provider;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { provider: "google", label: "Google", icon: <GoogleIcon /> },
    { provider: "facebook", label: "Facebook", icon: <FacebookIcon /> },
    { provider: "apple", label: "Apple", icon: <AppleIcon /> },
  ];

  return (
    <div className="space-y-3">
      {buttons.map(({ provider, label, icon }) => (
        <button
          key={provider}
          type="button"
          onClick={() => onProvider?.(provider)}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-orange-400 hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          {icon}
          <span>
            {action} with {label}
          </span>
        </button>
      ))}
    </div>
  );
}
