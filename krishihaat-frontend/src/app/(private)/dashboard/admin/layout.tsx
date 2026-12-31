"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const root = "/dashboard/admin";
const links = [["", "Overview"], ["/crops", "Manage crops"], ["/users", "Manage users"], ["/batches", "All batches"], ["/transactions", "Transactions"]];

export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { data } = authClient.useSession();

  async function logout() {
    const { error } = await authClient.signOut();
    if (!error) window.location.href = "/";
    else alert("Logout failed. Try again.");
  }
  const item = (href: string, label: string) => (
    <Link key={href} href={href} onClick={() => setOpen(false)}
      className={`block rounded-md px-3 py-2 ${path === href ? "bg-pg text-gold" : ""}`}>{label}</Link>
  );

  return (
    <div className="min-h-screen bg-mist font-sans text-ink md:flex">
      <aside className="flex flex-col bg-ds p-4 text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
        <div className="flex items-center justify-between">
          <span className="font-display text-xl">KrishiHaat</span>
          <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        </div>
        <nav className={`${open ? "flex" : "hidden"} mt-4 flex-1 flex-col md:flex`}>
          {links.map(([p, l]) => item(root + p, l))}
          <div className="mt-auto border-t border-white/20 pt-3">
            {item(`${root}/profile`, "Profile")}
            <button onClick={logout} className="w-full px-3 py-2 text-left text-gold">Logout</button>
          </div>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 md:px-8">
          <Link href="/" className="font-semibold text-pg">Home</Link>
          {data?.user && (
            <div className="min-w-0 text-right text-sm">
              <p className="truncate font-semibold">{data.user.name} · Admin</p>
              <p className="truncate text-xs text-slate">{data.user.email}</p>
            </div>
          )}
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
