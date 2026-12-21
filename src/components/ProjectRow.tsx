import type { ProjectItem } from "../data/profile";
import { ArrowUpRightIcon, ShortcutIcon } from "./Icons";

interface ProjectRowProps {
  project: ProjectItem;
}

export function ProjectRow({ project }: ProjectRowProps) {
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
            <span>{project.title}</span>
            <ArrowUpRightIcon className="project-row__arrow" />
          </a>
        ) : (
          <div className="project-row__title-link">
            <span>{project.title}</span>
          </div>
        )}
        <span className="project-row__year">{project.year}</span>
      </div>
      <p className="project-row__desc">{project.description}</p>
      {project.versions && project.versions.length > 0 && (
        <ul className="project-row__versions">
          {project.versions.map((item) => (
            <li key={item.version} className="project-row__version-item">
              <span className="project-row__version-tag">{item.version}</span>
              <span className="project-row__version-summary">{item.summary}</span>
            </li>
          ))}
        </ul>
      )}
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
