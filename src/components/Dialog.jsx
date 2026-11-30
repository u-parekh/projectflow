import { useCallback } from 'react';

const MODAL_CLASS =
  'm-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white p-0 text-zinc-900 shadow-xl ring-1 ring-zinc-900/5';

/**
 * Thin wrapper around the native <dialog>. showModal() gives us a focus trap, Escape-to-close
 * and an inert background for free. Render it conditionally: mounting opens it, unmounting
 * closes it and returns focus to whatever opened it.
 */
export function Dialog({ onClose, className = MODAL_CLASS, children, ...props }) {
  const openOnMount = useCallback((node) => {
    if (!node) return undefined;
    const opener = document.activeElement;
    node.showModal();
    return () => opener?.focus?.();
  }, []);

  return (
    <dialog
      ref={openOnMount}
      className={className}
      onClose={onClose}
      // A click on the dialog element itself (not its content) is a click on the backdrop.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      {...props}
    >
      {children}
    </dialog>
  );
}
