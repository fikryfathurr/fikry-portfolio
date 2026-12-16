import { useLanguage } from "../../context/LanguageContext.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import MagneticButton from "../ui/MagneticButton.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";

export default function Hero() {
  const { content } = useLanguage();
  const { hero } = content;

  return (
    <section className="hero-section" id="home">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="availability glass reveal"><span className="availability-dot" />{hero.badge}</p>
            <p className="hello reveal">{hero.hello}</p>
            <h1 className="hero-name reveal">{hero.name}</h1>
            <p className="hero-role reveal">{hero.role}</p>
            <p className="hero-lead reveal">{hero.tagline}</p>
            <div className="button-row reveal">
              <MagneticButton href="#contact" className="primary">{hero.hire}</MagneticButton>
              <MagneticButton href="#portfolio">{hero.projects}</MagneticButton>
            </div>
            <SocialLinks
              className="social-links reveal"
              labels={{ ...content.contact, group: content.contact.socialLabel }}
            />
          </div>
          <div className="hero-visual">
            <GlassCard className="profile-card reveal" aria-label="Fikry F">
              <img className="profile-portrait" src="/images/profile-fikry.jpeg" alt={hero.profileImageAlt} />
              <span className="profile-card-caption">
                <strong>Fikry F</strong>
                <span>Bandung, Indonesia</span>
              </span>
            </GlassCard>
            {hero.chips.map((chip, index) => (
              <span className={`floating-chip chip-${index + 1} glass`} key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
