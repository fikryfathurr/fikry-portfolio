import { useRef } from "react";
import useHorizontalDragScroll from "../../hooks/useHorizontalDragScroll.js";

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

export default function TechnologyIcons({ items, label, showLabel, standalone = false }) {
  const marqueeRef = useRef(null);
  useHorizontalDragScroll(marqueeRef, { speed: 40, pauseOnHover: false });

  if (!standalone) {
    return (
      <div className="technology-stack">
        <a className="btn technology-toggle" href="#technologies">
          <span>{showLabel}</span>
          <span className="technology-toggle-icon" aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  return (
    <div className="technology-stack technology-stack-standalone">
      <div className="technology-marquee" id="technology-icons" ref={marqueeRef} role="group" aria-label={label}>
        <div className="technology-marquee-track">
          {[false, true].map((isDuplicate) => (
            <ul
              className="technology-icons"
              key={isDuplicate ? "duplicate" : "original"}
              aria-hidden={isDuplicate || undefined}
              inert={isDuplicate ? "" : undefined}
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
    </div>
  );
}
