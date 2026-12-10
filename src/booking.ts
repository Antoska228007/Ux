export type BookingWorkplace = {
  workplace: string;
  address: string;
};

export type Booking = BookingWorkplace & {
  exam: string;
  date: string;
  time: string;
  doctor: string;
};

export type Appointment = Booking & {
  id: string;
  past?: boolean;
  completed: boolean[];
};

export type BookingOutcome = "unavailable" | "confirmed";

export const unavailableDemoSlot = {
  date: "2026-11-04",
  time: "09:30",
} as const;

let bookingDateFormatter: Intl.DateTimeFormat | undefined;

export function formatBookingDate(date: string) {
  bookingDateFormatter ??= new Intl.DateTimeFormat("sk-SK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return bookingDateFormatter.format(new Date(`${date}T12:00:00`));
}

export function formatBookingDateTime({ date, time }: Pick<Booking, "date" | "time">) {
  return `${formatBookingDate(date)} · ${time}`;
}

export function getBookingOutcome({ date, time }: Pick<Booking, "date" | "time">): BookingOutcome {
  const isUnavailable = date === unavailableDemoSlot.date && time === unavailableDemoSlot.time;
  return isUnavailable ? "unavailable" : "confirmed";
}
