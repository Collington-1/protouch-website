const PATHS = {
  facebook:
    "M13.5 3h-2A5.5 5.5 0 0 0 6 8.5V11H4v4h2v6h4v-6h2.6l.9-4H10V8.5A1.5 1.5 0 0 1 11.5 7H14z",
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
  linkedin:
    "M6.5 9H3v12h3.5V9zM4.75 3.5A2 2 0 1 0 4.75 7.5 2 2 0 0 0 4.75 3.5zM21 14.3V21h-3.5v-6.3c0-1.5-.55-2.5-1.9-2.5-1.03 0-1.65.7-1.92 1.37-.1.24-.13.58-.13.92V21H10.1s.05-10.9 0-12h3.45v1.7c.46-.7 1.28-1.7 3.1-1.7 2.27 0 4.35 1.5 4.35 4.7z",
  x: "M18 2h3l-7.5 8.6L22 22h-6.7l-5.2-6.8L4 22H1l8-9.2L2 2h6.9l4.7 6.2L18 2z",
};

export default function SocialIcon({ name, className }) {
  const path = PATHS[name];
  if (!path) return null;

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={path} />
    </svg>
  );
}
