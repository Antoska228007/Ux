import { useState } from "react";
import type { AppState } from "./hooks/useAppState";
import HomePage from "./pages/HomePage";
import ExamsPage from "./pages/ExamsPage";
import SearchPage from "./pages/SearchPage";
import DoctorsPage from "./pages/DoctorsPage";
import WorkplacesPage from "./pages/WorkplacesPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import ProfilePage from "./pages/ProfilePage";
import PreparationPage from "./pages/PreparationPage";
import AboutPage from "./pages/AboutPage";
import BookingRoutes from "./pages/booking/BookingRoutes";
import PageBody from "./components/PageBody";
export default function AppRoutes({
  app
}: {
  app: AppState;
}) {
  const [examPage, setExamPage] = useState(1);

  switch (app.page) {
    case "home":
      return <HomePage go={app.go} selectExam={app.selectExam} />;
    case "exams":
      return <ExamsPage page={examPage} setPage={setExamPage} selectExam={app.selectExam} contact={app.toggleContacts} />;
    case "search":
      return <SearchPage selectExam={app.selectExam} contact={app.toggleContacts} />;
    case "doctors":
      return <DoctorsPage contact={app.toggleContacts} detail={app.showDetails} />;
    case "workplaces":
      return <WorkplacesPage contact={app.toggleContacts} detail={app.showDetails} />;
    case "appointments":
      return (
        <AppointmentsPage
          contact={app.toggleContacts}
          appointments={app.appointments}
          prepare={app.prepareAppointment}
          cancel={app.requestCancellation}
        />
      );
    case "profile":
      return <ProfilePage returnToBooking={app.canReturnToBooking ? app.returnToBooking : null} />;
    case "preparation":
      if (!app.activeAppointment) {
        return (
          <PageBody>
            <h1>Žiadne termíny</h1>
            <button className="dark-button" onClick={() => app.go("search")}>
              Objednať vyšetrenie
            </button>
          </PageBody>
        );
      }
      return (
        <PreparationPage
          appointment={app.activeAppointment}
          onToggleStep={app.togglePreparationStep}
          go={app.go}
          onWorkplaceDetails={app.showWorkplaceDetails}
        />
      );
    case "about":
      return <AboutPage go={app.go} contact={app.toggleContacts} />;
    default:
      return (
        <BookingRoutes
          page={app.page}
          booking={app.booking}
          updateBooking={app.updateBooking}
          go={app.go}
          onContact={app.toggleContacts}
          confirmBooking={app.confirmBooking}
          openProfile={app.openProfileFromBooking}
          onWorkplaceDetails={app.showWorkplaceDetails}
        />
      );
  }
}
