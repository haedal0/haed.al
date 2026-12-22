export type LinkIconName = "mail" | "github";
export type ShortcutIconName = "report" | "modrinth" | "github" | "web";

interface IconProps {
  className?: string;
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.8 9.2L9.2 3.8M9.2 3.8H4.3M9.2 3.8V8.7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="2.75"
        width="11"
        height="8.5"
        rx="1.75"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M2.25 3.75L7 7.45L11.75 3.75"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 1.25C4.27 1.25 1.25 4.27 1.25 8C1.25 10.99 3.19 13.52 5.87 14.41C6.21 14.47 6.33 14.26 6.33 14.08C6.33 13.92 6.32 13.38 6.32 12.81C4.44 13.22 4.05 12.01 4.05 12.01C3.74 11.23 3.3 11.02 3.3 11.02C2.69 10.6 3.35 10.61 3.35 10.61C4.02 10.66 4.38 11.31 4.38 11.31C4.98 12.34 5.95 12.04 6.35 11.87C6.41 11.43 6.58 11.14 6.78 10.97C5.28 10.8 3.71 10.22 3.71 7.64C3.71 6.9 3.97 6.3 4.4 5.83C4.33 5.66 4.1 4.97 4.47 4.04C4.47 4.04 5.04 3.86 6.33 4.73C6.87 4.58 7.44 4.51 8 4.5C8.56 4.51 9.13 4.58 9.67 4.73C10.96 3.86 11.53 4.04 11.53 4.04C11.9 4.97 11.67 5.66 11.6 5.83C12.03 6.3 12.29 6.9 12.29 7.64C12.29 10.23 10.72 10.8 9.21 10.96C9.46 11.18 9.68 11.59 9.68 12.23C9.68 13.15 9.67 13.89 9.67 14.08C9.67 14.26 9.79 14.48 10.14 14.41C12.81 13.52 14.75 10.99 14.75 8C14.75 4.27 11.73 1.25 8 1.25Z"
      />
    </svg>
  );
}

export function FileTextIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.25 2.25H8.25L10.75 4.75V11.25C10.75 11.66 10.41 12 10 12H3.25C2.84 12 2.5 11.66 2.5 11.25V3C2.5 2.59 2.84 2.25 3.25 2.25Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M8 2.4V5H10.6M4.75 7.4H8.5M4.75 9.5H7.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Minimalist Modrinth ring + wrench motif */
export function ModrinthIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11.65 8.85A5 5 0 1 1 8.85 2.35"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M5.6 9.1L8.4 6.3M8.4 6.3L7.9 4.5L9.7 4.0L10.2 5.8L8.4 6.3Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkIcon({ name, className }: { name: LinkIconName; className?: string }) {
  switch (name) {
    case "mail":
      return <MailIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
  }
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.15" />
      <ellipse cx="7" cy="7" rx="2.35" ry="5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2.2 7H11.8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function ShortcutIcon({
  name,
  className,
}: {
  name: ShortcutIconName;
  className?: string;
}) {
  switch (name) {
    case "report":
      return <FileTextIcon className={className} />;
    case "modrinth":
      return <ModrinthIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "web":
      return <GlobeIcon className={className} />;
  }
}

export function ProjectsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 4.25C2 3.56 2.56 3 3.25 3H5.7L6.95 4.45H11.75C12.44 4.45 13 5.01 13 5.7V10.75C13 11.44 12.44 12 11.75 12H3.25C2.56 12 2 11.44 2 10.75V4.25Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkillsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.25 4.5L2.25 7.5L5.25 10.5M9.75 4.5L12.75 7.5L9.75 10.5M8.4 3.5L6.6 11.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExperienceIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4.5"
        width="11"
        height="7.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M5.5 4.5V3.5C5.5 2.95 5.95 2.5 6.5 2.5H8.5C9.05 2.5 9.5 2.95 9.5 3.5V4.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function CertificationIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="5.75" r="3.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M5.5 8.5L4.75 12.75L7.5 11.35L10.25 12.75L9.5 8.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4.5"
        y="4.5"
        width="6.5"
        height="6.5"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M8.5 4.5V3.25C8.5 2.56 7.94 2 7.25 2H3.25C2.56 2 2 2.56 2 3.25V7.25C2 7.94 2.56 8.5 3.25 8.5H4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.75 6.8L5.25 9.3L10.25 4.0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GameIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="4"
        width="11.5"
        height="7.25"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M5.25 6.25V9M3.875 7.625H6.625"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="9.6" cy="7.1" r="0.7" fill="currentColor" />
      <circle cx="10.9" cy="8.25" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function CompassIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M9.75 5.25L8.4 8.4L5.25 9.75L6.6 6.6L9.75 5.25Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  );
}
