import { useEffect } from "react";

const GLASS_SELECTOR = ".glass, .technology-icon";

/**
 * Tracks mouse/pen pointer position over liquid-glass surfaces and updates
 * `--mx` and `--my` CSS custom properties so the highlight and rim glow follow the cursor.
 */
export default function useLiquidGlass() {
  useEffect(() => {
    let frameId = 0;
    let latestEvent = null;

    function updatePosition() {
      frameId = 0;
      const event = latestEvent;
      if (!event) return;

      const target = event.target instanceof Element
        ? event.target.closest(GLASS_SELECTOR)
        : null;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
      target.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
    }

    function onPointerMove(event) {
      if (
        event.pointerType === "touch" ||
        !(event.target instanceof Element) ||
        !event.target.closest(GLASS_SELECTOR)
      ) return;
      latestEvent = event;
      if (!frameId) {
        frameId = requestAnimationFrame(updatePosition);
      }
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);
}
