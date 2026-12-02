import { useLanguage } from "../../context/LanguageContext.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";

export default function Contact() {
  const { content } = useLanguage();
  return (
    <section id="contact">
      <div className="wrap">
        <GlassCard className="contact-card reveal">
          <h2>{content.contact.title}</h2>
          <p>{content.contact.description}</p>
          <SocialLinks
            className="contact-social-links"
            labels={{ ...content.contact, group: content.contact.socialLabel }}
          />
        </GlassCard>
      </div>
    </section>
  );
}
