import { useLanguage } from "../../context/LanguageContext.jsx";
import TechnologyIcons from "./TechnologyIcons.jsx";

export default function About() {
  const { content } = useLanguage();
  const about = content.about;

  return (
    <section id="about">
      <div className="wrap">
        <p className="about-eyebrow reveal">{about.eyebrow}</p>
        <div className="about-editorial-grid">
          {about.blocks.map((block, index) => (
            <article className={`about-block about-block-${index + 1} reveal`} key={block.title}>
              <h2>{block.title}</h2>
              {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {block.items && (
                <TechnologyIcons
                  items={block.items}
                  label={block.title}
                  showLabel={about.showTechnologyIcons}
                  hideLabel={about.hideTechnologyIcons}
                  scrollHint={about.technologyScrollHint}
                />
              )}
              {block.links && (
                <div className="about-social-links">
                  {block.links.map(([label, href, mark]) => (
                    <a href={href} key={label} aria-label={label} title={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                      <span className="about-social-mark" aria-hidden="true">{mark === "email" ? "@" : "GH"}</span>
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
