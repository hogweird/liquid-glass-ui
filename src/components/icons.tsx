// tiny line icons, 24x24, stroke = currentColor
const s = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const icons = {
  music: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </svg>
  ),
  photos: (
    <svg viewBox="0 0 24 24" {...s}>
      <circle cx="9" cy="10" r="5" />
      <circle cx="15" cy="10" r="5" />
      <circle cx="12" cy="15" r="5" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" {...s}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  folder: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" {...s}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
    </svg>
  ),
  pause: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1.2" />
      <rect x="14" y="4" width="4" height="16" rx="1.2" />
    </svg>
  ),
  prev: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 6v12L2.5 12zM21 6v12l-8.5-6z" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 6v12l8.5-6zM3 6v12l8.5-6z" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  torch: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M8 2h8v4l-2 4v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 6z" />
      <path d="M12 13v2" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <circle cx="12" cy="12.5" r="3.5" />
    </svg>
  ),
}
