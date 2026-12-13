"use client";
import type { ElementType, ReactNode, PointerEvent } from "react";

// A card that glows softly where the pointer is. Pure CSS does the drawing (.spotlight in globals.css).
export function Spotlight({ as: Tag = "div", className = "", children, ...rest }: { as?: ElementType; className?: string; children: ReactNode; [k: string]: unknown }) {
  function onMove(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <Tag onPointerMove={onMove} className={`spotlight card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
