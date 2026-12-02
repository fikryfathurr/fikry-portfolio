import { useEffect } from "react";

/**
 * Drives a seamless infinite horizontal marquee while supporting manual mouse drag,
 * mobile touch swiping, and trackpad horizontal scrolling without getting stuck on focus.
 */
export default function useHorizontalDragScroll(
  ref,
  { speed = 44, pauseOnHover = false, paused = false } = {},
) {
  useEffect(() => {
    const container = ref.current;
    if (!container) return undefined;

    const track = container.firstElementChild;
    if (!track) return undefined;

    const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
    let pos = container.scrollLeft || 0;
    let isDragging = false;
    let isTouching = false;
    let didDrag = false;
    let startX = 0;
    let startScrollLeft = 0;
    let touchResumeTimer = 0;
    let frameId = 0;
    let lastTime = performance.now();

    function getHalfWidth() {
      return track.scrollWidth / 2;
    }

    function wrapPosition(value, halfWidth) {
      if (halfWidth <= 0) return 0;
      let wrapped = value % halfWidth;
      if (wrapped < 0) wrapped += halfWidth;
      return wrapped;
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = getHalfWidth();
      const hovered = pauseOnHover && canHover && container.matches(":hover");

      if (halfWidth > container.clientWidth && !paused && !isDragging && !isTouching && !hovered) {
        pos = wrapPosition(pos + speed * dt, halfWidth);
        container.scrollLeft = pos;
      }

      frameId = requestAnimationFrame(tick);
    }

    function onPointerDown(event) {
      if (event.button !== 0 || event.pointerType === "touch") return;
      isDragging = true;
      didDrag = false;
      startX = event.clientX;
      startScrollLeft = container.scrollLeft;
    }

    function onPointerMove(event) {
      if (!isDragging) return;
      const deltaX = event.clientX - startX;
      if (!didDrag && Math.abs(deltaX) > 5) {
        didDrag = true;
        container.classList.add("is-dragging");
      }
      if (didDrag) {
        const halfWidth = getHalfWidth();
        const next = wrapPosition(startScrollLeft - deltaX, halfWidth);
        pos = next;
        container.scrollLeft = next;
      }
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      container.classList.remove("is-dragging");
      pos = wrapPosition(container.scrollLeft, getHalfWidth());
      lastTime = performance.now();
    }

    function onTouchStart() {
      isTouching = true;
      window.clearTimeout(touchResumeTimer);
    }

    function onTouchEnd() {
      window.clearTimeout(touchResumeTimer);
      touchResumeTimer = window.setTimeout(() => {
        isTouching = false;
        pos = wrapPosition(container.scrollLeft, getHalfWidth());
        lastTime = performance.now();
      }, 180);
    }

    function onScroll() {
      if (isDragging) return;
      const halfWidth = getHalfWidth();
      if (halfWidth <= 0) return;

      const current = container.scrollLeft;
      if (Math.abs(current - pos) > 3) {
        const wrapped = wrapPosition(current, halfWidth);
        pos = wrapped;
        if (Math.abs(wrapped - current) > 2) {
          container.scrollLeft = wrapped;
        }
      }
    }

    function onClickCapture(event) {
      if (didDrag) {
        event.preventDefault();
        event.stopPropagation();
        didDrag = false;
      }
    }

    function onVisibilityOrPageShow() {
      lastTime = performance.now();
    }

    frameId = requestAnimationFrame(tick);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });
    container.addEventListener("touchcancel", onTouchEnd, { passive: true });
    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pageshow", onVisibilityOrPageShow);
    document.addEventListener("visibilitychange", onVisibilityOrPageShow);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(touchResumeTimer);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("touchcancel", onTouchEnd);
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pageshow", onVisibilityOrPageShow);
      document.removeEventListener("visibilitychange", onVisibilityOrPageShow);
    };
  }, [ref, speed, pauseOnHover, paused]);
}
