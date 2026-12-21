import { useEffect, useState } from "react";
import { profiles, type Locale } from "./data/profile";
import { QuietLink } from "./components/QuietLink";
import { ProjectRow } from "./components/ProjectRow";
import { ExperienceEntry } from "./components/ExperienceEntry";
import {
  ArrowUpRightIcon,
  CertificationIcon,
  CheckIcon,
  CompassIcon,
  CopyIcon,
  ExperienceIcon,
  GameIcon,
  GitHubIcon,
  ProjectsIcon,
  SkillsIcon,
} from "./components/Icons";

function getInitialLocale(): Locale {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "en" || queryLang === "ko") return queryLang;
  try {
    const saved = window.localStorage.getItem("haedal-lang");
    if (saved === "en" || saved === "ko") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "ko";
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const profile = profiles[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = profile.pageTitle;
    try {
      window.localStorage.setItem("haedal-lang", locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, profile.pageTitle]);

  const handleCopyCode = async (key: string, value: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    if (copied) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  return (
    <div className="page">
      <header className="site-header">
        <a className="site-domain" href="#top">
          {profile.domain}
        </a>
        <div className="site-header__right">
          <nav className="site-nav" aria-label={profile.nav.ariaLabel}>
            <a href="#about">{profile.nav.about}</a>
            <a href="#projects">{profile.nav.projects}</a>
            <a href="#experience">{profile.nav.experience}</a>
            <a href="#contact">{profile.nav.contact}</a>
          </nav>
          <span className="site-header__divider" aria-hidden="true" />
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-toggle__btn${locale === "ko" ? " is-active" : ""}`}
              onClick={() => setLocale("ko")}
              aria-pressed={locale === "ko"}
            >
              KR
            </button>
            <span className="lang-toggle__sep" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              className={`lang-toggle__btn${locale === "en" ? " is-active" : ""}`}
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main id="top" style={{ display: "contents" }}>
        <section id="about" className="intro-section" aria-labelledby="intro-name">
          <div className="intro-identity">
            <div className="intro-avatar">
              <img src={profile.avatar} alt={profile.avatarAlt} width={68} height={68} />
            </div>
            <div className="intro-heading-group">
              <div className="intro-name-row">
                <h1 id="intro-name" className="intro-name">
                  {profile.name}
                </h1>
                <span className="intro-handle">{profile.handle}</span>
              </div>
              <p className="intro-tagline">{profile.tagline}</p>
            </div>
          </div>

          <div className="intro-bio">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="link-row">
            {profile.introLinks.map((link) => (
              <QuietLink
                key={link.label}
                label={link.label}
                href={link.href}
                icon={link.icon}
                external={link.external}
              />
            ))}
          </div>
        </section>

        <section id="now" className="content-section" aria-labelledby="now-heading">
          <div className="section-header">
            <h2 id="now-heading" className="section-title">
              <CompassIcon className="section-title__icon" />
              <span>{profile.sections.now}</span>
            </h2>
            <span className="section-meta">{profile.now.updatedAt}</span>
          </div>
          <hr className="hairline" />
          <div className="now-row">
            <span className="now-row__label">{profile.now.label}</span>
            <p className="now-row__desc">{profile.now.description}</p>
          </div>
        </section>

        <section id="projects" className="content-section" aria-labelledby="projects-heading">
          <div className="section-header">
            <h2 id="projects-heading" className="section-title">
              <ProjectsIcon className="section-title__icon" />
              <span>{profile.sections.projects}</span>
            </h2>
            <a
              className="shortcut-link"
              href="https://github.com/haedal0"
              target="_blank"
              rel="noreferrer noopener"
            >
              <GitHubIcon className="shortcut-link__leading" />
              <span>{profile.projectsMeta}</span>
              <ArrowUpRightIcon className="shortcut-link__arrow" />
            </a>
          </div>
          <hr className="hairline" />
          <div className="project-list">
            {profile.projects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="skills" className="content-section" aria-labelledby="skills-heading">
          <div className="section-header">
            <h2 id="skills-heading" className="section-title">
              <SkillsIcon className="section-title__icon" />
              <span>{profile.sections.skills}</span>
            </h2>
          </div>
          <hr className="hairline" />
          <div className="skills-list">
            {profile.skills.map((group) => (
              <div key={group.category} className="skills-row">
                <span className="skills-row__cat">{group.category}</span>
                <p className="skills-row__items">{group.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="content-section"
          aria-labelledby="experience-heading"
        >
          <div className="section-header">
            <h2 id="experience-heading" className="section-title">
              <ExperienceIcon className="section-title__icon" />
              <span>{profile.sections.experience}</span>
            </h2>
          </div>
          <hr className="hairline" />
          <div className="experience-list">
            {profile.experience.map((item) => (
              <ExperienceEntry key={`${item.period}-${item.role}`} item={item} />
            ))}
          </div>
        </section>

        <section
          id="certifications"
          className="content-section"
          aria-labelledby="certifications-heading"
        >
          <div className="section-header">
            <h2 id="certifications-heading" className="section-title">
              <CertificationIcon className="section-title__icon" />
              <span>{profile.sections.certifications}</span>
            </h2>
          </div>
          <hr className="hairline" />
          <div className="cert-list">
            {profile.certifications.map((cert) => (
              <div key={`${cert.date}-${cert.title}`} className="cert-row">
                <span className="cert-row__date">{cert.date}</span>
                <div className="cert-row__body">
                  <span className="cert-row__title">{cert.title}</span>
                  <span className="exp-entry__sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="cert-row__issuer">{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="games" className="content-section" aria-labelledby="games-heading">
          <div className="section-header">
            <h2 id="games-heading" className="section-title">
              <GameIcon className="section-title__icon" />
              <span>{profile.sections.games}</span>
            </h2>
          </div>
          <hr className="hairline" />
          <div className="game-list">
            {profile.games.map((game) => {
              const [firstStat, ...restStats] = game.stats;
              const renderStat = (stat: (typeof game.stats)[number]) => {
                const copyId = `${game.name}-${stat.value}`;
                return (
                  <div key={stat.label} className="game-stat">
                    <span className="game-stat__label">{stat.label}</span>
                    {stat.copyable ? (
                      <button
                        type="button"
                        className="copy-code"
                        onClick={() => handleCopyCode(copyId, stat.value)}
                        title={profile.ui.copyTitle(stat.label)}
                        aria-label={profile.ui.copyAriaLabel(game.name, stat.label, stat.value)}
                      >
                        <span className="mono-value">{stat.value}</span>
                        <span className="copy-code__icon" aria-hidden="true">
                          {copiedKey === copyId ? <CheckIcon /> : <CopyIcon />}
                        </span>
                        {copiedKey === copyId && (
                          <span className="copy-code__status">{profile.ui.copied}</span>
                        )}
                      </button>
                    ) : (
                      <span className="mono-value">{stat.value}</span>
                    )}
                  </div>
                );
              };

              return (
                <div key={game.name} className="game-row">
                  <span className="game-row__name">{game.name}</span>
                  <div className="game-row__body">
                    <div className="game-row__top">
                      {firstStat && renderStat(firstStat)}
                      {game.href && game.host && (
                        <a
                          className="shortcut-link"
                          href={game.href}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <span>{game.host}</span>
                          <ArrowUpRightIcon className="shortcut-link__arrow" />
                        </a>
                      )}
                    </div>
                    {restStats.map(renderStat)}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <hr className="hairline" />
        <p className="footer-note">{profile.contactNote}</p>
        <div className="footer-bottom">
          <div className="footer-links">
            {profile.footerLinks.map((link) => (
              <QuietLink
                key={link.label}
                label={link.label}
                href={link.href}
                icon={link.icon}
                external={link.external}
              />
            ))}
          </div>
          <span className="footer-copy">
            <span className="footer-copy__symbol" aria-hidden="true">
              &copy;
            </span>{" "}
            {profile.copyright}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
