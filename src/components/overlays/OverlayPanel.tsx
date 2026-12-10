import { useId, type ReactNode } from "react";

export default function OverlayPanel({ open, title, close, fromTop = false, children }: {
  open: boolean;
  title: string;
  close: () => void;
  fromTop?: boolean;
  children: ReactNode;
}) {
  const titleId = useId();

  return (
    <div
      className={fromTop ? "overlay overlay-top" : "overlay"}
      data-open={open}
      inert={!open}
      aria-hidden={!open}
      onClick={event => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="overlay-panel" role="dialog" aria-modal={open || undefined} aria-labelledby={titleId}>
        <div className="overlay-title">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="overlay-close" aria-label="Zavrieť" onClick={close}>×</button>
        </div>
        <div className="overlay-body">{children}</div>
      </div>
    </div>
  );
}
