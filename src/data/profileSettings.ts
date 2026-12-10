export const demoPatient = {
  name: "Meno Priezvisko",
  email: "meno@example.com",
  phone: "+421 9XX XXX XXX",
};

export const profileSettings = [
  {
    title: "Údaje profilu",
    items: [
      {
        label: "Meno a priezvisko",
        value: demoPatient.name,
        action: "Zmeniť meno"
      },
      {
        label: "E-mailová adresa",
        value: demoPatient.email,
        action: "Zmeniť e-mail"
      },
      {
        label: "Telefónne číslo",
        value: demoPatient.phone,
        action: "Zmeniť telefón"
      },
    ]
  },
  {
    title: "Všeobecné nastavenia",
    items: [
      {
        label: "Jazyk stránky",
        value: "Slovenčina",
        action: "Slovenčina⌄"
      },
      {
        label: "Téma stránky",
        value: "Svetlá",
        action: "Svetlá⌄"
      },
      {
        label: "Formát času",
        value: "24-hodinový",
        action: "24-hodinový⌄"
      },
      {
        label: "Pripomienky a príprava",
        value: "",
        action: "Spravovať upozornenia"
      },
    ]
  },
  {
    title: "Zabezpečenie",
    items: [
      {
        label: "Heslo",
        value: "",
        action: "Zmeniť heslo"
      },
      {
        label: "Dvojstupňové overenie",
        value: "Vypnuté",
        action: "Zapnúť overenie"
      },
      {
        label: "Aktívne prihlásenia",
        value: "",
        action: "Spravovať prihlásenia"
      },
      {
        label: "Odhlásenie",
        value: "",
        action: "Odhlásiť sa"
      },
    ]
  },
] as const;
