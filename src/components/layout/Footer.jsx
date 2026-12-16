import { useLanguage } from "../../context/LanguageContext.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";

export default function Footer() {
  const { content } = useLanguage();
  const { footer } = content;
  const backTopHref = window.location.pathname === "/" ? "#home" : "/#home";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="wrap footer-grid">
          <div className="footer-intro">
            <a className="footer-brand" href="/#home">fikry<span>.</span></a>
            <p>{footer.intro}</p>
            <SocialLinks
              className="footer-socials"
              labels={{ ...footer.socialLabels, group: footer.socialLabel }}
            />
          </div>

          {footer.groups.map((group) => (
            <nav className="footer-group" aria-label={group.title} key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(([label, href, external]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Fikry F. {footer.copyright}</span>
        <a className="footer-back-top" href={backTopHref}>
          <span aria-hidden="true">↑</span>
          {footer.backTop}
        </a>
      </div>
    </footer>
  );
}
