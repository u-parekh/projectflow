import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RotateCcw } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { ConfirmDialog } from '../components/ConfirmDialog.jsx';
import { ConnectionIndicator } from '../components/ConnectionIndicator.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { projectsReset } from '../features/projects/projectsSlice.js';
import { liveUpdatesToggled, selectLiveUpdatesEnabled } from '../features/realtime/realtimeSlice.js';
import { toastShown } from '../features/toasts/toastsSlice.js';
import { SOCKET_URL } from '../services/socket.js';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const liveUpdatesEnabled = useSelector(selectLiveUpdatesEnabled);
  const [isConfirmingReset, setConfirmingReset] = useState(false);

  function handleReset() {
    dispatch(projectsReset());
    dispatch(toastShown({ message: 'Sample projects restored.' }));
    setConfirmingReset(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Control realtime updates and the data stored in this browser." />

      <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white">
        <SettingRow
          title="Live status updates"
          description={
            <>
              Receive project status changes from the realtime server at{' '}
              <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs">{SOCKET_URL}</code>.
            </>
          }
          footer={<ConnectionIndicator />}
        >
          <Switch
            label="Live status updates"
            checked={liveUpdatesEnabled}
            onChange={() => dispatch(liveUpdatesToggled())}
          />
        </SettingRow>

        <SettingRow
          title="Restore sample projects"
          description="Replace the projects saved in this browser with the original sample set. Projects you created or edited will be lost."
        >
          <Button variant="secondary" icon={RotateCcw} onClick={() => setConfirmingReset(true)}>
            Restore
          </Button>
        </SettingRow>
      </div>

      {isConfirmingReset && (
        <ConfirmDialog
          title="Restore sample projects?"
          message="Your current projects will be replaced with the original sample set. This can’t be undone."
          confirmLabel="Restore samples"
          onConfirm={handleReset}
          onCancel={() => setConfirmingReset(false)}
        />
      )}
    </div>
  );
}

function SettingRow({ title, description, footer, children }) {
  return (
    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="max-w-xl">
        <h2 className="text-sm font-semibold text-zinc-900">{title}</h2>
        <p className="mt-1 text-sm text-zinc-500">{description}</p>
        {footer && <div className="mt-2">{footer}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Switch({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`focus-ring relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-indigo-600' : 'bg-zinc-300'
      }`}
    >
      <span
        className={`inline-block size-5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-5.5' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}
