const icons = {
  calendar: <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M7 3v4m10-4v4M3 10h18" />
  </>,
  pin: <>
    <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </>,
  exam: <>
    <path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 11h8m-8 5h5" />
    <rect x="8" y="2" width="8" height="5" rx="1" />
  </>,
  doctor: <>
    <circle cx="10" cy="7" r="4" />
    <path d="M2 21v-2a6 6 0 0 1 6-6h4m6 1v7m-3.5-3.5h7" />
  </>,
  filter: <path d="M3 4h18l-7 8v6l-4 2v-8Z" />,
  search: <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m16 16 5 5" />
  </>,
  locate: <>
    <circle cx="12" cy="12" r="7" />
    <path d="M12 2v5m0 10v5M2 12h5m10 0h5" />
  </>,
  check: <path d="m5 12 4 4L19 6" />,
  info: <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5m0-8h.01" />
  </>,
};

export default function BookingIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      className="booking-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
