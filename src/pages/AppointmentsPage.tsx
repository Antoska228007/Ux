import { useState } from "react";
import type { Appointment } from "../booking";
import AppointmentCard from "../components/AppointmentCard";
import HelpBar from "../components/HelpBar";
import PageBody from "../components/PageBody";

const appointmentGroups = [
  { id: "upcoming", label: "Nadchádzajúce" },
  { id: "past", label: "Minulé" },
] as const;
const appointmentTabs = [{ id: "all", label: "Všetky" }, ...appointmentGroups] as const;
type AppointmentTab = (typeof appointmentTabs)[number]["id"];

export default function AppointmentsPage({
  contact,
  appointments,
  prepare,
  cancel
}: {
  contact: () => void;
  appointments: readonly Appointment[];
  prepare: (appointment: Appointment) => void;
  cancel: (id: string) => void;
}) {
  const [tab, setTab] = useState<AppointmentTab>("all");
  const [expandedAppointmentId, setExpandedAppointmentId] = useState<string | null>(null);
  const upcoming: Appointment[] = [];
  const past: Appointment[] = [];
  for (const appointment of appointments) {
    if (appointment.past) past.push(appointment);
    else upcoming.push(appointment);
  }
  const appointmentsByTab = { all: appointments, upcoming, past };
  const visibleGroups = tab === "all" ? appointmentGroups : appointmentGroups.filter(group => group.id === tab);

  function toggleDetails(id: string) {
    setExpandedAppointmentId(current => current === id ? null : id);
  }

  return (
    <PageBody>
      <h1 className="centered-page-title">Moje termíny</h1>
      <div className="tabs" role="tablist" aria-label="Termíny">
        {appointmentTabs.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "active" : ""}
            onClick={() => setTab(id)}
          >
            {label}
            {" ("}
            {appointmentsByTab[id].length}
            )
          </button>
        ))}
      </div>
      {visibleGroups.map(({ id, label }) => {
        const groupAppointments = appointmentsByTab[id];
        return (
          <section key={id}>
            <div className="subheading">
              <h2>{label}</h2>
              <span>{groupAppointments.length} termíny</span>
            </div>
            {groupAppointments.length === 0 && <p>Žiadne termíny.</p>}
            {groupAppointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                expanded={expandedAppointmentId === appointment.id}
                onToggleDetails={toggleDetails}
                onPrepare={prepare}
                onCancel={cancel}
              />
            ))}
          </section>
        );
      })}
      <HelpBar
        title="Potrebujete pomoc s termínom?"
        text="Pomôžeme vám s vašimi termínmi."
        open={contact}
      />
    </PageBody>
  );
}
