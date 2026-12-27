import React from "react";
import { cn } from "@/lib/utils";

export interface CustomIconProps {
  src: string;
  size?: number | string;
  className?: string;
  weight?: string;
}

export function CustomIcon({
  src,
  size = 20,
  className,
}: CustomIconProps) {
  const px = typeof size === "number" ? `${size}px` : size;

  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{
        width: px,
        height: px,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

export function makeCustomIcon(src: string, defaultSize = 20) {
  return function Icon({
    size = defaultSize,
    className,
  }: {
    size?: number | string;
    className?: string;
    weight?: string;
  }) {
    return <CustomIcon src={src} size={size} className={className} />;
  };
}

export function make3dIcon(src: string, defaultSize = 20) {
  return function Icon3D({
    size = defaultSize,
    className,
  }: {
    size?: number | string;
    className?: string;
    weight?: string;
  }) {
    const px = typeof size === "number" ? size : parseInt(size, 10) || defaultSize;
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={px}
        height={px}
        style={{ width: typeof size === "number" ? `${size}px` : size, height: typeof size === "number" ? `${size}px` : size }}
        className={cn("inline-block shrink-0 object-contain", className)}
      />
    );
  };
}
