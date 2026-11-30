import { useId } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from './Button.jsx';
import { Dialog } from './Dialog.jsx';

export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }) {
  const titleId = useId();
  const messageId = useId();

  return (
    <Dialog onClose={onCancel} aria-labelledby={titleId} aria-describedby={messageId} role="alertdialog">
      <div className="flex gap-4 p-6">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50">
          <TriangleAlert className="size-5 text-red-600" aria-hidden="true" />
        </div>
        <div>
          <h2 id={titleId} className="text-base font-semibold">
            {title}
          </h2>
          <p id={messageId} className="mt-1 text-sm text-zinc-600">
            {message}
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2 rounded-b-xl border-t border-zinc-100 bg-zinc-50 px-6 py-3">
        {/* Cancel comes first so it receives initial focus: the safe choice for a destructive action. */}
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
