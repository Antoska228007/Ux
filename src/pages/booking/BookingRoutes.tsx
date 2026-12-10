import { useState, type ReactNode } from "react";
import type { Booking, BookingWorkplace } from "../../booking";
import BookingActions from "../../components/booking/BookingActions";
import BookingLayout from "../../components/booking/BookingLayout";
import { initialBooking } from "../../data/bookingOptions";
import { bookingSteps } from "../../data/bookingSteps";
import type { BookingPage, Go } from "../../navigation";
import BookingOutcomePage from "./BookingOutcomePage";
import ExamPage from "./ExamPage";
import WorkplacePage from "./WorkplacePage";
import DateTimePage from "./DateTimePage";
import ReviewPage from "./ReviewPage";

type BookingRoutesProps = {
  page: BookingPage;
  booking: Booking;
  go: Go;
  updateBooking: (patch: Partial<Booking>) => void;
  onContact: () => void;
  confirmBooking: () => void;
  openProfile: () => void;
  onWorkplaceDetails: (workplace: BookingWorkplace) => void;
};

export default function BookingRoutes({
  page,
  booking,
  go,
  updateBooking,
  onContact,
  confirmBooking,
  openProfile,
  onWorkplaceDetails,
}: BookingRoutesProps) {
  const [workplaceQuery, setWorkplaceQuery] = useState("");
  const [showAllWorkplaces, setShowAllWorkplaces] = useState(false);
  const [doctorQuery, setDoctorQuery] = useState("");
  const [fromDate, setFromDate] = useState(initialBooking.date);

  let content: ReactNode;
  switch (page) {
    case "exam":
      content = <ExamPage exam={booking.exam} />;
      break;
    case "workplace":
      content = (
        <WorkplacePage
          booking={booking}
          query={workplaceQuery}
          onQueryChange={setWorkplaceQuery}
          showAllWorkplaces={showAllWorkplaces}
          onToggleWorkplaces={() => setShowAllWorkplaces(show => !show)}
          onSelectWorkplace={updateBooking}
          onWorkplaceDetails={onWorkplaceDetails}
        />
      );
      break;
    case "datetime":
      content = (
        <DateTimePage
          booking={booking}
          doctorQuery={doctorQuery}
          onDoctorQueryChange={setDoctorQuery}
          fromDate={fromDate}
          onFromDateChange={setFromDate}
          onSelectSlot={updateBooking}
        />
      );
      break;
    case "review":
      content = <ReviewPage booking={booking} go={go} openProfile={openProfile} />;
      break;
    case "confirmed":
    case "unavailable":
      content = (
        <BookingOutcomePage
          outcome={page}
          booking={booking}
          go={go}
          onContact={onContact}
          onWorkplaceDetails={onWorkplaceDetails}
        />
      );
  }
  const activeStepIndex = bookingSteps.findIndex(step => step.page === page);
  const activeStep = bookingSteps[activeStepIndex];
  const previousStep = bookingSteps[activeStepIndex - 1];
  const nextStep = bookingSteps[activeStepIndex + 1];

  return (
    <BookingLayout activeStepIndex={activeStepIndex} booking={booking} go={go}>
      {content}
      {activeStep && (
        <BookingActions
          back={{ label: activeStep.backLabel, onClick: () => go(previousStep?.page ?? "exams") }}
          onNext={nextStep ? () => go(nextStep.page) : confirmBooking}
          nextLabel={activeStep.nextLabel}
        />
      )}
    </BookingLayout>
  );
}
