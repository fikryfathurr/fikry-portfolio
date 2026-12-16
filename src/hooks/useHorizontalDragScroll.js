import { useEffect } from "react";

export function wrapMarqueePosition(value, halfWidth) {
  if (halfWidth <= 0) return 0;
  const wrapped = value % halfWidth;
  return wrapped < 0 ? wrapped + halfWidth : wrapped;
}

export function shouldRunMarqueeAnimation({
  isVisible,
  paused,
  interacting,
  canScroll,
}) {
  return isVisible && !paused && !interacting && canScroll;
}

export function getMarqueeSpeed(speed, reducedMotion) {
  return reducedMotion ? speed * 0.55 : speed;
}

export function getMarqueeLoopWidth(trackWidth, groupCount) {
  if (trackWidth <= 0 || groupCount <= 0) return 0;
  return trackWidth / groupCount;
}

export default function useHorizontalDragScroll(
  ref,
  { speed = 44, pauseOnHover = false, paused = false } = {},
) {
  useEffect(() => {
    const container = ref.current;
    if (!container) return undefined;

    const track = container.firstElementChild;
    if (!track) return undefined;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let loopWidth = 0;
    let viewportWidth = 0;
    let pos = 0;
    let isVisible = false;
    let isDragging = false;
    let isTouching = false;
    let isHovered = false;
    let didDrag = false;
    let startX = 0;
    let startScrollLeft = 0;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchScrollLeft = 0;
    let touchResumeTimer = 0;
    let frameId = 0;
    let lastTime = 0;

    function measure() {
      loopWidth = getMarqueeLoopWidth(track.scrollWidth, track.children.length);
      viewportWidth = container.clientWidth;
      if (container.scrollLeft < loopWidth) container.scrollLeft = loopWidth;
      pos = container.scrollLeft;
    }

    function canAnimate() {
      return shouldRunMarqueeAnimation({
        isVisible,
        paused,
        interacting:
          isDragging ||
          isTouching ||
          (pauseOnHover && canHover && isHovered),
        canScroll: loopWidth > viewportWidth,
      });
    }

    function stopAnimation() {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      lastTime = 0;
    }

    function tick(now) {
      frameId = 0;
      if (!canAnimate()) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      pos = loopWidth + wrapMarqueePosition(
        pos - loopWidth + getMarqueeSpeed(speed, reducedMotion.matches) * dt,
        loopWidth,
      );
      container.scrollLeft = pos;
      frameId = requestAnimationFrame(tick);
    }

    function updateAnimation() {
      if (!canAnimate()) {
        stopAnimation();
        return;
      }
      if (!frameId) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    }

    function onPointerDown(event) {
      if (event.button !== 0 || event.pointerType === "touch") return;
      isDragging = true;
      didDrag = false;
      startX = event.clientX;
      startScrollLeft = container.scrollLeft;
      updateAnimation();
    }

    function onPointerMove(event) {
      if (!isDragging) return;
      const deltaX = event.clientX - startX;
      if (!didDrag && Math.abs(deltaX) > 5) {
        didDrag = true;
        container.classList.add("is-dragging");
      }
      if (didDrag) {
        pos = startScrollLeft - deltaX;
        container.scrollLeft = pos;
        normalizeLoopPosition();
      }
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      container.classList.remove("is-dragging");
      normalizeLoopPosition();
      pos = container.scrollLeft;
      updateAnimation();
    }

    function onPointerEnter(event) {
      if (event.pointerType === "mouse") {
        isHovered = true;
        updateAnimation();
      }
    }

    function onPointerLeave(event) {
      if (event.pointerType === "mouse") {
        isHovered = false;
        updateAnimation();
      }
    }

    function onTouchStart(event) {
      isTouching = true;
      touchStartX = event.touches[0]?.clientX ?? 0;
      touchStartY = event.touches[0]?.clientY ?? 0;
      normalizeLoopPosition();
      touchScrollLeft = container.scrollLeft;
      window.clearTimeout(touchResumeTimer);
      updateAnimation();
    }

    function onTouchMove(event) {
      const touch = event.touches[0];
      if (!touch || event.touches.length !== 1) return;
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 4) {
        event.preventDefault();
        pos = touchScrollLeft - deltaX;
        container.scrollLeft = pos;
        normalizeLoopPosition();
      }
    }

    function onTouchEnd() {
      window.clearTimeout(touchResumeTimer);
      touchResumeTimer = window.setTimeout(() => {
        isTouching = false;
        normalizeLoopPosition();
        pos = container.scrollLeft;
        updateAnimation();
      }, 180);
    }

    function onScroll() {
      if (isDragging) return;
      const current = container.scrollLeft;
      if (Math.abs(current - pos) > 3) {
        pos = current;
        normalizeLoopPosition();
      }
    }

    function onClickCapture(event) {
      if (didDrag) {
        event.preventDefault();
        event.stopPropagation();
        didDrag = false;
      }
    }

    function normalizeLoopPosition() {
      if (!loopWidth) return;
      const lowerBound = loopWidth;
      const upperBound = loopWidth * 2;
      if (container.scrollLeft < lowerBound) container.scrollLeft += loopWidth;
      else if (container.scrollLeft >= upperBound) container.scrollLeft -= loopWidth;
      pos = container.scrollLeft;
    }

    function onResize() {
      measure();
      updateAnimation();
    }

    const intersectionObserver = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          updateAnimation();
        }, { rootMargin: "100px" })
      : null;
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(onResize)
      : null;

    measure();
    isVisible = !intersectionObserver;
    intersectionObserver?.observe(container);
    resizeObserver?.observe(container);
    resizeObserver?.observe(track);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd, { passive: true });
    container.addEventListener("touchcancel", onTouchEnd, { passive: true });
    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    if (!resizeObserver) window.addEventListener("resize", onResize);
    updateAnimation();

    return () => {
      stopAnimation();
      window.clearTimeout(touchResumeTimer);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("touchcancel", onTouchEnd);
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      if (!resizeObserver) window.removeEventListener("resize", onResize);
    };
  }, [ref, speed, pauseOnHover, paused]);
}
