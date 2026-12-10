import type { BookingOutcome } from "./booking";

export const pages = [
  "home",
  "exams",
  "search",
  "doctors",
  "workplaces",
  "appointments",
  "profile",
  "exam",
  "workplace",
  "datetime",
  "review",
  "unavailable",
  "confirmed",
  "preparation",
  "about",
] as const;
export type Page = typeof pages[number];
export type BookingPage = "exam" | "workplace" | "datetime" | "review" | BookingOutcome;
export type Go = (page: Page) => void;

export const pageLabels: Readonly<Record<Page, string>> = {
  home: "Úvod",
  exams: "Vyšetrenia",
  search: "Nájsť vyšetrenie",
  doctors: "Lekári",
  workplaces: "Pracoviská",
  appointments: "Moje termíny",
  profile: "Profil",
  exam: "Vybrané vyšetrenie",
  workplace: "Výber pracoviska",
  datetime: "Dátum a čas",
  review: "Kontrola údajov",
  unavailable: "Obsadený termín",
  confirmed: "Potvrdený termín",
  preparation: "Príprava",
  about: "O nás",
};

export const patientDirectoryPages = ["exams", "doctors", "workplaces"] as const;

export function readPage(hash = window.location.hash): Page {
  const page = hash.slice(1) as Page;
  return pages.includes(page) ? page : "home";
}
