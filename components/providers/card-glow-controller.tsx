"use client";

import { useEffect } from "react";

const CARD_SELECTOR = [
  "[data-slot='card']",
  ".card-radial-glow",
  "[class*='bg-[var(--surface'][class*='border'][class*='rounded-']",
  "[class*='from-[var(--surface-elevated)'][class*='border'][class*='rounded-']",
].join(",");

function isEligibleCard(el: HTMLElement | null): HTMLElement | null {
  if (!el) return null;
  if (
    el.classList.contains("no-card-glow") ||
    el.classList.contains("glow-card") ||
    el.closest("header, nav, .no-card-glow, .dot-grid")
  ) {
    return null;
  }

  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return null;
  }

  const rect = el.getBoundingClientRect();
  if (rect.width < 130 || rect.height < 68 || rect.width > 1180 || rect.height > 920) {
    return null;
  }

  return el;
}

export function CardGlowController() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeCard: HTMLElement | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;

    const clearActiveCard = () => {
      if (activeCard) {
        activeCard.style.setProperty("--card-glow-opacity", "0");
        activeCard = null;
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      if (!activeCard) {
        rafId = null;
        return;
      }

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.26;
      currentY += dy * 0.26;

      activeCard.style.setProperty("--card-glow-x", `${currentX.toFixed(1)}px`);
      activeCard.style.setProperty("--card-glow-y", `${currentY.toFixed(1)}px`);

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        activeCard.style.setProperty("--card-glow-x", `${currentX.toFixed(1)}px`);
        activeCard.style.setProperty("--card-glow-y", `${currentY.toFixed(1)}px`);
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const rawTarget = e.target as HTMLElement | null;
      if (!rawTarget || typeof rawTarget.closest !== "function") {
        clearActiveCard();
        return;
      }

      // Walk upward until we find an eligible card container
      let candidate = rawTarget.closest<HTMLElement>(CARD_SELECTOR);
      let matchedCard: HTMLElement | null = null;
      while (candidate) {
        const valid = isEligibleCard(candidate);
        if (valid) {
          matchedCard = valid;
          break;
        }
        const parent = candidate.parentElement;
        candidate = parent ? parent.closest<HTMLElement>(CARD_SELECTOR) : null;
      }

      if (!matchedCard) {
        clearActiveCard();
        return;
      }

      const rect = matchedCard.getBoundingClientRect();
      const nextX = e.clientX - rect.left;
      const nextY = e.clientY - rect.top;

      if (matchedCard !== activeCard) {
        if (activeCard) {
          activeCard.style.setProperty("--card-glow-opacity", "0");
        }
        activeCard = matchedCard;
        if (!activeCard.classList.contains("card-radial-glow")) {
          activeCard.classList.add("card-radial-glow");
        }
        currentX = nextX;
        currentY = nextY;
        targetX = nextX;
        targetY = nextY;
        activeCard.style.setProperty("--card-glow-x", `${currentX.toFixed(1)}px`);
        activeCard.style.setProperty("--card-glow-y", `${currentY.toFixed(1)}px`);
        activeCard.style.setProperty("--card-glow-opacity", "1");
      } else {
        targetX = nextX;
        targetY = nextY;
        activeCard.style.setProperty("--card-glow-opacity", "1");
        if (rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    const onPointerOutWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        clearActiveCard();
      }
    };

    const onScroll = () => {
      if (activeCard) {
        activeCard.style.setProperty("--card-glow-opacity", "0");
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseout", onPointerOutWindow, { passive: true });
    window.addEventListener("blur", clearActiveCard);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseout", onPointerOutWindow);
      window.removeEventListener("blur", clearActiveCard);
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
