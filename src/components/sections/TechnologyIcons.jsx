import { useId, useState } from "react";

const icons = {
  Java: "/images/technologies/java.svg",
  PHP: "/images/technologies/php.svg",
  Laravel: "/images/technologies/laravel.svg",
  JavaScript: "/images/technologies/javascript.svg",
  TypeScript: "/images/technologies/typescript.svg",
  Python: "/images/technologies/python.svg",
  HTML5: "/images/technologies/html5.svg",
  CSS3: "/images/technologies/css3.svg",
  "Tailwind CSS": "/images/technologies/tailwind.svg",
  Bootstrap: "/images/technologies/bootstrap.svg",
  "Vue.js": "/images/technologies/vuejs.svg",
  "Node.js": "/images/technologies/nodejs.svg",
  Electron: "/images/technologies/electron.svg",
  Flutter: "/images/technologies/flutter.svg",
  Dart: "/images/technologies/dart.svg",
  MySQL: "/images/technologies/mysql.svg",
  PostgreSQL: "/images/technologies/postgresql.svg",
  Qt: "/images/technologies/qt.svg",
  Linux: "/images/technologies/linux.svg",
  Git: "/images/technologies/git.svg",
  Postman: "/images/technologies/postman.svg",
  Figma: "/images/technologies/figma.svg",
  "Google Cloud": "/images/technologies/google-cloud.svg",
};

export default function TechnologyIcons({ items, label, showLabel, hideLabel, scrollHint }) {
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();

  return (
    <div className="technology-stack">
      <button
        className="btn technology-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{isOpen ? hideLabel : showLabel}</span>
        <span className="technology-toggle-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
      </button>
      <div className="technology-panel" id={listId} hidden={!isOpen}>
        <div className="technology-marquee" role="group" aria-label={label}>
          <div className="technology-marquee-track">
            {[false, true].map((isDuplicate) => (
              <ul
                className="technology-icons"
                key={isDuplicate ? "duplicate" : "original"}
                aria-hidden={isDuplicate || undefined}
              >
                {items.map((name) => (
                  <li className="technology-item" key={name} title={name}>
                    <span className="technology-icon" aria-hidden="true">
                      <img src={icons[name]} alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="technology-name">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <p className="technology-scroll-hint">{scrollHint}</p>
      </div>
    </div>
  );
}
