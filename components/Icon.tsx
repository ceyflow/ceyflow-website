// Small line icons for the public site (24px grid, stroke = currentColor).
const P: Record<string, React.ReactNode> = {
  orders: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 9h10M7 13h6M15 16l1.5 1.5L19 15" /></>,
  customers: <><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5M16 5.5a3 3 0 010 5.6M17.5 14c1.6.6 2.6 2.2 3 5" /></>,
  suppliers: <><path d="M3 8l9-4 9 4-9 4-9-4z" /><path d="M3 8v8l9 4 9-4V8M12 12v8" /></>,
  complaints: <><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v3.5M12 13.5v.01" /></>,
  staff: <><rect x="4" y="3" width="16" height="18" rx="3" /><circle cx="12" cy="10" r="2.6" /><path d="M8 17c.6-2 2-3 4-3s3.4 1 4 3" /></>,
  delivery: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>,
  sms: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10 6h4M9 11h6M9 14h4" /></>,
  production: <><path d="M3 21V10l5 3v-3l5 3v-3l5 3V5h3v16z" /></>,
  whatsapp: <><path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1L4 20z" /><path d="M9 9.5c.3 2 2.2 4.2 5 5l1-1.3-1.8-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-1-1.8z" /></>,
  phone: <path d="M5 4h4l1.5 4.5-2.3 1.4a11 11 0 005.9 5.9l1.4-2.3L20 15v4a1.5 1.5 0 01-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 015 4z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  facebook: <path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 01.5-.5z" />,
  video: <><rect x="3" y="6" width="13" height="12" rx="3" /><path d="M16 10.5l5-3v9l-5-3" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M7 7l10 10M17 7L7 17" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  flag: <><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></>,
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof P | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}
