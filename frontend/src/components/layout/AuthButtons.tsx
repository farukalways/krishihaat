import Link from "next/link";
import { cn } from "@/lib/cn";

/** Login / Register links. "bar" sits in the header, "drawer" fills the mobile menu. */
export function AuthButtons({ variant, onNavigate }: { variant: "bar" | "drawer"; onNavigate?: () => void }) {
  const bar = variant === "bar";
  return (
    <div className={cn(bar ? "hidden items-center gap-2 sm:flex" : "mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3")}>
      <Link
        href="/login"
        onClick={onNavigate}
        className={cn(
          "rounded-lg font-semibold text-pg",
          bar
            ? "px-3.5 py-2 text-sm transition-colors hover:bg-mist"
            : "border border-line py-2.5 text-center",
        )}
      >
        Login
      </Link>
      <Link
        href="/register"
        onClick={onNavigate}
        className={cn(
          "rounded-lg bg-pg font-semibold text-white",
          bar ? "px-3.5 py-2 text-sm transition-colors hover:bg-ds" : "py-2.5 text-center",
        )}
      >
        Register
      </Link>
    </div>
  );
}
