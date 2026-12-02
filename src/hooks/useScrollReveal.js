import { useEffect } from "react";

export default function useScrollReveal() {
  useEffect(() => {
    const root = document.querySelector("main");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer;

    const show = (element) => {
      if (reducedMotion || !("IntersectionObserver" in window)) {
        element.classList.add("is-visible");
      } else {
        observer.observe(element);
      }
    };

    if ("IntersectionObserver" in window && !reducedMotion) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    }

    root.querySelectorAll(".reveal").forEach(show);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".reveal")) show(node);
          node.querySelectorAll(".reveal").forEach(show);
        });
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
    };
  }, []);
}
