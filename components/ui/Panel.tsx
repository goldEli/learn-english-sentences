import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {}

export function Panel({ className, ...props }: PanelProps) {
  return (
    <div
      className={twMerge(
        "card border border-slate-800/80 backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
}
