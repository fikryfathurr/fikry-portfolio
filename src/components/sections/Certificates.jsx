import { useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import certificates from "../../data/certificates.js";
import GlassCard from "../ui/GlassCard.jsx";

export default function Certificates() {
  const { language, content } = useLanguage();
  const dialogRef = useRef(null);
  const [preview, setPreview] = useState(null);

  function openPreview(image, alt) {
    setPreview({ image, alt });
    dialogRef.current?.showModal();
  }

  function closePreview(event) {
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  function dismissPreview() {
    dialogRef.current?.close();
    setPreview(null);
  }

  function handlePreviewKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      dismissPreview();
    }
  }

  return (
    <section id="certificates">
      <div className="wrap">
        <h2 className="reveal">{content.certificates.title}</h2>
        <p className="section-description reveal">
          {content.certificates.description} <span>{content.certificates.zoom}</span>
        </p>
        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <GlassCard as="article" className="certificate-card reveal" id={certificate.id} key={certificate.id}>
              <div className="certificate-images">
                {certificate.images.map((image, index) => {
                  const alt = certificate.alt[language] + (certificate.images.length > 1 ? ` (${index + 1}/${certificate.images.length})` : "");
                  return (
                    <button
                      type="button"
                      className="certificate-image-button"
                      key={image}
                      aria-label={`${content.certificates.preview}: ${alt}`}
                      onClick={() => openPreview(image, alt)}
                    >
                      <img src={image} alt={alt} loading="lazy" decoding="async" />
                    </button>
                  );
                })}
              </div>
              <div>
                <h3>{certificate.title[language]}</h3>
                {certificate.paragraphs.map((paragraph) => <p key={paragraph[language]}>{paragraph[language]}</p>)}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
      <dialog
        className="lightbox"
        ref={dialogRef}
        aria-label={content.certificates.preview}
        onClick={closePreview}
        onKeyDown={handlePreviewKeyDown}
        onCancel={(event) => {
          event.preventDefault();
          dismissPreview();
        }}
      >
        {preview && (
          <>
            <button className="lightbox-close" type="button" aria-label="Close preview" onClick={dismissPreview}>×</button>
            <img src={preview.image} alt={preview.alt} />
          </>
        )}
      </dialog>
    </section>
  );
}
