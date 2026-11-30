import { useId, useState } from 'react';
import { useSelector } from 'react-redux';
import { Button } from '../../components/Button.jsx';
import { Dialog } from '../../components/Dialog.jsx';
import { inputClass } from '../../components/formStyles.js';
import { selectProjects } from './projectSelectors.js';
import { PROJECT_STATUSES, STATUS_META } from './status.js';
import { DESCRIPTION_MAX_LENGTH, validateProject } from './validateProject.js';

const EMPTY_VALUES = { name: '', description: '', status: 'planned' };

/** Create form when `project` is null, edit form (prefilled) otherwise. */
export function ProjectFormDialog({ project, onSubmit, onClose }) {
  const projects = useSelector(selectProjects);
  const [values, setValues] = useState(
    project ? { name: project.name, description: project.description, status: project.status } : EMPTY_VALUES,
  );
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const id = useId();
  const isEditing = Boolean(project);

  function handleChange(event) {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    // Validate live only after the first submit attempt, so users aren't nagged while typing.
    if (hasSubmitted) setErrors(validateProject(next, projects, project?.id));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateProject(values, projects, project?.id);
    setErrors(nextErrors);
    setHasSubmitted(true);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }
    onSubmit(values);
  }

  const fieldProps = (name) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <Dialog onClose={onClose} aria-labelledby={`${id}-title`}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="border-b border-zinc-100 px-6 py-4">
          <h2 id={`${id}-title`} className="text-base font-semibold">
            {isEditing ? 'Edit project' : 'New project'}
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            {isEditing ? 'Update the details or move the project to a new status.' : 'Add a project for the team to track.'}
          </p>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div>
            <label htmlFor={`${id}-name`} className="block text-sm font-medium text-zinc-800">
              Project name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              {...fieldProps('name')}
              type="text"
              required
              placeholder="e.g. Checkout Redesign"
              autoComplete="off"
              className={`${inputClass} mt-1.5`}
            />
            <FieldError id={`${id}-name-error`} message={errors.name} />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor={`${id}-description`} className="block text-sm font-medium text-zinc-800">
                Description <span className="font-normal text-zinc-400">(optional)</span>
              </label>
              <span
                className={`text-xs tabular-nums ${
                  values.description.trim().length > DESCRIPTION_MAX_LENGTH ? 'text-red-600' : 'text-zinc-400'
                }`}
              >
                {values.description.trim().length}/{DESCRIPTION_MAX_LENGTH}
              </span>
            </div>
            <textarea
              {...fieldProps('description')}
              rows={3}
              placeholder="What is this project about and what does done look like?"
              className={`${inputClass} mt-1.5 resize-none`}
            />
            <FieldError id={`${id}-description-error`} message={errors.description} />
          </div>

          <div>
            <label htmlFor={`${id}-status`} className="block text-sm font-medium text-zinc-800">
              Status
            </label>
            <select {...fieldProps('status')} className={`${inputClass} mt-1.5`}>
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_META[status].label}
                </option>
              ))}
            </select>
            <FieldError id={`${id}-status-error`} message={errors.status} />
          </div>
        </div>

        <div className="flex justify-end gap-2 rounded-b-xl border-t border-zinc-100 bg-zinc-50 px-6 py-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{isEditing ? 'Save changes' : 'Create project'}</Button>
        </div>
      </form>
    </Dialog>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}
