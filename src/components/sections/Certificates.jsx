import { useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import certificates from "../../data/certificates.js";
import GlassCard from "../ui/GlassCard.jsx";

export default function Certificates() {
  const { language, content } = useLanguage();
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const scrollPositionRef = useRef(null);
  const [selected, setSelected] = useState(null);

  function openDetails(item) {
    returnFocusRef.current = document.activeElement;
    scrollPositionRef.current = { x: window.scrollX, y: window.scrollY };
    setSelected(item);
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

  const badges = content.certificates.badges;

  return (
    <section id="certificates">
      <div className="wrap">
        <h2 className="reveal">{content.certificates.title}</h2>
        <p className="section-description reveal">
          {content.certificates.description} <span>{content.certificates.zoom}</span>
        </p>
        <div className="certificate-grid">
          {certificates.map((certificate) => {
            const firstImage = certificate.images[0];
            const title = certificate.title[language];
            const alt = certificate.alt[language];
            const imageCount = certificate.images.length;

            return (
              <GlassCard as="article" className="certificate-card reveal" id={certificate.id} key={certificate.id}>
                <button
                  type="button"
                  className="certificate-trigger"
                  aria-haspopup="dialog"
                  aria-label={`${content.certificates.viewDetails}: ${title}`}
                  onClick={() => openDetails({
                    title,
                    images: certificate.images.map((src, index) => ({
                      src,
                      alt: alt + (imageCount > 1 ? ` (${index + 1}/${imageCount})` : ""),
                    })),
                    paragraphs: certificate.paragraphs.map((paragraph) => paragraph[language]),
                  })}
                >
                  <span className="certificate-preview-wrap">
                    <img src={firstImage} alt={alt} loading="lazy" decoding="async" />
                    {imageCount > 1 && (
                      <span className="certificate-photo-count">{content.certificates.photosLabel(imageCount)}</span>
                    )}
                  </span>
                  <span className="certificate-card-body">
                    <h3>{title}</h3>
                    <p>{certificate.summary[language]}</p>
                    <span className="certificate-card-link">{content.certificates.viewDetails} ↗</span>
                  </span>
                </button>
              </GlassCard>
            );
          })}
          {badges && (
            <GlassCard as="article" className="certificate-card reveal" id="cert-google-cloud">
              <button
                type="button"
                className="certificate-trigger"
                aria-haspopup="dialog"
                aria-label={`${content.certificates.viewDetails}: ${badges.title}`}
                onClick={() => openDetails({
                  title: badges.title,
                  images: [{ src: "/images/certs/google-cloud-badges.jpg", alt: badges.alt }],
                  paragraphs: [badges.description],
                  action: { label: badges.action, url: badges.url },
                })}
              >
                <span className="certificate-preview-wrap">
                  <img
                    src="/images/certs/google-cloud-badges.jpg"
                    alt={badges.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="certificate-card-body">
                  <h3>{badges.title}</h3>
                  <p>{badges.summary}</p>
                </span>
              </button>
              <div className="certificate-card-actions">
                <button
                  type="button"
                  className="certificate-card-link certificate-details-link"
                  onClick={() => openDetails({
                    title: badges.title,
                    images: [{ src: "/images/certs/google-cloud-badges.jpg", alt: badges.alt }],
                    paragraphs: [badges.description],
                    action: { label: badges.action, url: badges.url },
                  })}
                >
                  {content.certificates.viewDetails} ↗
                </button>
                <a
                  className="certificate-card-external"
                  href={badges.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {badges.action} ↗
                </a>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
      <dialog
        className="experience-dialog certificate-dialog"
        ref={dialogRef}
        aria-labelledby="certificate-dialog-title"
        onClick={closeFromBackdrop}
        onKeyDown={handleDialogKeyDown}
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
      >
        {selected && (
          <div className="experience-dialog-panel certificate-dialog-panel">
            <button
              className="dialog-close"
              type="button"
              aria-label={content.certificates.closeDetails}
              onClick={closeDetails}
            >
              ×
            </button>
            <h2 id="certificate-dialog-title">{selected.title}</h2>
            <div className={`certificate-dialog-images${selected.images.length > 1 ? " has-multiple" : ""}`}>
              {selected.images.map((image) => (
                <figure className="certificate-dialog-figure" key={image.src}>
                  <img src={image.src} alt={image.alt} />
                </figure>
              ))}
            </div>
            <div className="certificate-dialog-copy">
              {selected.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {selected.action && (
              <a
                className="btn certificate-external-action"
                href={selected.action.url}
                target="_blank"
                rel="noreferrer"
              >
                {selected.action.label} ↗
              </a>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
