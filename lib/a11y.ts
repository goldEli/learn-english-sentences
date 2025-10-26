"use client";

import { useEffect, useRef } from "react";

export function useAriaAnnouncer(politeness: "polite" | "assertive" = "polite") {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const node = document.createElement("div");
    node.setAttribute("aria-live", politeness);
    node.setAttribute("aria-atomic", "true");
    node.className = "sr-only";
    document.body.appendChild(node);
    ref.current = node;
    return () => {
      document.body.removeChild(node);
      ref.current = null;
    };
  }, [politeness]);

  return (message: string) => {
    if (!ref.current) return;
    ref.current.textContent = "";
    requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.textContent = message;
      }
    });
  };
}

export function trapFocus(container: HTMLElement) {
  const focusable = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  const handler = (event: KeyboardEvent) => {
    if (event.key !== "Tab") return;
    if (!first || !last) return;
    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  container.addEventListener("keydown", handler);
  return () => container.removeEventListener("keydown", handler);
}
