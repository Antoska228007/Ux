import Arrow from "../Arrow";

type SecondaryAction =
  | { onContact: () => void; back?: never }
  | { back: { label: string; onClick: () => void }; onContact?: never };

export default function BookingActions({
  onContact,
  back,
  onNext,
  nextLabel,
}: {
  onNext: () => void;
  nextLabel: string;
} & SecondaryAction) {
  return (
    <div className="outcome-actions">
      <button className="light-button" onClick={back?.onClick ?? onContact}>
        <span aria-hidden="true">{back ? "←" : "⌕"}</span>
        {back?.label ?? "Kontaktovať nás"}
      </button>
      <button className="dark-button" onClick={onNext}>
        {nextLabel} <Arrow />
      </button>
    </div>
  );
}
