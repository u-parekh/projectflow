import { StatusBadge } from '../../components/StatusBadge.jsx';
import { formatDate, formatDateTime, formatRelative } from '../../utils/date.js';
import { ProjectActions } from './ProjectActions.jsx';

export function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <li className="rounded-xl border border-zinc-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-zinc-900">{project.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{project.description || 'No description'}</p>
        </div>
        <ProjectActions project={project} onEdit={onEdit} onDelete={onDelete} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-500">
        <StatusBadge status={project.status} />
        <span>
          Created <time dateTime={project.createdAt}>{formatDate(project.createdAt)}</time>
        </span>
        <span>
          Updated{' '}
          <time dateTime={project.updatedAt} title={formatDateTime(project.updatedAt)}>
            {formatRelative(project.updatedAt)}
          </time>
        </span>
      </div>
    </li>
  );
}
