/** Shared SVG symbols, rendered once in the root layout and used through <Icon name="..." />. */
export function SvgSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="logo" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="10" fill="#1A3518" />
          <path d="M9 17h22l-2.6 12.2a2 2 0 0 1-2 1.6H13.6a2 2 0 0 1-2-1.6z" fill="#fff" opacity=".92" />
          <path d="M13 17c0-7 4-11 14-12-.5 8-4.5 12-12 12z" fill="#C48C08" />
          <path d="M15 16c3-3 6-5 9-7" stroke="#1A3518" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M14 22v5M20 22v5M26 22v5" stroke="#1A3518" strokeWidth="1.3" strokeLinecap="round" />
        </symbol>
        <symbol id="avatar" viewBox="0 0 40 40">
          <rect width="40" height="40" fill="#DDE7D6" />
          <circle cx="20" cy="15" r="7" fill="#1A3518" />
          <path d="M5 40c1-9 7-14 15-14s14 5 15 14z" fill="#C48C08" />
        </symbol>
        <symbol id="check" viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pin" viewBox="0 0 24 24">
          <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="10" r="2.5" fill="currentColor" />
        </symbol>
        <symbol id="cal" viewBox="0 0 24 24">
          <rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 10h16M9 3v4M15 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
        <symbol id="shield" viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
