// Small line icons for the Services section.
// Pick one with the `icon` field in data/content.js: "video", "design", "web" or "network".

const icons = {
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9 L15 12 L10 15 Z" />
    </>
  ),
  design: (
    <>
      <path d="M12 3 L19 10 L12 21 L5 10 Z" />
      <circle cx="12" cy="11" r="1.6" />
      <line x1="12" y1="12.6" x2="12" y2="21" />
    </>
  ),
  web: (
    <>
      <path d="M8 8 L3 12 L8 16" />
      <path d="M16 8 L21 12 L16 16" />
      <path d="M14 5 L10 19" />
    </>
  ),
  app: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M10.5 9.5 L9 11.2 L10.5 12.9" />
      <path d="M13.5 9.5 L15 11.2 L13.5 12.9" />
      <line x1="10.5" y1="18" x2="13.5" y2="18" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M11 7.3 L6 16.7" />
      <path d="M13 7.3 L18 16.7" />
      <path d="M7.5 19 H16.5" />
    </>
  ),
};

export default function ServiceIcon({ name }) {
  return (
    <svg
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
