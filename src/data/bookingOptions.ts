import { unavailableDemoSlot, type Booking } from "../booking.ts";
import { abdominalUltrasoundTitle } from "./examItems.ts";
import { bratislavaCenter, bratislavaRuzinov, trnavaCenter } from "./workplaceItems.ts";

export const bookingWorkplaces = [bratislavaCenter, bratislavaRuzinov, trnavaCenter].map(
  ({ title, address }) => ({ workplace: title, address }),
);

export const bookingSlots = [
  {
    date: unavailableDemoSlot.date,
    doctor: "MUDr. Ján Novák",
    times: ["07:30", unavailableDemoSlot.time, "11:50"]
  },
  {
    date: "2026-11-05",
    doctor: "MUDr. Mária Kováčová",
    times: ["08:00", "10:20", "13:30"]
  },
  {
    date: "2026-11-12",
    doctor: "MUDr. Ján Novák",
    times: ["07:45", "09:15", "11:00"]
  },
  {
    date: "2026-11-16",
    doctor: "MUDr. Mária Kováčová",
    times: ["08:30", "10:00", "12:10"]
  },
];

export const initialBooking: Booking = {
  ...bookingWorkplaces[0],
  ...unavailableDemoSlot,
  exam: abdominalUltrasoundTitle,
  doctor: bookingSlots[0].doctor,
};
