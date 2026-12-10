import type { Page } from "../navigation";
export const quickLinks: {
  title: string;
  image: string;
  page: Page;
}[] = [
  {
    title: "Naši lekári",
    image: "f09e5.png",
    page: "doctors"
  },
  {
    title: "Naše pracoviská",
    image: "9c1ce.png",
    page: "workplaces"
  },
  {
    title: "Moje termíny",
    image: "2d05f.png",
    page: "appointments"
  },
  {
    title: "Ponúkané vyšetrenia",
    image: "ddb22.png",
    page: "exams"
  },
];
