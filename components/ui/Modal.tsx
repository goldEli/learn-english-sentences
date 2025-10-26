"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { trapFocus } from "../../lib/a11y";
import { Button } from "./Button";
import { Panel } from "./Panel";

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  onConfirm: () => void;
  onCancel: () => void;
}

export function Modal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
  onCancel
}: ModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const dialog = document.createElement("div");
    dialog.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur";
    document.body.appendChild(dialog);
    containerRef.current = dialog;
    document.body.style.overflow = "hidden";

    let removeFocusTrap: (() => void) | undefined;
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancel();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    requestAnimationFrame(() => {
      if (dialog.firstElementChild instanceof HTMLElement) {
        removeFocusTrap = trapFocus(dialog.firstElementChild);
      }
    });

    return () => {
      removeFocusTrap?.();
      document.removeEventListener("keydown", handleKeydown);
      document.body.style.overflow = "";
      document.body.removeChild(dialog);
      containerRef.current = null;
    };
  }, [onCancel, open]);

  if (!open || typeof document === "undefined" || !containerRef.current) {
    return null;
  }

  return createPortal(
    <Panel className="max-w-md space-y-4 border-slate-700/80 bg-slate-900">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {description ? <p className="mt-2 text-sm text-slate-300">{description}</p> : null}
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button
          onClick={onConfirm}
          variant={tone === "danger" ? "primary" : "secondary"}
          className={tone === "danger" ? "bg-danger text-white hover:bg-danger/90" : undefined}
        >
          {confirmLabel}
        </Button>
      </div>
    </Panel>,
    containerRef.current
  );
}
