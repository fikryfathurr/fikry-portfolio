import { describe, expect, it } from "vitest";
import {
  getMarqueeSpeed,
  getMarqueeLoopWidth,
  shouldRunMarqueeAnimation,
  wrapMarqueePosition,
} from "../src/hooks/useHorizontalDragScroll.js";

describe("marquee position", () => {
  it("wraps positions in either direction", () => {
    expect(wrapMarqueePosition(125, 100)).toBe(25);
    expect(wrapMarqueePosition(-25, 100)).toBe(75);
  });

  it("returns zero when there is no scrollable track", () => {
    expect(wrapMarqueePosition(25, 0)).toBe(0);
  });

  it("only animates visible, active, scrollable marquees", () => {
    const active = {
      isVisible: true,
      paused: false,
      interacting: false,
      canScroll: true,
    };

    expect(shouldRunMarqueeAnimation(active)).toBe(true);
    expect(shouldRunMarqueeAnimation({ ...active, isVisible: false })).toBe(false);
    expect(shouldRunMarqueeAnimation({ ...active, paused: true })).toBe(false);
    expect(shouldRunMarqueeAnimation({ ...active, interacting: true })).toBe(false);
    expect(shouldRunMarqueeAnimation({ ...active, canScroll: false })).toBe(false);
  });

  it("keeps marquee moving more slowly for reduced-motion preference", () => {
    expect(getMarqueeSpeed(40, true)).toBe(22);
    expect(getMarqueeSpeed(40, false)).toBe(40);
  });

  it("calculates the loop width from the number of repeated groups", () => {
    expect(getMarqueeLoopWidth(1500, 3)).toBe(500);
    expect(getMarqueeLoopWidth(1000, 2)).toBe(500);
    expect(getMarqueeLoopWidth(1000, 0)).toBe(0);
  });
});
