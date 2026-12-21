import type { ExperienceItem } from "../data/profile";

interface ExperienceEntryProps {
  item: ExperienceItem;
}

export function ExperienceEntry({ item }: ExperienceEntryProps) {
  return (
    <article className="exp-entry">
      <div className="exp-entry__period">{item.period}</div>
      <div className="exp-entry__body">
        <div className="exp-entry__head">
          <span className="exp-entry__role">{item.role}</span>
          <span className="exp-entry__sep" aria-hidden="true">
            ·
          </span>
          <span className="exp-entry__org">{item.organization}</span>
        </div>
        <p className="exp-entry__desc">{item.description}</p>
      </div>
    </article>
  );
}
