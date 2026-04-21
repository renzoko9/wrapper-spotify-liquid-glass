interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const solid = {
  fill: "currentColor",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const line = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const icons: Record<string, (size: number) => React.ReactNode> = {
  play: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...solid} strokeWidth={4}>
      <path d="M8 6v12l10 -6z" />
    </svg>
  ),
  pause: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...solid}>
      <rect x="6" y="5" width="4" height="14" rx="1.2" />
      <rect x="14" y="5" width="4" height="14" rx="1.2" />
    </svg>
  ),
  "skip-next": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...solid} strokeWidth={4}>
      <path d="M4 6v12l7.5 -6z" />
      <path d="M13.5 6v12l7.5 -6z" />
    </svg>
  ),
  "skip-previous": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...solid} strokeWidth={4}>
      <path d="M20 6v12l-7.5 -6z" />
      <path d="M10.5 6v12l-7.5 -6z" />
    </svg>
  ),
  shuffle: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M18 4l3 3l-3 3" />
      <path d="M18 20l3 -3l-3 -3" />
      <path d="M3 7h3a5 5 0 0 1 5 5a5 5 0 0 0 5 5h5" />
      <path d="M21 7h-5a4.978 4.978 0 0 0 -3 1" />
      <path d="M3 17h5a4.978 4.978 0 0 0 3 -1" />
    </svg>
  ),
  "repeat-off": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3" />
      <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3" />
    </svg>
  ),
  "repeat-one": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3" />
      <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3" />
      <path d="M11 11l1 -1v4" />
    </svg>
  ),
  volume: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a0.8 0.8 0 0 1 1.5 .5v14a0.8 0.8 0 0 1 -1.5 .5z"
        {...solid}
      />
      <path d="M15 8a5 5 0 0 1 0 8" {...line} />
      <path d="M17.7 5a9 9 0 0 1 0 14" {...line} />
    </svg>
  ),
  "volume-off": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a0.8 0.8 0 0 1 1.5 .5v14a0.8 0.8 0 0 1 -1.5 .5z"
        {...solid}
      />
      <path d="M16 10l4 4" {...line} />
      <path d="M20 10l-4 4" {...line} />
    </svg>
  ),
  close: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </svg>
  ),
  minimize: (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M5 12h14" />
    </svg>
  ),
  "arrows-minimize": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M5 9h4v-4" />
      <path d="M3 3l6 6" />
      <path d="M5 15h4v4" />
      <path d="M3 21l6 -6" />
      <path d="M19 9h-4v-4" />
      <path d="M21 3l-6 6" />
      <path d="M19 15h-4v4" />
      <path d="M21 21l-6 -6" />
    </svg>
  ),
  "arrows-maximize": (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...line}>
      <path d="M8 4h-4v4" />
      <path d="M4 4l6 6" />
      <path d="M16 4h4v4" />
      <path d="M14 10l6 -6" />
      <path d="M8 20h-4v-4" />
      <path d="M4 20l6 -6" />
      <path d="M16 20h4v-4" />
      <path d="M14 14l6 6" />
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
