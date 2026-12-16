import { useLanguage } from "../../context/LanguageContext.jsx";
import GlassCard from "../ui/GlassCard.jsx";

export default function Education() {
  const { content } = useLanguage();
  const education = content.education;
  return (
    <section id="education">
      <div className="wrap">
        <h2 className="reveal">{education.title}</h2>
        <p className="section-description reveal">{education.description}</p>
        <div className="timeline education-timeline">
          {education.items.map(([when, title, organization, logo, detail]) => (
            <GlassCard as="article" className="timeline-card reveal" key={when}>
              {logo
                ? <img className="timeline-logo" src={logo} alt="" loading="lazy" decoding="async" />
                : <span className="timeline-mark" aria-hidden="true">{organization.charAt(0)}</span>}
              <div>
                <span className="timeline-date">{when}</span>
                <h4>{title}</h4>
                <p>{organization}</p>
                {detail && <p className="education-detail">{detail}</p>}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
