import { useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import TechnologyIcons from "./TechnologyIcons.jsx";

export default function TechnologiesPage() {
  const { content } = useLanguage();
  const technologyBlock = content.about.blocks.find((block) => block.items);

  useEffect(() => {
    if (window.location.hash === "#technology-icons") {
      document.getElementById("technology-icons")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <section id="technologies" className="technology-page">
      <div className="wrap">
        <a className="portfolio-back-link" href="/#about">← {content.portfolio.backToTechnologies}</a>
        <h1 className="technology-page-title">{technologyBlock.title}</h1>
        <p className="section-description">{technologyBlock.paragraphs[0]}</p>
        <TechnologyIcons
          items={technologyBlock.items}
          label={technologyBlock.title}
          standalone
        />
      </div>
    </section>
  );
}
