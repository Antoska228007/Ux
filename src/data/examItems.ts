export const abdominalUltrasoundTitle = "USG brucha";

export type ExamCatalogItem = {
  type: string;
  title: string;
  text: string;
  subtitle?: string;
};

export const examItems: readonly ExamCatalogItem[] = [
  {
    type: "USG",
    title: abdominalUltrasoundTitle,
    subtitle: "Ultrazvukové vyšetrenie",
    text: "Ultrazvukové vyšetrenie orgánov brušnej dutiny, napríklad pečene, žlčníka a obličiek."
  },
  {
    type: "ENDOSKOPIA",
    title: "Kolonoskopia",
    text: "Endoskopické vyšetrenie hrubého čreva pomocou ohybného prístroja s kamerou."
  },
  {
    type: "ENDOSKOPIA",
    title: "Gastroskopia",
    text: "Endoskopické vyšetrenie pažeráka, žalúdka a dvanástnika pomocou prístroja s kamerou."
  },
  {
    type: "CT",
    title: "CT vyšetrenie",
    subtitle: "Počítačová tomografia",
    text: "Zobrazovacie vyšetrenie vybranej oblasti tela pomocou röntgenového žiarenia."
  },
  {
    type: "MR",
    title: "MR vyšetrenie",
    subtitle: "Magnetická rezonancia",
    text: "Zobrazovacie vyšetrenie orgánov a tkanív pomocou magnetického poľa a rádiových vĺn."
  },
  {
    type: "LABORATÓRIUM",
    title: "Odber krvi",
    text: "Odber krvi na laboratórne vyšetrenia, napríklad krvného obrazu alebo glukózy."
  },
  {
    type: "KARDIOLÓGIA",
    title: "EKG vyšetrenie",
    text: "Vyšetrenie elektrickej aktivity srdca."
  },
  {
    type: "RTG",
    title: "RTG vyšetrenie",
    text: "Röntgenové zobrazenie vybranej oblasti tela."
  },
  {
    type: "OFTALMOLÓGIA",
    title: "Vyšetrenie zraku",
    text: "Kontrola zrakovej ostrosti a schopnosti vidieť do diaľky aj na blízko."
  },
  {
    type: "ORL",
    title: "Vyšetrenie sluchu",
    text: "Vyšetrenie sluchu pomocou tónov s rôznou výškou a hlasitosťou."
  },
];
