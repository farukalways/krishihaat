import type { ReactNode } from "react";
import type { CropCategory } from "@/types";

const ART: Record<CropCategory, ReactNode> = {
  "Fruit": (
    <><circle cx="20" cy="24" r="11" fill="#C48C08"/><path d="M20 13c0-5 3-7 7-7-1 5-3 7-7 7z" fill="#1A3518"/></>
  ),
  "Vegetable": (
    <><path d="M20 36L9 14h22z" fill="#C48C08"/><path d="M14 14c0-6 3-8 6-8s6 2 6 8z" fill="#1A3518"/></>
  ),
  "Rice & Grain": (
    <><path d="M20 36V12" stroke="#1A3518" strokeWidth="3" strokeLinecap="round"/><g fill="#C48C08"><ellipse cx="14" cy="16" rx="3" ry="6" transform="rotate(-25 14 16)"/><ellipse cx="26" cy="16" rx="3" ry="6" transform="rotate(25 26 16)"/><ellipse cx="14" cy="26" rx="3" ry="6" transform="rotate(-25 14 26)"/><ellipse cx="26" cy="26" rx="3" ry="6" transform="rotate(25 26 26)"/></g></>
  ),
  "Fish": (
    <><path d="M5 20c6-9 17-9 22 0-5 9-16 9-22 0z" fill="#1A3518"/><path d="M27 20l9-7v14z" fill="#C48C08"/><circle cx="12" cy="18" r="1.800" fill="#fff"/></>
  ),
  "Honey & Dairy": (
    <><path d="M20 6s9 11 9 18a9 9 0 0 1-18 0c0-7 9-18 9-18z" fill="#C48C08"/><path d="M16 24a4 4 0 0 0 4 4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7"/></>
  ),
  "Spice": (
    <><path d="M8 28c0-12 10-20 24-20 0 14-8 22-20 22z" fill="#1A3518"/><path d="M12 28C18 20 24 16 30 12" stroke="#C48C08" strokeWidth="2.500" fill="none" strokeLinecap="round"/></>
  ),
};

export function CategoryIcon({ category, className }: { category: CropCategory; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {ART[category]}
    </svg>
  );
}
