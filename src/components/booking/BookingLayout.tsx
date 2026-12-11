import type { ReactNode } from "react";
import type { Booking } from "../../booking";
import type { Go } from "../../navigation";
import PageBody from "../PageBody";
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
      {children}
    </PageBody>
  );
}
