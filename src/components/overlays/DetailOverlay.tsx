import OverlayPanel from "./OverlayPanel";

type DetailOverlayProps = {
  open: boolean;
  title: string;
  text: string;
  close: () => void;
  cancel: (() => void) | null;
};
export default function DetailOverlay({
  open,
  title,
  text,
  close,
  cancel
}: DetailOverlayProps) {
  return (
    <OverlayPanel open={open} title={title} close={close}>
      <p className="detail-text">{text}</p>
      {cancel && (
        <div className="dialog-actions">
          <button className="light-button" onClick={close}>Ponechať termín</button>
          <button className="danger-button" onClick={cancel}>Potvrdiť zrušenie</button>
        </div>
      )}
    </OverlayPanel>
  );
}
