import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/globals.css";
import { ToastProvider } from "../components/ui/Toast";

export const metadata: Metadata = {
  title: "Learn English Sentences",
  description: "Practice English dictation with guided feedback."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        <ToastProvider>
          <main className="mx-auto min-h-screen max-w-5xl px-4 py-10 md:px-8">
            {children}
          </main>
        </ToastProvider>
      </body>
    </html>
  );
}
