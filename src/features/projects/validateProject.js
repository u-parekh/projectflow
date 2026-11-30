import { PROJECT_STATUSES } from './status.js';

export const NAME_MAX_LENGTH = 80;
export const DESCRIPTION_MAX_LENGTH = 240;

/** Returns { field: message }. An empty object means the values are valid. */
export function validateProject(values, existingProjects = [], editingId = null) {
  const errors = {};
  const name = values.name.trim();

  if (!name) {
    errors.name = 'Project name is required.';
  } else if (name.length > NAME_MAX_LENGTH) {
    errors.name = `Keep the name under ${NAME_MAX_LENGTH} characters.`;
  } else if (
    existingProjects.some(
      (project) => project.id !== editingId && project.name.trim().toLowerCase() === name.toLowerCase(),
    )
  ) {
    errors.name = 'A project with this name already exists.';
  }

  if (values.description.trim().length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Keep the description under ${DESCRIPTION_MAX_LENGTH} characters.`;
  }

  if (!PROJECT_STATUSES.includes(values.status)) {
    errors.status = 'Choose a status.';
  }

  return errors;
}
