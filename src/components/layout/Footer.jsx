import { useLanguage } from "../../context/LanguageContext.jsx";

export default function Footer() {
  const { content } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Fikry Fathurrahman. {content.footer.location}</span>
        <a href="#home">{content.footer.backTop} ↑</a>
      </div>
    </footer>
  );
}
