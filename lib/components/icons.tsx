export type IconName =
  | "arrow"
  | "chevron-down"
  | "close"
  | "menu"
  | "check-circle"
  | "code"
  | "mobile"
  | "cart"
  | "layers"
  | "chat"
  | "globe";

type IconProps = {
  name: IconName | string;
  size?: number;
  className?: string;
};

function renderPaths(name: string) {
  switch (name) {
    case "arrow":
      return <path d="M5 12h14M13 6l6 6-6 6" />;
    case "chevron-down":
      return <path d="M6 9l6 6 6-6" />;
    case "close":
      return <path d="M6 6l12 12M18 6L6 18" />;
    case "menu":
      return <path d="M4 7h16M4 12h16M4 17h16" />;
    case "check-circle":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12.5l2.7 2.7L16 9.5" />
        </>
      );
    case "code":
      return <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />;
    case "mobile":
      return (
        <>
          <rect x="7" y="3" width="10" height="18" rx="2.5" />
          <path d="M11 18h2" />
        </>
      );
    case "cart":
      return (
        <>
          <path d="M3 4h2.5l2 11h10l2-8H7" />
          <circle cx="9" cy="19.5" r="1.2" />
          <circle cx="17" cy="19.5" r="1.2" />
        </>
      );
    case "layers":
      return <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />;
    case "chat":
      return (
        <>
          <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
          <path d="M8 10h8M8 13h5" />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </>
      );
    default:
      return null;
  }
}

export function Icon({ name, size = 20, className = "" }: Readonly<IconProps>) {
  const classes = ["by-icon", name === "arrow" ? "by-flip" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {renderPaths(name)}
    </svg>
  );
}
