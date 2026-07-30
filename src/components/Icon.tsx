import { cn } from "../utils/cn";

export type IconName =
  | "mic"
  | "chat"
  | "star"
  | "document"
  | "sparkles"
  | "briefcase"
  | "share"
  | "lightbulb"
  | "video"
  | "palette"
  | "browser"
  | "hammer"
  | "target"
  | "gamepad"
  | "snowflake"
  | "flag"
  | "presentation"
  | "smartphone"
  | "trophy"
  | "mentor"
  | "confetti"
  | "phone"
  | "instagram"
  | "pin"
  | "graduation"
  | "school"
  | "users"
  | "camera"
  | "check"
  | "arrow-right"
  | "expand"
  | "close"
  | "grid";

const PATHS: Record<IconName, string[]> = {
  mic: ["M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Z", "M19 11a7 7 0 0 1-14 0", "M12 18v3M9 21h6"],
  chat: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z", "M8 9h8M8 13h5"],
  star: ["m12 3 2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.6 6.5 19.7l1.3-6.1L3.2 9.4l6.2-.7Z"],
  document: ["M5 4a1 1 0 0 1 1-1h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z", "M14 3v6h5M9 13h6M9 17h4"],
  sparkles: ["m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6Z", "M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"],
  briefcase: ["M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", "M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"],
  share: [
    "M18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    "M8.2 10.9 15.8 7M8.2 13.1l7.6 3.9",
  ],
  lightbulb: ["M9.5 18h5M10 21h4", "M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3Z"],
  video: ["M16 8.5 22 5.5v13l-6-3", "M2 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"],
  palette: [
    "M12 21a9 9 0 1 1 9-9c0 1.7-1.3 3-3 3h-1.5a2 2 0 0 0-1.4 3.4c.5.6.1 1.6-.7 1.6H12Z",
    "M7.5 12.5h.01M9.5 8.5h.01M14 7.5h.01M17 10.5h.01",
  ],
  browser: ["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", "M3 9h18M6.5 6.5h.01M9 6.5h.01"],
  hammer: ["m14 6 4 4M3 21l7.5-7.5", "m12.5 4.5 3-1.5L21 8.5l-1.5 3-2-1-4.5-4.5Z", "m10.5 13.5 3-3"],
  target: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"],
  gamepad: [
    "M7 8h10a5 5 0 0 1 5 5v.5A3.5 3.5 0 0 1 18.5 17c-1.2 0-2-.7-2.6-1.4L15 14.5H9l-.9 1.1C7.5 16.3 6.7 17 5.5 17A3.5 3.5 0 0 1 2 13.5V13a5 5 0 0 1 5-5Z",
    "M7 11v2.5M5.75 12.25h2.5M16 11.5h.01M18 13.5h.01",
  ],
  snowflake: ["M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11", "M9 4l3 2 3-2M9 20l3-2 3 2"],
  flag: ["M5 21V4", "M5 4h11l-1.6 3.5L16 11H5Z"],
  presentation: ["M3 4h18M4 4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V4", "M12 14v3M8.5 21l3.5-4 3.5 4"],
  smartphone: ["M7 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z", "M10.5 18h3"],
  trophy: [
    "M7 4h10v5a5 5 0 0 1-10 0Z",
    "M7 5.5H4.5v1A3.5 3.5 0 0 0 8 10M17 5.5h2.5v1A3.5 3.5 0 0 1 16 10M9.5 20h5M12 14v6",
  ],
  mentor: [
    "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
    "M5 21a7 7 0 0 1 14 0",
    "M2.5 8.5 12 4l9.5 4.5-9.5 4.5Z",
  ],
  confetti: ["m4 20 5.5-13L20 17.5Z", "M14 4.5c.8-1 2-1 2.6 0M18.5 8c1-.6 2-.2 2.4.8M15.5 11.5h.01M19 4h.01"],
  phone: ["M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 6.2 2 2 0 0 1 6 4Z"],
  instagram: [
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z",
    "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17.5 6.5h.01",
  ],
  pin: ["M21 10c0 6.5-9 12.5-9 12.5S3 16.5 3 10a9 9 0 1 1 18 0Z", "M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"],
  graduation: ["M22 9.5 12 5 2 9.5l10 4.5Z", "M6 11.8V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.2M20 10.5V15"],
  school: ["M4 21V9l8-5 8 5v12", "M9.5 21v-5.5h5V21M3 21h18M12 8.5v.01"],
  users: ["M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20", "M9 10.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5ZM22 20v-1.5a4 4 0 0 0-3-3.85M16 3.15a4 4 0 0 1 0 7.5"],
  camera: ["M3 8.5A2.5 2.5 0 0 1 5.5 6h1.9l1.2-2h6.8l1.2 2h1.9A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z", "M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"],
  check: ["m5 13 4 4L19 7"],
  "arrow-right": ["M5 12h14M13 6l6 6-6 6"],
  expand: ["M9 3H4.5A1.5 1.5 0 0 0 3 4.5V9M15 3h4.5A1.5 1.5 0 0 1 21 4.5V9M9 21H4.5A1.5 1.5 0 0 1 3 19.5V15M15 21h4.5a1.5 1.5 0 0 0 1.5-1.5V15"],
  close: ["M6 6l12 12M18 6 6 18"],
  grid: ["M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z"],
};

export default function Icon({
  name,
  className,
  strokeWidth = 1.7,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      {PATHS[name].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** Elegant icon tile — refined navy / champagne-gold styling */
export function IconTile({
  name,
  variant = "light",
  className,
  size = "md",
}: {
  name: IconName;
  variant?: "light" | "dark" | "outline" | "solid";
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-10 w-10 rounded-[0.7rem]",
    md: "h-12 w-12 rounded-xl",
    lg: "h-14 w-14 rounded-2xl",
  };
  const iconSizes = { sm: "h-[18px] w-[18px]", md: "h-5 w-5", lg: "h-6 w-6" };

  const variants = {
    light:
      "bg-gradient-to-br from-white to-navy-50 text-navy-700 ring-1 ring-navy-100 shadow-[0_6px_18px_-10px_rgba(14,34,96,0.5)] group-hover:text-flame-600 group-hover:ring-flame-200",
    dark: "bg-white/[0.07] text-flame-300 ring-1 ring-white/12 backdrop-blur group-hover:bg-white/[0.12] group-hover:text-flame-200",
    outline: "border border-navy-200/70 bg-white/60 text-navy-600 group-hover:border-flame-300 group-hover:text-flame-600",
    solid: "bg-gradient-to-br from-navy-800 to-navy-950 text-flame-300 shadow-lg shadow-navy-900/25",
  };

  return (
    <span className={cn("grid shrink-0 place-items-center transition duration-300", sizes[size], variants[variant], className)}>
      <Icon name={name} className={iconSizes[size]} />
    </span>
  );
}
