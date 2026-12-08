"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HeroCursorProps = {
  children: ReactNode;
};

export default function HeroCursor({ children }: HeroCursorProps) {
  const heroRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const cursor = cursorRef.current;
    const circle = circleRef.current;
    const dot = dotRef.current;
    const headline = hero?.querySelector<HTMLElement>("[data-cursor-headline]");
    const headlineHighlight = hero?.querySelector<HTMLElement>("[data-cursor-highlight]");
    if (!hero || !cursor || !circle || !dot || !headline || !headlineHighlight) return;

    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let active = false;
    let headlineOffsetX = 0;
    let headlineOffsetY = 0;

    const setPosition = (element: HTMLDivElement, x: number, y: number) => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const updateHeadlineHighlight = (x: number, y: number) => {
      headlineHighlight.style.setProperty("--cursor-mask-x", `${x - headlineOffsetX}px`);
      headlineHighlight.style.setProperty("--cursor-mask-y", `${y - headlineOffsetY}px`);
    };

    const setHeadlineMaskScale = (scale: number) => {
      headlineHighlight.style.setProperty("--cursor-mask-radius", `${18 * scale}px`);
    };

    const updatePointerPosition = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const headlineBounds = headline.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      headlineOffsetX = headlineBounds.left - bounds.left;
      headlineOffsetY = headlineBounds.top - bounds.top;
      setPosition(dot, targetX, targetY);
    };

    const updateHoverState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      const interactive = element?.closest("a, button, [data-cursor]");
      const isHoveringInteractive = Boolean(interactive && hero.contains(interactive));
      cursor.dataset.hover = String(isHoveringInteractive);
      setHeadlineMaskScale(isHoveringInteractive ? 3.2 : 1);
    };

    const animateCircle = () => {
      if (!active) return;

      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      setPosition(circle, currentX, currentY);
      updateHeadlineHighlight(currentX, currentY);
      frame = requestAnimationFrame(animateCircle);
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      updatePointerPosition(event);
      currentX = targetX;
      currentY = targetY;
      setPosition(circle, currentX, currentY);
      updateHeadlineHighlight(currentX, currentY);
      updateHoverState(event.target);
      hero.classList.add("hero-cursor-active");
      cursor.dataset.visible = "true";
      active = true;
      frame = requestAnimationFrame(animateCircle);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !active) return;

      updatePointerPosition(event);
      updateHoverState(event.target);
    };

    const handlePointerLeave = () => {
      active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      hero.classList.remove("hero-cursor-active");
      cursor.dataset.visible = "false";
      cursor.dataset.hover = "false";
      cursor.dataset.pressed = "false";
      headlineHighlight.style.setProperty("--cursor-mask-x", "-1000px");
      headlineHighlight.style.setProperty("--cursor-mask-y", "-1000px");
      setHeadlineMaskScale(1);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && active) {
        cursor.dataset.pressed = "true";
        setHeadlineMaskScale(0.8);
      }
    };

    const handlePointerUp = () => {
      cursor.dataset.pressed = "false";
      setHeadlineMaskScale(cursor.dataset.hover === "true" ? 3.2 : 1);
    };

    hero.addEventListener("pointerenter", handlePointerEnter);
    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", handlePointerLeave);
    hero.addEventListener("pointerdown", handlePointerDown);
    hero.addEventListener("pointerup", handlePointerUp);
    hero.addEventListener("pointercancel", handlePointerUp);

    return () => {
      handlePointerLeave();
      hero.removeEventListener("pointerenter", handlePointerEnter);
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      hero.removeEventListener("pointerdown", handlePointerDown);
      hero.removeEventListener("pointerup", handlePointerUp);
      hero.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      data-site-hero
      className="relative isolate overflow-hidden bg-espresso text-ivory"
    >
      {children}
      <div ref={cursorRef} className="hero-cursor" aria-hidden="true">
        <div ref={circleRef} className="hero-cursor-position">
          <span className="hero-cursor-circle" />
        </div>
        <div ref={dotRef} className="hero-cursor-position">
          <span className="hero-cursor-dot" />
        </div>
      </div>
    </section>
  );
}
