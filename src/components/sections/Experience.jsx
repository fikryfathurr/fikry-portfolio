import { useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import useHorizontalDragScroll from "../../hooks/useHorizontalDragScroll.js";
import GlassCard from "../ui/GlassCard.jsx";

function Timeline({ items, seeCertificate, detailsButton, onOpenDetails }) {
  return (
    <div className="timeline">
      {items.map(([when, title, organization, certificate, logo, details]) => (
        <GlassCard as="article" className="timeline-card reveal" key={`${when}-${title}`}>
          <button
            className="timeline-trigger"
            type="button"
            aria-label={`${detailsButton}: ${title}`}
            aria-haspopup="dialog"
            onClick={() => onOpenDetails({ when, title, organization, details })}
          >
            {logo
              ? <img className="timeline-logo" src={logo} alt="" loading="lazy" decoding="async" />
              : <span className="timeline-mark" aria-hidden="true">{organization.trim().charAt(0)}</span>}
            <span className="timeline-copy">
              <span className="timeline-date">{when}</span>
              <span className="timeline-role" role="heading" aria-level="4">{title}</span>
              <span className="timeline-organization">{organization}</span>
            </span>
            <span className="timeline-open-icon" aria-hidden="true">↗</span>
          </button>
          {certificate && <a className="text-link timeline-certificate-link" href={`#${certificate}`}>{seeCertificate} ↗</a>}
        </GlassCard>
      ))}
    </div>
  );
}

function ProjectCardMarquee({ items, label, detailsButton, marqueeRef, onOpenDetails }) {
  return (
    <div className="collaboration-marquee" ref={marqueeRef} role="group" aria-label={label}>
      <div className="collaboration-marquee-track">
        {[false, true].map((isDuplicate) => (
          <div
            className="collaboration-marquee-group"
            key={isDuplicate ? "duplicate" : "original"}
            aria-hidden={isDuplicate || undefined}
            inert={isDuplicate ? "" : undefined}
          >
            {items.map(([when, title, organization, , image, details]) => (
              <button
                className="collaboration-card"
                type="button"
                key={`${when}-${title}`}
                aria-label={`${detailsButton}: ${title}`}
                aria-haspopup="dialog"
                onClick={() => onOpenDetails({ when, title, organization, details })}
              >
                {image && <img src={image} alt="" loading="lazy" decoding="async" />}
                <span className="collaboration-card-copy">
                  <span className="collaboration-card-type">{when}</span>
                  <span className="collaboration-card-title">{title}</span>
                  <span className="collaboration-card-organization">{organization}</span>
                </span>
                <span className="collaboration-card-open" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const { content } = useLanguage();
  const experience = content.experience;
  const dialogRef = useRef(null);
  const marqueeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const scrollPositionRef = useRef(null);
  const [selected, setSelected] = useState(null);
  useHorizontalDragScroll(marqueeRef, {
    speed: 40,
    pauseOnHover: true,
    paused: Boolean(selected),
  });

  function openDetails(details) {
    returnFocusRef.current = document.activeElement;
    scrollPositionRef.current = { x: window.scrollX, y: window.scrollY };
    setSelected(details);
    dialogRef.current?.showModal();
  }

  function closeDetails() {
    dialogRef.current?.close();
    setSelected(null);
    requestAnimationFrame(() => {
      const position = scrollPositionRef.current;
      returnFocusRef.current?.focus({ preventScroll: true });
      if (position) window.scrollTo(position.x, position.y);
    });
  }

  function closeFromBackdrop(event) {
    if (event.target === dialogRef.current) closeDetails();
  }

  function handleDialogKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDetails();
    }
  }

  return (
    <section id="experience">
      <div className="wrap">
        <h2 className="reveal">{experience.title}</h2>
        <p className="section-description reveal">{experience.description}</p>
        <div className="two-column-layout">
          <div>
            <h3 className="section-subtitle reveal first-subtitle">{experience.workTitle}</h3>
            <Timeline
              items={experience.work}
              seeCertificate={experience.seeCertificate}
              detailsButton={experience.detailsButton}
              onOpenDetails={openDetails}
            />
          </div>
          <div>
            <h3 className="section-subtitle reveal first-subtitle">{experience.orgTitle}</h3>
            <Timeline
              items={experience.org}
              seeCertificate={experience.seeCertificate}
              detailsButton={experience.detailsButton}
              onOpenDetails={openDetails}
            />
          </div>
        </div>
      </div>
      <div className="wrap">
        <h3 className="section-subtitle reveal">{experience.collaborationTitle}</h3>
      </div>
      <ProjectCardMarquee
        items={experience.collaborations}
        label={experience.collaborationTitle}
        detailsButton={experience.detailsButton}
        marqueeRef={marqueeRef}
        onOpenDetails={openDetails}
      />
      <dialog
        className="experience-dialog"
        ref={dialogRef}
        aria-labelledby="experience-dialog-title"
        onClick={closeFromBackdrop}
        onKeyDown={handleDialogKeyDown}
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
      >
        {selected && (
          <div className="experience-dialog-panel">
            <button className="dialog-close" type="button" aria-label={experience.closeDetails} onClick={closeDetails}>×</button>
            <p className="timeline-date">{selected.when}</p>
            <h2 id="experience-dialog-title">{selected.title}</h2>
            <p className="dialog-organization">{selected.organization}</p>
            <h3>{experience.detailsHeading}</h3>
            <ul>
              {selected.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
        )}
      </dialog>
    </section>
  );
}
