import { ArrowUpRightIcon, LinkIcon, type LinkIconName } from "./Icons";

interface QuietLinkProps {
  label: string;
  href: string;
  icon?: LinkIconName;
  external?: boolean;
}

export function QuietLink({ label, href, icon, external = false }: QuietLinkProps) {
  return (
    <a
      className="quiet-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
    >
      {icon && <LinkIcon name={icon} className="quiet-link__leading" />}
      <span>{label}</span>
      <ArrowUpRightIcon className="quiet-link__icon" />
    </a>
  );
}
