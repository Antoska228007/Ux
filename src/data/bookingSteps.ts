import { formatBookingDateTime, type Booking } from "../booking";
import type { BookingPage } from "../navigation";

type BookingStep = {
  page: BookingPage;
  label: string;
  backLabel: string;
  nextLabel: string;
  completedLabel?: (booking: Booking) => string;
};

export const bookingSteps: readonly BookingStep[] = [
  {
    page: "exam",
    label: "Vyšetrenie",
    backLabel: "Späť k vyšetreniam",
    nextLabel: "Pokračovať na pracovisko",
    completedLabel: booking => booking.exam,
  },
  {
    page: "workplace",
    label: "Pracovisko",
    backLabel: "Späť na vyšetrenie",
    nextLabel: "Pokračovať na termíny",
    completedLabel: booking => booking.workplace,
  },
  {
    page: "datetime",
    label: "Dátum a čas",
    backLabel: "Späť na pracoviská",
    nextLabel: "Pokračovať ku kontrole",
    completedLabel: formatBookingDateTime,
  },
  {
    page: "review",
    label: "Kontrola a potvrdenie",
    backLabel: "Späť na termíny",
    nextLabel: "Potvrdiť objednanie",
  },
];
