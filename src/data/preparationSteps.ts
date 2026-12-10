type PreparationStep = {
  when: string;
  title: string;
  text: string;
  fastingHours?: number;
};

export const preparationSteps: readonly PreparationStep[] = [
  {
    when: "Deň pred vyšetrením",
    title: "Zvoliť ľahkú, nenadúvajúcu stravu",
    text: "Na večeru si vyberte ľahké jedlo. Vynechajte strukoviny, čerstvé pečivo, ťažké jedlá a sýtené nápoje."
  },
  {
    when: "Pred vyšetrením · presný čas",
    title: "Nejesť aspoň 4 hodiny pred vyšetrením",
    text: "Ak vám pracovisko určilo dlhšie lačnenie, dodržte jeho pokyny.",
    fastingHours: 4
  },
  {
    when: "V deň vyšetrenia",
    title: "Nefajčiť a nežuť žuvačku",
    text: "V deň vyšetrenia pred návštevou nefajčite ani nežujte žuvačku."
  },
  {
    when: "Pred vyšetrením",
    title: "Piť len malé množstvo nesýtenej vody",
    text: "Pred USG brucha prijímajte nesýtenú vodu len v malom množstve. Individuálny pitný režim si overte u svojho pracoviska."
  },
];

export function createPreparationProgress() {
  return preparationSteps.map(() => false);
}

export function countCompletedSteps(completed: readonly boolean[]) {
  return completed.reduce((count, done) => count + (done ? 1 : 0), 0);
}
