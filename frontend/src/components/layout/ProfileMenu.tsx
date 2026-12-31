"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { useAuth } from "@/context/AuthContext";
import { useDismiss } from "@/hooks/useDismiss";
import { DASHBOARD_HREF, ROLE_LABEL } from "@/lib/constants";

const ROLE_TONE = { user: "green", operator: "brown", admin: "dark" } as const;

export function ProfileMenu() {
  const { user, role, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(wrap, open, close);

  if (!user) return null;

  return (
    <div ref={wrap} className="relative">
      <button
        id="profileBtn"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-line bg-white p-0.5 pr-3 transition-shadow hover:shadow-sm"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="menu"
      >
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt="Profile photo"
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <svg
            className="h-8 w-8 overflow-hidden rounded-full"
            role="img"
            aria-label="Profile photo"
          >
            <use href="#avatar" />
          </svg>
        )}
        <svg
          className="h-3 w-3 text-slate"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path
            d="M2 4l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <div
        id="menu"
        className={`profile-menu ${open ? "" : "closed"} absolute right-0 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-xl`}
        role="menu"
        aria-labelledby="profileBtn"
      >
        <div className="border-b border-line px-3 pb-3 pt-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-xs text-slate">{user.email}</p>
          <Badge tone={ROLE_TONE[role]} icon="check" className="mt-2">
            {ROLE_LABEL[role]}
          </Badge>
        </div>
        <Link
          href={DASHBOARD_HREF[role]}
          role="menuitem"
          onClick={close}
          className="mt-1 block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-mist"
        >
          Dashboard
        </Link>
        <button
          role="menuitem"
          onClick={() => {
            logout();
            close();
          }}
          className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate hover:bg-mist"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
