import { useLanguage } from "../../context/LanguageContext.jsx";
import TechnologyIcons from "./TechnologyIcons.jsx";

export default function Technologies() {
  const { content } = useLanguage();
  const technologyBlock = content.about.blocks.find((block) => block.items);
  if (!technologyBlock) return null;

  return (
    <section id="technologies">
      <div className="wrap">
        <h2 className="reveal">{technologyBlock.title}</h2>
        <p className="section-description reveal">{technologyBlock.paragraphs[0]}</p>
      </div>
      <TechnologyIcons
        items={technologyBlock.items}
        label={technologyBlock.title}
        standalone
      />
    </section>
  );
}
