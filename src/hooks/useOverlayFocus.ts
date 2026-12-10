import { useEffect, type RefObject } from "react";

const focusableSelector = 'button:not(:disabled), a[href], input, select, [tabindex="0"]';

export default function useOverlayFocus(
  openOverlay: string | null,
  restoreFocusTo: RefObject<HTMLElement | null>,
  closeOverlay: () => void,
) {
  useEffect(() => {
    if (!openOverlay) {
      if (restoreFocusTo.current?.isConnected) restoreFocusTo.current.focus();
      restoreFocusTo.current = null;
      return;
    }

    restoreFocusTo.current ??= document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = document.querySelector<HTMLElement>('[role="dialog"][aria-modal="true"]');
    const getFocusableElements = () => dialog?.querySelectorAll<HTMLElement>(focusableSelector);
    getFocusableElements()?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay();
        return;
      }
      if (event.key !== "Tab") return;

      const elements = getFocusableElements();
      if (!elements?.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openOverlay, restoreFocusTo, closeOverlay]);
}
