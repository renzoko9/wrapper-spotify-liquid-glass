interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const icons: Record<string, (size: number) => React.ReactNode> = {
  play: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M7.5 4.5a1.5 1.5 0 0 1 2.2-1.3l11 7a1.5 1.5 0 0 1 0 2.6l-11 7A1.5 1.5 0 0 1 7.5 19.5v-15z" fill="currentColor" />
    </svg>
  ),
  pause: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect x="5" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
      <rect x="14" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
    </svg>
  ),
  "skip-next": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M4.5 4.3a1.2 1.2 0 0 1 1.8-1l9.4 6.7a1.5 1.5 0 0 1 0 2.5L6.3 19.1a1.2 1.2 0 0 1-1.8-1V4.3z" fill="currentColor" />
      <rect x="17.5" y="4" width="3" height="16" rx="1.5" fill="currentColor" />
    </svg>
  ),
  "skip-previous": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M19.5 4.3a1.2 1.2 0 0 0-1.8-1l-9.4 6.7a1.5 1.5 0 0 0 0 2.5l9.4 6.6a1.2 1.2 0 0 0 1.8-1V4.3z" fill="currentColor" />
      <rect x="3.5" y="4" width="3" height="16" rx="1.5" fill="currentColor" />
    </svg>
  ),
  shuffle: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3h5v5" />
      <path d="M4 20L21 3" />
      <path d="M21 16v5h-5" />
      <path d="M15 15l6 6" />
      <path d="M4 4l5 5" />
    </svg>
  ),
  "repeat-off": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l3 3-3 3" />
      <path d="M3 11V9a4 4 0 0 1 4-4h13" />
      <path d="M7 22l-3-3 3-3" />
      <path d="M21 13v2a4 4 0 0 1-4 4H4" />
    </svg>
  ),
  "repeat-one": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l3 3-3 3" />
      <path d="M3 11V9a4 4 0 0 1 4-4h13" />
      <path d="M7 22l-3-3 3-3" />
      <path d="M21 13v2a4 4 0 0 1-4 4H4" />
      <text x="12" y="15" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontWeight="700" fontFamily="Inter, sans-serif">1</text>
    </svg>
  ),
  volume: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M10.5 4.5c.5-.4 1.2-.1 1.2.6v13.8c0 .7-.7 1-1.2.6L6.8 16H3.5A1.5 1.5 0 0 1 2 14.5v-5A1.5 1.5 0 0 1 3.5 8h3.3l3.7-3.5z" fill="currentColor" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  ),
  "volume-off": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M10.5 4.5c.5-.4 1.2-.1 1.2.6v13.8c0 .7-.7 1-1.2.6L6.8 16H3.5A1.5 1.5 0 0 1 2 14.5v-5A1.5 1.5 0 0 1 3.5 8h3.3l3.7-3.5z" fill="currentColor" />
      <line x1="21" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
      <line x1="15" y1="9" x2="21" y2="15" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  ),
  close: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <line x1="17" y1="7" x2="7" y2="17" />
      <line x1="7" y1="7" x2="17" y2="17" />
    </svg>
  ),
  minimize: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="12" x2="18" y2="12" />
    </svg>
  ),
  spotify: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381C8.64 5.801 15.6 6.001 20.04 8.4c.6.301.78 1.02.48 1.56-.301.42-1.02.599-1.44.72z" />
    </svg>
  ),
};

export function Icon({ name, size = 24, className = "" }: IconProps) {
  const renderIcon = icons[name];
  if (!renderIcon) return null;

  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {renderIcon(size)}
    </span>
  );
}
