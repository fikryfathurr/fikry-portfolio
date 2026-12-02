import { useLanguage } from "../../context/LanguageContext.jsx";
import { githubProfileUrl } from "../../data/projects.js";
import GlassCard from "../ui/GlassCard.jsx";
import MagneticButton from "../ui/MagneticButton.jsx";

export default function Hero() {
  const { content } = useLanguage();
  const { hero, stats } = content;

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
            <div className="social-links reveal">
              <a href={githubProfileUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.instagram.com/f.ily__/" target="_blank" rel="noreferrer">Instagram · f.ily__ ↗</a>
              <a href="mailto:fikryfathurr203@gmail.com">fikryfathurr203@gmail.com</a>
            </div>
          </div>
          <div className="hero-visual">
            <GlassCard className="profile-card reveal" aria-label="Fikry Fathurrahman">
              <span className="profile-monogram" aria-hidden="true">FF</span>
              <strong>Fikry Fathurrahman</strong>
              <span>Bandung, Indonesia</span>
            </GlassCard>
            {hero.chips.map((chip, index) => (
              <span className={`floating-chip chip-${index + 1} glass`} key={chip}>{chip}</span>
            ))}
          </div>
        </div>
        <dl className="stats-card glass reveal">
          {stats.map((label, index) => (
            <div key={label}>
              <dt>{[2, 3, 3][index]}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
