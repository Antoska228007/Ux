import { type Go, type Page } from "../../navigation";

export default function BackActions({
  back,
  label,
  go,
  showHome = true
}: {
  back: Page;
  label: string;
  go: Go;
  showHome?: boolean;
}) {
  return (
    <div className="back-actions">
      <button className="light-button" onClick={() => go(back)}>
        <span aria-hidden="true">←</span> {label}
      </button>
      {showHome && <button className="light-button" onClick={() => go("home")}>⌂ Na hlavnú stránku</button>}
    </div>
  );
}
