import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import GlassCard from "../ui/GlassCard.jsx";

export default function Navbar() {
  const { language, setLanguage, content } = useLanguage();
  const { theme, cycleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <button className={`menu-scrim${menuOpen ? " open" : ""}`} aria-label="Close navigation" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} aria-hidden={!menuOpen} />
      <GlassCard as="header" className={`site-nav${menuOpen ? " menu-open" : ""}`}>
        <a className="wordmark" href="#home" onClick={closeMenu}>fikry<span>.</span></a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={content.menuLabel}
          aria-controls="nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>
        <div className={`nav-panel${menuOpen ? " open" : ""}`} id="nav-panel">
          <nav className="nav-links" aria-label={language === "id" ? "Navigasi utama" : "Main navigation"}>
            {content.nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "true" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-controls">
            <div className="language-toggle" role="group" aria-label={content.languageLabel}>
              {["id", "en"].map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={language === item}
                  onClick={() => setLanguage(item)}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="theme-toggle" type="button" onClick={cycleTheme} aria-label={`${content.themeLabel}: ${theme}`}>
              {theme === "dark" ? "☾" : theme === "light" ? "☀" : "◐"}
              <span>{content.themeLabel}</span>
            </button>
          </div>
        </div>
      </GlassCard>
    </>
  );
}
