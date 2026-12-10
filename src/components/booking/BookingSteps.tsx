import type { Booking } from "../../booking";
import { bookingSteps } from "../../data/bookingSteps";
import type { Go } from "../../navigation";

export default function BookingSteps({
  activeStepIndex,
  booking,
  go
}: {
  activeStepIndex: number;
  booking: Booking;
  go: Go;
}) {
  return (
    <nav className="booking-steps flow-steps" aria-label="Kroky objednania">
      {bookingSteps.map((step, index) => {
        const isCurrent = index === activeStepIndex;
        const isComplete = activeStepIndex < 0 || index < activeStepIndex;
        const label = isComplete ? step.completedLabel?.(booking) ?? step.label : step.label;

        return (
          <button
            key={step.page}
            disabled={!isComplete && !isCurrent}
            className={isCurrent ? "current" : isComplete ? "done" : ""}
            aria-current={isCurrent ? "step" : undefined}
            onClick={() => go(step.page)}
          >
            <i>{isComplete ? "✓" : index + 1}</i>
            <b>{label}</b>
          </button>
        );
      })}
    </nav>
  );
}
