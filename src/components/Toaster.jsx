import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { selectToasts, toastDismissed } from '../features/toasts/toastsSlice.js';

const AUTO_DISMISS_MS = 4000;

export function Toaster() {
  const toasts = useSelector(selectToasts);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

function Toast({ toast }) {
  const dispatch = useDispatch();
  const dismiss = () => dispatch(toastDismissed(toast.id));

  useEffect(() => {
    const timer = setTimeout(() => dispatch(toastDismissed(toast.id)), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [dispatch, toast.id]);

  const isError = toast.tone === 'error';
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg bg-zinc-900 py-3 pr-2 pl-4 text-sm text-white shadow-lg">
      <Icon className={`mt-0.5 size-4 shrink-0 ${isError ? 'text-red-400' : 'text-emerald-400'}`} aria-hidden="true" />
      <p className="flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="focus-ring -my-1 rounded p-1 text-zinc-400 hover:text-white"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
