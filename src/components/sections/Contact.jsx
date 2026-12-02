import { useLanguage } from "../../context/LanguageContext.jsx";
import { githubProfileUrl } from "../../data/projects.js";
import GlassCard from "../ui/GlassCard.jsx";
import MagneticButton from "../ui/MagneticButton.jsx";

export default function Contact() {
  const { content } = useLanguage();
  return (
    <section id="contact">
      <div className="wrap">
        <GlassCard className="contact-card reveal">
          <h2>{content.contact.title}</h2>
          <p>{content.contact.description}</p>
          <div className="button-row">
            <MagneticButton className="primary" href="mailto:fikryfathurr203@gmail.com">{content.contact.email}</MagneticButton>
            <MagneticButton href="https://www.instagram.com/f.ily__/" target="_blank" rel="noreferrer">{content.contact.instagram}</MagneticButton>
            <MagneticButton href={githubProfileUrl} target="_blank" rel="noreferrer">{content.contact.github}</MagneticButton>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
