"use client";

import React, { useRef, useEffect, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
}

const glowColorMap = {
  blue: { primary: "rgba(59, 130, 246, 0.14)", border: "rgba(96, 165, 250, 0.52)" },
  purple: { primary: "rgba(168, 85, 247, 0.14)", border: "rgba(192, 132, 252, 0.52)" },
  green: { primary: "rgba(12, 124, 89, 0.18)", border: "rgba(52, 211, 153, 0.52)" },
  red: { primary: "rgba(244, 91, 105, 0.14)", border: "rgba(244, 91, 105, 0.52)" },
  orange: { primary: "rgba(236, 179, 101, 0.13)", border: "rgba(236, 179, 101, 0.54)" },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "orange",
  size = "md",
  width,
  height,
  customSize = false,
  onPointerMove,
  onPointerLeave,
  style,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ curX: -1000, curY: -1000, targetX: -1000, targetY: -1000, rafId: 0 as number | 0 });
  const palette = glowColorMap[glowColor] || glowColorMap.orange;

  useEffect(() => {
    const pos = posRef.current;
    return () => {
      if (pos.rafId) cancelAnimationFrame(pos.rafId);
    };
  }, []);

  const tick = () => {
    const el = cardRef.current;
    const pos = posRef.current;
    if (!el) {
      pos.rafId = 0;
      return;
    }

    const dx = pos.targetX - pos.curX;
    const dy = pos.targetY - pos.curY;
    pos.curX += dx * 0.26;
    pos.curY += dy * 0.26;

    el.style.setProperty("--x", `${pos.curX.toFixed(1)}px`);
    el.style.setProperty("--y", `${pos.curY.toFixed(1)}px`);

    if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
      pos.rafId = requestAnimationFrame(tick);
    } else {
      pos.curX = pos.targetX;
      pos.curY = pos.targetY;
      el.style.setProperty("--x", `${pos.curX.toFixed(1)}px`);
      el.style.setProperty("--y", `${pos.curY.toFixed(1)}px`);
      pos.rafId = 0;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;

    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const pos = posRef.current;

      if (el.style.getPropertyValue("--spot-opacity") !== "1") {
        pos.curX = x;
        pos.curY = y;
        el.style.setProperty("--x", `${x.toFixed(1)}px`);
        el.style.setProperty("--y", `${y.toFixed(1)}px`);
      }
      pos.targetX = x;
      pos.targetY = y;
      el.style.setProperty("--spot-opacity", "1");

      if (!pos.rafId) {
        pos.rafId = requestAnimationFrame(tick);
      }
    }

    if (onPointerMove) onPointerMove(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty("--spot-opacity", "0");
    }
    if (onPointerLeave) onPointerLeave(e);
  };

  const getSizeClasses = () => {
    if (customSize) return "";
    return sizeMap[size];
  };

  const customDimensions: React.CSSProperties = {};
  if (width !== undefined) {
    customDimensions.width = typeof width === "number" ? `${width}px` : width;
  }
  if (height !== undefined) {
    customDimensions.height = typeof height === "number" ? `${height}px` : height;
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spotlight-size": "360px",
          ...customDimensions,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "glow-card group/glow relative rounded-3xl overflow-hidden transition-all duration-300",
        getSizeClasses(),
        className
      )}
      {...props}
    >
      {/* Interior Soft Radial Glow (positioned above surface bg, non-interactive) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out rounded-[inherit] z-[1]"
        style={{
          background: `radial-gradient(var(--spotlight-size) circle at var(--x, -1000px) var(--y, -1000px), ${palette.primary}, rgba(184, 219, 217, 0.04) 44%, transparent 72%)`,
          opacity: "var(--spot-opacity, 0)",
        }}
      />

      {/* Perimeter 1px Masked Border Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 ease-out p-[1px] z-[1]"
        style={{
          background: `radial-gradient(260px circle at var(--x, -1000px) var(--y, -1000px), ${palette.border}, rgba(184, 219, 217, 0.14) 46%, transparent 72%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          opacity: "var(--spot-opacity, 0)",
        }}
      />

      {children}
    </div>
  );
};

export { GlowCard };
