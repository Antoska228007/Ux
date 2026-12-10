import type { ReactNode } from "react";

export default function DisclosurePanel({ id, expanded, children }: {
  id: string;
  expanded: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="disclosure-panel"
      data-expanded={expanded}
      inert={!expanded}
      aria-hidden={!expanded}
    >
      <div className="disclosure-clip">{children}</div>
    </div>
  );
}
