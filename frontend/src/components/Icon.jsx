const paths = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10',
  bell: 'M6 9a6 6 0 0112 0c0 7 3 7 3 8H3c0-1 3-1 3-8M10 21h4',
  users: 'M9 11a4 4 0 100-8 4 4 0 000 8M2 21c0-4 3-6 7-6s7 2 7 6M16 3a4 4 0 010 8M18 15c3 1 4 3 4 6',
  flag: 'M5 22V4M5 4h12l-2 4 2 4H5',
  pill: 'M10.5 20.5a5 5 0 01-7-7l10-10a5 5 0 017 7zM8.5 8.5l7 7',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6',
  camera: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 100-8 4 4 0 000 8',
  check: 'M5 12l5 5 9-10',
  alert: 'M12 3L2 21h20zM12 10v5M12 18v.5',
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
