export type IconName = "logo" | "avatar" | "check" | "pin" | "cal" | "shield" | "arrow" | "search";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}
