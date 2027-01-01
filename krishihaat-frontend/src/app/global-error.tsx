"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/ErrorState";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="font-sans text-ink antialiased">
        <ErrorState
          code="500"
          title="Something went wrong"
          description="We couldn’t load KrishiHaat. Please try again, or return to the homepage."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
