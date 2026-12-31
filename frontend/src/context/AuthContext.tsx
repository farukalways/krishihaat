"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { authClient, useSession } from "@/lib/auth-client";
import type { Role, User } from "@/types";

interface AuthState {
  isLoggedIn: boolean;
  isLoading: boolean;
  role: Role;
  user: User | null;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isPending, refetch } = useSession();

  const sessionUser = data?.user as (User & { role?: Role }) | undefined;
  const role: Role = sessionUser?.role ?? "user";

  const value = useMemo<AuthState>(
    () => ({
      isLoggedIn: Boolean(sessionUser),
      isLoading: isPending,
      role,
      user: sessionUser ?? null,
      logout: async () => {
        await authClient.signOut();
        await refetch();
      },
      refreshSession: async () => {
        await refetch();
      },
    }),
    [sessionUser, isPending, role],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
