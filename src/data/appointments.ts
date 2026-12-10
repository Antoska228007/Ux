import type { Appointment } from "../booking";
import { initialBooking } from "./bookingOptions";
import { createPreparationProgress } from "./preparationSteps";
import { kosiceCenter } from "./workplaceItems";

export const initialAppointments: readonly Appointment[] = [
  {
    ...initialBooking,
    id: "usg-demo",
    completed: createPreparationProgress()
  },
  {
    ...initialBooking,
    id: "mr-demo",
    exam: "MR vyšetrenie",
    workplace: kosiceCenter.title,
    address: kosiceCenter.address,
    date: "2026-11-12",
    time: "11:00",
    completed: createPreparationProgress()
  },
  {
    ...initialBooking,
    id: "ct-past",
    exam: "CT vyšetrenie",
    date: "2026-10-12",
    time: "10:00",
    past: true,
    completed: createPreparationProgress()
  },
  {
    ...initialBooking,
    id: "mr-past",
    exam: "MR vyšetrenie",
    date: "2026-10-01",
    time: "11:00",
    past: true,
    completed: createPreparationProgress()
  },
];
