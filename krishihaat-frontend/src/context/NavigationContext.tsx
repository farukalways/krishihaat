"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const KEY = "kh:pages-visited";

interface NavigationState {
  /** True once the visitor has moved between pages inside the app in this tab. */
  canGoBack: boolean;
}

const NavigationContext = createContext<NavigationState>({ canGoBack: false });

/**
 * Counts page changes inside the app. A visitor who opened a deep link directly has nothing to go
 * back to, so Back sends them one level up instead of out of the site.
 */
export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const last = useRef<string | null>(null);
  const [visited, setVisited] = useState(0);

  useEffect(() => {
    if (last.current === pathname) return;
    const firstPage = last.current === null;
    last.current = pathname;
    let count = Number(sessionStorage.getItem(KEY) ?? 0);
    // A page load starts a new trail unless it is a reload of a page we already counted.
    count = firstPage ? Math.max(count, 1) : count + 1;
    sessionStorage.setItem(KEY, String(count));
    setVisited(count);
  }, [pathname]);

  const value = useMemo(() => ({ canGoBack: visited > 1 }), [visited]);
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export const useNavigation = () => useContext(NavigationContext);
