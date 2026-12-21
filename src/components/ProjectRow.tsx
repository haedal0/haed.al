import type { ProjectItem } from "../data/profile";
import { ArrowUpRightIcon, ShortcutIcon } from "./Icons";

interface ProjectRowProps {
  project: ProjectItem;
}

export function ProjectRow({ project }: ProjectRowProps) {
  const titleContent = (
    <>
      <span>{project.title}</span>
      <ArrowUpRightIcon className="project-row__arrow" />
    </>
  );

  return (
    <article className="project-row">
      <div className="project-row__top">
        {project.href ? (
          <a
            className="project-row__title-link"
            href={project.href}
            target="_blank"
            rel="noreferrer noopener"
          >
            {titleContent}
          </a>
        ) : (
          <div className="project-row__title-link">{titleContent}</div>
        )}
        <span className="project-row__year">{project.year}</span>
      </div>
      <p className="project-row__desc">{project.description}</p>
      <div className="project-row__meta">
        <p className="project-row__stack">{project.stack.join(" · ")}</p>
        {project.links && project.links.length > 0 && (
          <div className="project-row__links">
            {project.links.map((link) => (
              <a
                key={link.href}
                className="shortcut-link"
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.icon && <ShortcutIcon name={link.icon} className="shortcut-link__leading" />}
                <span>{link.label}</span>
                <ArrowUpRightIcon className="shortcut-link__arrow" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
