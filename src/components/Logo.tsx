export default function Logo({
  onClick
}: {
  onClick: () => void;
}) {
  return (
    <button className="logo" onClick={onClick} aria-label="Zdravie – úvodná stránka">
      <img src="/assets/30094.png" alt="" />
      <strong>ZDRAVIE</strong>
    </button>
  );
}
