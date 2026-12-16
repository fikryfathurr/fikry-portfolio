import { useMemo, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { githubRepositoriesUrl, projects } from "../../data/projects.js";
import useHorizontalDragScroll from "../../hooks/useHorizontalDragScroll.js";
import GlassCard from "../ui/GlassCard.jsx";

const languageIcons = {
  Blade: "/images/technologies/laravel.svg",
  JavaScript: "/images/technologies/javascript.svg",
  TypeScript: "/images/technologies/typescript.svg",
  Python: "/images/technologies/python.svg",
  HTML: "/images/technologies/html5.svg",
  PHP: "/images/technologies/php.svg",
  Java: "/images/technologies/java.svg",
  Other: "/images/technologies/git.svg",
};

function ProjectCard({ project, portfolio, index, compact = false, onOpenDetails }) {
  const projectName = project.name.toLowerCase();
  const projectDescription = portfolio.descriptions[projectName] || project.description || `${project.language} project.`;

  return (
    <GlassCard
      as="article"
      className={`project-card${compact ? " project-carousel-card" : " reveal"}`}
      key={project.name}
    >
      <button
        type="button"
        className="project-trigger"
        aria-haspopup="dialog"
        aria-label={`${portfolio.viewDetails}: ${project.name}`}
        onClick={() => onOpenDetails({ ...project, resolvedDescription: projectDescription, collaboration: portfolio.collaborations[projectName] })}
      >
        {project.preview ? (
          <span className="project-preview-wrap">
            <img
              className="project-preview-image"
              src={project.preview.image}
              alt={`${portfolio.preview}: ${project.name}${project.preview.illustrative ? ` (${portfolio.previewIllustration})` : ""}`}
              loading="lazy"
              decoding="async"
            />
            {project.preview.illustrative && <span className="preview-caption">{portfolio.previewIllustration}</span>}
            <span className="project-language" role="img" title={project.language} aria-label={project.language}>
              <img src={languageIcons[project.language]} alt="" />
            </span>
          </span>
        ) : (
          <span className="project-cover" style={{ "--hue": (index * 67 + 215) % 360 }}>
            <span>{project.name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase()}</span>
            <span className="project-language" role="img" title={project.language} aria-label={project.language}>
              <img src={languageIcons[project.language]} alt="" />
            </span>
          </span>
        )}
        <span className="project-body">
          <h3>{project.name}</h3>
          <p>{projectDescription}</p>
          {portfolio.collaborations[projectName] && (
            <p className="project-collaboration">{portfolio.collaborations[projectName]}</p>
          )}
        </span>
      </button>
      <div className="project-actions">
        {project.homepage && (
          <a className="project-action primary-action" href={project.homepage} target="_blank" rel="noreferrer">
            {portfolio.livePreview} ↗
          </a>
        )}
        <a className="project-action" href={project.url} target="_blank" rel="noreferrer">
          {portfolio.sourceCode} ↗
        </a>
      </div>
    </GlassCard>
  );
}

export default function Portfolio({ showAll = false }) {
  const { content, language } = useLanguage();
  const portfolio = content.portfolio;
  const [filter, setFilter] = useState("*");
  const [selected, setSelected] = useState(null);
  const marqueeRef = useRef(null);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const scrollPositionRef = useRef(null);
  useHorizontalDragScroll(marqueeRef, {
    speed: 44,
    paused: Boolean(selected),
  });

  const languages = useMemo(() => [...new Set(projects.map((project) => project.language))], []);
  const visibleProjects = showAll && filter !== "*"
    ? projects.filter((project) => project.language === filter)
    : projects;

  function openDetails(project) {
    returnFocusRef.current = document.activeElement;
    scrollPositionRef.current = { x: window.scrollX, y: window.scrollY };
    setSelected(project);
    dialogRef.current?.showModal();
  }

  function closeDetails() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  function handleDialogClose() {
    setSelected(null);
    requestAnimationFrame(() => {
      const position = scrollPositionRef.current;
      returnFocusRef.current?.focus({ preventScroll: true });
      if (position) window.scrollTo(position.x, position.y);
    });
  }

  function closeFromBackdrop(event) {
    if (event.target === dialogRef.current) closeDetails();
  }

  function handleDialogKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDetails();
    }
  }

  return (
    <section id="portfolio">
      <div className="wrap">
        <div className="portfolio-heading">
          <h2 className="reveal">{showAll ? portfolio.allTitle : portfolio.title}</h2>
          {!showAll && (
            <a className="btn portfolio-all-link reveal" href="/portfolio">
              {portfolio.showAll} ↗
            </a>
          )}
        </div>
        <p className="section-description reveal">{showAll ? portfolio.allDescription : portfolio.description}</p>
        {showAll && projects.length > 0 && (
          <div className="project-filters reveal" role="group" aria-label={language === "id" ? "Filter proyek" : "Project filters"}>
            {["*", ...languages].map((lang) => (
              <button
                type="button"
                key={lang}
                aria-pressed={filter === lang}
                onClick={() => setFilter(lang)}
              >
                {lang === "*" ? portfolio.all : (
                  <>
                    <img src={languageIcons[lang]} alt="" aria-hidden="true" />
                    <span>{lang}</span>
                  </>
                )}
              </button>
            ))}
          </div>
        )}
        {showAll && visibleProjects.length > 0 && (
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                project={project}
                portfolio={portfolio}
                index={index}
                key={project.name}
                onOpenDetails={openDetails}
              />
            ))}
          </div>
        )}
        {showAll && <p className="portfolio-note">{portfolio.note}<a href={githubRepositoriesUrl} target="_blank" rel="noreferrer">{portfolio.noteLink} ↗</a></p>}
      </div>
      {!showAll && visibleProjects.length > 0 && (
        <div className="project-marquee reveal" ref={marqueeRef} role="group" aria-label={portfolio.title}>
          <div className="project-marquee-track">
            {[false, true].map((isDuplicate) => (
              <div
                className="project-marquee-group"
                key={isDuplicate ? "duplicate" : "original"}
                aria-hidden={isDuplicate || undefined}
                inert={isDuplicate ? "" : undefined}
              >
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    project={project}
                    portfolio={portfolio}
                    index={index}
                    compact
                    key={project.name}
                    onOpenDetails={openDetails}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <dialog
        className="experience-dialog project-dialog"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={closeFromBackdrop}
        onKeyDown={handleDialogKeyDown}
        onClose={handleDialogClose}
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
      >
        {selected && (
          <div className="experience-dialog-panel project-dialog-panel">
            <button
              className="dialog-close"
              type="button"
              aria-label={portfolio.closeDetails}
              onClick={closeDetails}
            >
              ×
            </button>
            {selected.preview && (
              <div className="project-dialog-preview">
                <img
                  src={selected.preview.image}
                  alt={`${portfolio.preview}: ${selected.name}${selected.preview.illustrative ? ` (${portfolio.previewIllustration})` : ""}`}
                />
                {selected.preview.illustrative && (
                  <span className="preview-caption">{portfolio.previewIllustration}</span>
                )}
                <span className="project-language" role="img" title={selected.language} aria-label={selected.language}>
                  <img src={languageIcons[selected.language]} alt="" />
                </span>
              </div>
            )}
            <div className="project-dialog-meta">
              <span className="project-dialog-lang">{selected.language}</span>
              {selected.collaboration && (
                <span className="project-dialog-collab">{selected.collaboration}</span>
              )}
            </div>
            <h2 id="project-dialog-title">{selected.name}</h2>
            <p className="project-dialog-description">{selected.resolvedDescription}</p>
            <div className="project-actions">
              {selected.homepage && (
                <a className="btn primary" href={selected.homepage} target="_blank" rel="noreferrer">
                  {portfolio.livePreview} ↗
                </a>
              )}
              <a className="btn" href={selected.url} target="_blank" rel="noreferrer">
                {portfolio.sourceCode} ↗
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
