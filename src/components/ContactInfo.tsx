const supportEmail = "info@avasvbegwff.com";
const contactMethods = [
  {
    icon: "☎︎",
    label: "Telefón",
    value: "+421 9XX XXX XXX",
    href: "tel:+421900000000",
    action: "Zavolať",
  },
  {
    icon: "✉︎",
    label: "E-mail",
    value: supportEmail,
    href: `mailto:${supportEmail}`,
    action: "Napísať",
  },
];

export default function ContactInfo() {
  return (
    <div className="contact-list">
      {contactMethods.map(({ icon, label, value, href, action }) => (
        <div className="contact-row" key={label}>
          <span className="contact-icon" aria-hidden="true">{icon}</span>
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
          <a className="light-button" href={href}>{action}</a>
        </div>
      ))}
    </div>
  );
}
