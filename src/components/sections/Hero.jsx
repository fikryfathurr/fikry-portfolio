import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import MagneticButton from "../ui/MagneticButton.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";

const profilePhotos = [
  "/images/profile-fikry.jpeg",
  "/images/profile-fikry-2.jpeg",
  "/images/profile-fikry-3.jpeg",
];

const FLIP_INTERVAL_MS = 4500;
const FLIP_DURATION_MS = 850;

export default function Hero() {
  const { content } = useLanguage();
  const { hero } = content;
  const [flipState, setFlipState] = useState({ step: 0, frontIdx: 0, backIdx: 1 });
  const isFlippingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const syncTimerRef = useRef(0);

  useEffect(() => {
    profilePhotos.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const syncHiddenFace = useCallback((settledStep) => {
    window.clearTimeout(syncTimerRef.current);
    isFlippingRef.current = false;
    setFlipState((prev) => {
      if (prev.step !== settledStep) return prev;
      if (settledStep % 2 === 1) {
        const nextFront = (prev.backIdx + 1) % profilePhotos.length;
        return prev.frontIdx === nextFront ? prev : { ...prev, frontIdx: nextFront };
      }
      const nextBack = (prev.frontIdx + 1) % profilePhotos.length;
      return prev.backIdx === nextBack ? prev : { ...prev, backIdx: nextBack };
    });
  }, []);

  const triggerFlip = useCallback(() => {
    if (isFlippingRef.current) return;
    isFlippingRef.current = true;
    setFlipState((prev) => {
      const nextStep = prev.step + 1;
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = window.setTimeout(() => {
        syncHiddenFace(nextStep);
      }, FLIP_DURATION_MS + 60);
      return { ...prev, step: nextStep };
    });
  }, [syncHiddenFace]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.hidden || isHoveredRef.current) return;
      triggerFlip();
    }, FLIP_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(syncTimerRef.current);
    };
  }, [triggerFlip]);

  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    syncHiddenFace(flipState.step);
  }

  const faces = [
    { key: "front", photoIndex: flipState.frontIdx, className: "profile-card-front" },
    { key: "back", photoIndex: flipState.backIdx, className: "profile-card-back" },
  ];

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
            <button
              type="button"
              className="profile-card reveal"
              aria-label={hero.profileImageAlt}
              onClick={triggerFlip}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") isHoveredRef.current = true;
              }}
              onPointerLeave={() => {
                isHoveredRef.current = false;
              }}
            >
              <span
                className="profile-card-inner"
                style={{ transform: `rotateY(${flipState.step * 180}deg)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {faces.map((face) => (
                  <span className={`profile-card-face ${face.className}`} aria-hidden="true" key={face.key}>
                    <img className="profile-portrait" src={profilePhotos[face.photoIndex]} alt="" decoding="async" />
                    <span className="profile-card-caption">
                      <strong>Fikry F</strong>
                      <span>Bandung, Indonesia</span>
                    </span>
                  </span>
                ))}
              </span>
            </button>
            {hero.chips.map((chip, index) => (
              <span className={`floating-chip chip-${index + 1} glass`} key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
