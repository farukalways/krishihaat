"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import UserNavbar from "@/components/sheard/Navber";

const root = "/dashboard/user";
const links = [
  [root, "Overview"],
  [`${root}/orders`, "My orders"],
  [`${root}/payments`, "Payment history"],
  [`${root}/profile`, "Profile"],
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
    setLeaving(true);
    setFailed(false);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
      window.location.href = "/";
    } catch {
      setFailed(true);
      setLeaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-mist font-sans text-ink md:flex">
      <aside className="flex flex-col bg-ds p-4 text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
        <div className="flex items-center justify-between">
          <span className="font-display text-xl">KrishiHaat</span>
          <button
            className="md:hidden"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
        <nav
          className={`${open ? "flex" : "hidden"} mt-4 flex-1 flex-col md:flex`}
        >
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2 ${path === href ? "bg-pg text-gold" : ""}`}
            >
              {label}
            </Link>
          ))}
          <div className="mt-auto border-t border-white/20 pt-3">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2"
            >
              Back to site
            </Link>
            <button
              onClick={logout}
              disabled={leaving}
              className="block w-full rounded-md px-3 py-2 text-left text-gold disabled:opacity-50"
            >
              {leaving ? "Logging out…" : "Logout"}
            </button>
            {failed && (
              <p className="px-3 text-sm text-red-300">
                Logout failed. Try again.
              </p>
            )}
          </div>
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <UserNavbar />
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
