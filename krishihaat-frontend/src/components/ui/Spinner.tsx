export function Spinner({ className }: { className?: string }) {
  return (
    <svg className={`spinner ${className ?? "h-5 w-5"}`} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#1E2A1B" strokeOpacity=".3" strokeWidth="3" fill="none" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="#1E2A1B" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
