import { Pencil, Trash2 } from 'lucide-react';
import { IconButton } from '../../components/Button.jsx';

export function ProjectActions({ project, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-end gap-0.5">
      <IconButton icon={Pencil} label={`Edit ${project.name}`} onClick={() => onEdit(project)} />
      <IconButton icon={Trash2} tone="danger" label={`Delete ${project.name}`} onClick={() => onDelete(project)} />
    </div>
  );
}
