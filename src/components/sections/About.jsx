import { useLanguage } from "../../context/LanguageContext.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";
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
                />
              )}
              {block.links && (
                <SocialLinks
                  className="about-social-links"
                  labels={{ ...content.contact, group: content.contact.socialLabel }}
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
