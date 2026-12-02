import { useMemo, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { githubRepositoriesUrl, projects } from "../../data/projects.js";
import GlassCard from "../ui/GlassCard.jsx";

const languageIcons = {
  Blade: "/images/technologies/laravel.svg",
  Python: "/images/technologies/python.svg",
  HTML: "/images/technologies/html5.svg",
  PHP: "/images/technologies/php.svg",
  Java: "/images/technologies/java.svg",
  Other: "/images/technologies/git.svg",
};

const featuredProjects = projects.filter((project) => project.featured);

export default function Portfolio({ showAll = false }) {
  const { content, language } = useLanguage();
  const portfolio = content.portfolio;
  const [filter, setFilter] = useState("*");

  const languages = useMemo(() => [...new Set(projects.map((project) => project.language))], [projects]);
  const projectList = showAll ? projects : featuredProjects;
  const visibleProjects = showAll && filter !== "*"
    ? projectList.filter((project) => project.language === filter)
    : projectList;

  return (
    <section id="portfolio">
      <div className="wrap">
        <div className="portfolio-heading">
          <div>
            {showAll && <a className="portfolio-back-link" href="/#home">← {portfolio.backToPortfolio}</a>}
            <h2 className="reveal">{showAll ? portfolio.allTitle : portfolio.title}</h2>
          </div>
          {!showAll && <a className="btn portfolio-all-link" href="/portfolio">{portfolio.showAll} ↗</a>}
        </div>
        <p className="section-description reveal">{showAll ? portfolio.allDescription : portfolio.description}</p>
        {showAll && projectList.length > 0 && (
          <div className="project-filters reveal" role="group" aria-label={language === "id" ? "Filter proyek" : "Project filters"}>
            {["*", ...languages].map((language) => (
              <button
                type="button"
                key={language}
                aria-pressed={filter === language}
                onClick={() => setFilter(language)}
              >
                {language === "*" ? portfolio.all : (
                  <>
                    <img src={languageIcons[language]} alt="" aria-hidden="true" />
                    <span>{language}</span>
                  </>
                )}
              </button>
            ))}
          </div>
        )}
        {visibleProjects.length > 0 && (
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <GlassCard
                as="article"
                className="project-card reveal"
                key={project.name}
              >
                {project.preview ? (
                  <div className="project-preview-wrap">
                    <img
                      className="project-preview-image"
                      src={project.preview.image}
                      alt={`${portfolio.preview}: ${project.name}${project.preview.illustrative ? ` (${portfolio.previewIllustration})` : ""}`}
                      loading="lazy"
                      decoding="async"
                    />
                    {project.preview.illustrative && <span className="preview-caption">{portfolio.previewIllustration}</span>}
                    <span className="project-language">{project.language}</span>
                  </div>
                ) : (
                  <div className="project-cover" style={{ "--hue": (index * 67 + 215) % 360 }}>
                    <span>{project.name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase()}</span>
                    <small>{project.language}</small>
                  </div>
                )}
                <div className="project-body">
                  <h3>{project.name}</h3>
                  <p>{portfolio.descriptions[project.name.toLowerCase()] || project.description || `${project.language} project.`}</p>
                  {portfolio.collaborations[project.name.toLowerCase()] && (
                    <p className="project-collaboration">{portfolio.collaborations[project.name.toLowerCase()]}</p>
                  )}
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
                </div>
              </GlassCard>
            ))}
          </div>
        )}
        {showAll && <p className="portfolio-note">{portfolio.note}<a href={githubRepositoriesUrl} target="_blank" rel="noreferrer">{portfolio.noteLink} ↗</a></p>}
      </div>
    </section>
  );
}
