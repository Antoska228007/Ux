export default function HelpBar({
  title,
  text,
  open
}: {
  title: string;
  text: string;
  open: () => void;
}) {
  return (
    <aside className="help-bar">
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
      <button className="light-button" aria-controls="site-contacts" onClick={open}>
        <span aria-hidden="true">⌕</span>
        {" Kontaktovať nás"}
      </button>
    </aside>
  );
}
