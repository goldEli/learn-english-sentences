import { Panel } from "../ui/Panel";

interface ErrorFallbackProps {
  title: string;
  message: string;
}

export function ErrorFallback({ title, message }: ErrorFallbackProps) {
  return (
    <Panel className="border-danger/40 bg-danger/10 text-danger">
      <h3 className="text-sm font-semibold uppercase tracking-[0.3em]">{title}</h3>
      <p className="mt-2 text-sm">{message}</p>
    </Panel>
  );
}
