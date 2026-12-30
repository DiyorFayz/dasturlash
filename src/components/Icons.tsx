export function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Telegram3DIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tg-bg" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="tg-shine" x1="12" y1="6" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#tg-bg)" />
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#tg-shine)" />
      <path
        d="M34.2 14.3L11.6 23.1c-1.5.6-1.5 1.5-.3 1.9l5.8 1.8 13.4-8.5c.6-.4 1.2-.2.7.2L20.4 28.3l-.4 5.9c.6 0 .9-.3 1.2-.6l2.9-2.8 6 4.4c1.1.6 1.9.3 2.2-1l3.9-18.3c.4-1.6-.6-2.3-2-1.6z"
        fill="#FFFFFF"
      />
      <path
        d="M20.4 28.3l-.4 5.9c.6 0 .9-.3 1.2-.6l2.9-2.8-3.7-2.5z"
        fill="#BAE6FD"
      />
    </svg>
  );
}

export function Email3DIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mail-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="mail-flap" x1="12" y1="15" x2="36" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#mail-bg)" />
      <rect x="10" y="15" width="28" height="19" rx="4" fill="#EFF6FF" />
      <path
        d="M10 18.5C10 16.567 11.567 15 13.5 15h21C36.433 15 38 16.567 38 18.5v.8L24 27.6 10 19.3v-.8z"
        fill="url(#mail-flap)"
      />
      <path
        d="M10 19.3l14 8.3 14-8.3"
        stroke="#93C5FD"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Instagram3DIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ig-bg" x1="6" y1="42" x2="42" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
        <linearGradient id="ig-shine" x1="10" y1="6" x2="30" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#ig-bg)" />
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#ig-shine)" />
      <rect
        x="13"
        y="13"
        width="22"
        height="22"
        rx="6.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
      />
      <circle cx="24" cy="24" r="5.2" stroke="#FFFFFF" strokeWidth="2.4" />
      <circle cx="30.8" cy="17.2" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

export function Phone3DIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="phone-bg" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="phone-shine" x1="10" y1="6" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#phone-bg)" />
      <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#phone-shine)" />
      <path
        d="M17.6 13.5c.6-.5 1.5-.4 2 .2l2.4 3c.4.5.4 1.3-.1 1.8l-1.5 1.5c1.1 2.2 2.9 4 5.1 5.1l1.5-1.5c.5-.5 1.3-.5 1.8-.1l3 2.4c.6.5.7 1.4.2 2l-1.6 2c-.7.8-1.8 1.2-2.9 1-6.2-1.1-11.3-6.2-12.4-12.4-.2-1.1.2-2.2 1-2.9l1.5-2.1z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
