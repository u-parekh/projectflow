import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ConfirmDialog } from '../../components/ConfirmDialog.jsx';
import { toastShown } from '../toasts/toastsSlice.js';
import { ProjectFormDialog } from './ProjectFormDialog.jsx';
import { projectAdded, projectDeleted, projectUpdated } from './projectsSlice.js';

/**
 * Owns the create/edit/delete dialogs and the Redux dispatches behind them, so pages only
 * wire buttons to `openCreate`, `openEdit` and `requestDelete` and render `dialogs`.
 */
export function useProjectDialogs() {
  const dispatch = useDispatch();
  const [formTarget, setFormTarget] = useState(null); // null = closed, 'new' = create, project = edit
  const [deleteTarget, setDeleteTarget] = useState(null);

  function handleSave(values) {
    const name = values.name.trim();
    if (formTarget === 'new') {
      dispatch(projectAdded(values));
      dispatch(toastShown({ message: `Created “${name}”.` }));
    } else {
      dispatch(projectUpdated({ id: formTarget.id, ...values }));
      dispatch(toastShown({ message: `Saved changes to “${name}”.` }));
    }
    setFormTarget(null);
  }

  function handleDelete() {
    dispatch(projectDeleted(deleteTarget.id));
    dispatch(toastShown({ message: `Deleted “${deleteTarget.name}”.` }));
    setDeleteTarget(null);
  }

  const dialogs = (
    <>
      {formTarget && (
        <ProjectFormDialog
          project={formTarget === 'new' ? null : formTarget}
          onSubmit={handleSave}
          onClose={() => setFormTarget(null)}
        />
      )}
      {deleteTarget && (
        <ConfirmDialog
          title="Delete this project?"
          message={`“${deleteTarget.name}” will be permanently removed. This can’t be undone.`}
          confirmLabel="Delete project"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );

  return {
    openCreate: () => setFormTarget('new'),
    openEdit: setFormTarget,
    requestDelete: setDeleteTarget,
    dialogs,
  };
}
