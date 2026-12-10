import type { ReactNode } from "react";
import type { Booking } from "../../booking";
import { bookingSteps } from "../../data/bookingSteps";
import type { Go } from "../../navigation";
import PageBody from "../PageBody";
import BackActions from "./BackActions";
import BookingSteps from "./BookingSteps";

type BookingLayoutProps = {
  activeStepIndex: number;
  booking: Booking;
  go: Go;
  children: ReactNode;
};
export default function BookingLayout({
  activeStepIndex,
  booking,
  go,
  children
}: BookingLayoutProps) {
  return (
    <PageBody className="booking-flow">
      <BookingSteps activeStepIndex={activeStepIndex} booking={booking} go={go} />
      {activeStepIndex < 0 && (
        <BackActions back="exams" label={bookingSteps[0].backLabel} go={go} />
      )}
      {children}
    </PageBody>
  );
}
