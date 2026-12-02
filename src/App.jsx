import { useEffect } from "react";
import About from "./components/sections/About.jsx";
import Certificates from "./components/sections/Certificates.jsx";
import Contact from "./components/sections/Contact.jsx";
import Education from "./components/sections/Education.jsx";
import Experience from "./components/sections/Experience.jsx";
import Hero from "./components/sections/Hero.jsx";
import Portfolio from "./components/sections/Portfolio.jsx";
import Technologies from "./components/sections/Technologies.jsx";
import TechnologiesPage from "./components/sections/TechnologiesPage.jsx";
import BackgroundOrbs from "./components/layout/BackgroundOrbs.jsx";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import { useLanguage } from "./context/LanguageContext.jsx";
import useLiquidGlass from "./hooks/useLiquidGlass.js";
import useScrollReveal from "./hooks/useScrollReveal.js";

export default function App() {
  const { language, content } = useLanguage();
  useScrollReveal();
  useLiquidGlass();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.title;
  }, [content.title, language]);

  useEffect(() => {
    const progress = document.querySelector(".scroll-progress");
    if (!progress) return undefined;
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0})`;
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const currentPath = window.location.pathname.replace(/\/+$/, "");

  if (currentPath === "/technologies") {
    return (
      <>
        <BackgroundOrbs />
        <header className="portfolio-page-header">
          <div className="wrap">
            <a className="wordmark" href="/#home">fikry<span>.</span></a>
          </div>
        </header>
        <main className="portfolio-page technology-page">
          <TechnologiesPage />
        </main>
        <Footer />
      </>
    );
  }

  if (currentPath === "/portfolio") {
    return (
      <>
        <BackgroundOrbs />
        <header className="portfolio-page-header">
          <div className="wrap">
            <a className="btn portfolio-back-btn" href="/#portfolio">← {content.portfolio.backToPortfolio}</a>
            <a className="wordmark" href="/#home">fikry<span>.</span></a>
          </div>
        </header>
        <main className="portfolio-page">
          <Portfolio showAll />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <BackgroundOrbs />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Technologies />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
