import { useCallback, useEffect, useRef, useState } from "react";
import { getBookingOutcome, type Appointment, type Booking, type BookingWorkplace } from "../booking";
import { initialAppointments } from "../data/appointments";
import { initialBooking } from "../data/bookingOptions";
import { createPreparationProgress } from "../data/preparationSteps";
import { readPage, type Page } from "../navigation";
import useOverlayFocus from "./useOverlayFocus";

type OverlayName = "menu" | "detail";

export default function useAppState() {
  const [page, setPage] = useState<Page>(readPage);
  const [overlay, setOverlay] = useState<OverlayName | null>(null);
  const [contactsOpen, setContactsOpen] = useState(false);
  const overlayTrigger = useRef<HTMLElement | null>(null);
  const [booking, setBooking] = useState<Booking>(initialBooking);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [activeAppointmentId, setActiveAppointmentId] = useState(initialAppointments[0]?.id);
  const [canReturnToBooking, setCanReturnToBooking] = useState(false);
  const [detailContent, setDetailContent] = useState({
    title: "",
    text: "",
    showCancel: false
  });
  const [pendingCancellationId, setPendingCancellationId] = useState<string | null>(null);
  const activeAppointment = appointments.find(appointment => appointment.id === activeAppointmentId) ?? appointments[0];

  const closeOverlay = useCallback(() => {
    setOverlay(null);
    setPendingCancellationId(null);
  }, []);

  useEffect(() => {
    function syncHash() {
      const nextPage = readPage();
      setPage(nextPage);
      if (nextPage !== "profile") setCanReturnToBooking(false);
      closeOverlay();
      setContactsOpen(false);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [closeOverlay]);

  useOverlayFocus(overlay, overlayTrigger, closeOverlay);

  function go(nextPage: Page) {
    setPage(nextPage);
    closeOverlay();
    setContactsOpen(false);
    setCanReturnToBooking(false);
    if (window.location.hash !== `#${nextPage}`) window.location.hash = nextPage;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openMenu() {
    setOverlay("menu");
  }

  function toggleContacts() {
    if (overlay) {
      if (!contactsOpen) overlayTrigger.current = null;
      closeOverlay();
    }
    setContactsOpen(current => !current);
  }

  function showDetails(title: string, text: string) {
    setDetailContent({ title, text, showCancel: false });
    setOverlay("detail");
  }

  function showWorkplaceDetails({ workplace, address }: BookingWorkplace) {
    showDetails(workplace, address);
  }

  function updateBooking(patch: Partial<Booking>) {
    setBooking(current => ({ ...current, ...patch }));
  }

  function selectExam(exam: string) {
    updateBooking({ exam });
    go("exam");
  }

  function confirmBooking() {
    const outcome = getBookingOutcome(booking);
    if (outcome === "confirmed") {
      const existing = appointments.find(appointment =>
        !appointment.past &&
        appointment.exam === booking.exam &&
        appointment.workplace === booking.workplace &&
        appointment.date === booking.date &&
        appointment.time === booking.time
      );
      const id = existing?.id ?? `booking-${Date.now()}`;
      if (!existing) {
        const appointment = { ...booking, id, completed: createPreparationProgress() };
        setAppointments(current => [appointment, ...current]);
      }
      setActiveAppointmentId(id);
    }
    go(outcome);
  }

  function prepareAppointment(appointment: Appointment) {
    setActiveAppointmentId(appointment.id);
    go("preparation");
  }

  function requestCancellation(id: string) {
    setPendingCancellationId(id);
    setDetailContent({
      title: "Zrušiť termín?",
      text: "Naozaj chcete zrušiť tento termín?",
      showCancel: true
    });
    setOverlay("detail");
  }

  function cancelAppointment() {
    setAppointments(current => current.filter(appointment => appointment.id !== pendingCancellationId));
    closeOverlay();
  }

  function togglePreparationStep(index: number) {
    if (!activeAppointment) return;
    setAppointments(current => current.map(appointment => {
      if (appointment.id !== activeAppointment.id) return appointment;
      const completed = appointment.completed.map((done, stepIndex) => stepIndex === index ? !done : done);
      return { ...appointment, completed };
    }));
  }

  function openProfileFromBooking() {
    go("profile");
    setCanReturnToBooking(true);
  }

  function returnToBooking() {
    go("review");
  }

  return {
    page,
    overlay,
    booking,
    appointments,
    activeAppointment,
    canReturnToBooking,
    detailContent,
    contactsOpen,
    go,
    closeOverlay,
    toggleContacts,
    showDetails,
    selectExam,
    confirmBooking,
    openMenu,
    updateBooking,
    prepareAppointment,
    requestCancellation,
    cancelAppointment,
    togglePreparationStep,
    openProfileFromBooking,
    returnToBooking,
    showWorkplaceDetails
  };
}
export type AppState = ReturnType<typeof useAppState>;
