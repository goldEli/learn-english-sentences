"use client";

import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "./Button";

export type ToastLevel = "info" | "success" | "warning" | "danger";

export interface ToastMessage {
  id: string;
  title: string;
  body?: string;
  level: ToastLevel;
}

interface ToastContextValue {
  messages: ToastMessage[];
  push: (message: Omit<ToastMessage, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const push = useCallback((message: Omit<ToastMessage, "id">) => {
    const id = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `toast-${Math.random().toString(36).slice(2, 10)}`;

    setMessages((current) => [
      ...current,
      { ...message, id }
    ]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setMessages((current) => current.filter((msg) => msg.id !== id));
  }, []);

  const value = useMemo(() => ({ messages, push, dismiss }), [dismiss, messages, push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport messages={messages} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

interface ToastViewportProps {
  messages: ToastMessage[];
  onDismiss: (id: string) => void;
}

function ToastViewport({ messages, onDismiss }: ToastViewportProps) {
  if (messages.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-96 flex-col gap-2">
      {messages.map((message) => (
        <div
          key={message.id}
          className={twMerge(
            "pointer-events-auto rounded-xl border px-4 py-3 shadow-card",
            levelClasses[message.level]
          )}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-white">{message.title}</h3>
              {message.body ? (
                <p className="mt-1 text-sm text-slate-200/90">{message.body}</p>
              ) : null}
            </div>
            <Button
              variant="ghost"
              className="h-8 w-8 rounded-full p-0 text-slate-300 hover:text-white"
              aria-label="Dismiss notification"
              onClick={() => onDismiss(message.id)}
            >
              ×
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

const levelClasses: Record<ToastLevel, string> = {
  info: "border-slate-700 bg-slate-900/90",
  success: "border-success/60 bg-success/20",
  warning: "border-warning/60 bg-warning/20",
  danger: "border-danger/60 bg-danger/20"
};
