"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { authClient } from "@/lib/auth-client";

/** Starts Google sign-in on the backend; Google then sends the person back to `redirectTo`. */
export function GoogleButton({ redirectTo }: { redirectTo: string }) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        // Must be a full URL because the backend is a different origin from this site.
        callbackURL: `${window.location.origin}${redirectTo}`,
        errorCallbackURL: `${window.location.origin}/login`,
      });
      if (error) throw new Error(error.message);
    } catch {
      setBusy(false);
      toast.error("Google login is not available right now. Please use your email and password.");
    }
  };

  return (
    <Button variant="line" size="block" weight="semibold" onClick={start} disabled={busy} className="flex items-center justify-center gap-3 disabled:opacity-70">
      <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-8z" />
        <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.3 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
        <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.4V7H2.1a11 11 0 0 0 0 10z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.3 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
      </svg>
      {busy ? "Opening Google…" : "Continue with Google"}
    </Button>
  );
}
