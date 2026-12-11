import Arrow from "../Arrow";

export default function BookingActions({
  back,
  onNext,
  nextLabel,
}: {
  back: { label: string; onClick: () => void };
  onNext: () => void;
  nextLabel: string;
}) {
  return (
    <div className="outcome-actions">
      <button className="light-button" onClick={back.onClick}>
        <span aria-hidden="true">←</span>
        {back.label}
      </button>
      <button className="dark-button" onClick={onNext}>
        {nextLabel} <Arrow />
      </button>
    </div>
  );
}
