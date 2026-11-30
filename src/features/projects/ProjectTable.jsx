import { StatusBadge } from '../../components/StatusBadge.jsx';
import { formatDate, formatDateTime, formatRelative } from '../../utils/date.js';
import { ProjectActions } from './ProjectActions.jsx';

export function ProjectTable({ projects, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <table className="w-full table-fixed text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">Project</th>
            <th scope="col" className="w-36 px-4 py-2.5 font-medium">Status</th>
            <th scope="col" className="w-32 px-4 py-2.5 font-medium">Created</th>
            <th scope="col" className="w-32 px-4 py-2.5 font-medium">Last updated</th>
            <th scope="col" className="w-24 px-4 py-2.5">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {projects.map((project) => (
            <tr key={project.id} className="transition-colors hover:bg-zinc-50/70">
              <td className="px-4 py-3">
                <p className="truncate font-medium text-zinc-900">{project.name}</p>
                <p className="truncate text-[13px] text-zinc-500" title={project.description}>
                  {project.description || 'No description'}
                </p>
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={project.status} />
              </td>
              <td className="px-4 py-3 text-zinc-600 tabular-nums">
                <time dateTime={project.createdAt}>{formatDate(project.createdAt)}</time>
              </td>
              <td className="px-4 py-3 text-zinc-600">
                <time dateTime={project.updatedAt} title={formatDateTime(project.updatedAt)}>
                  {formatRelative(project.updatedAt)}
                </time>
              </td>
              <td className="px-3 py-3">
                <ProjectActions project={project} onEdit={onEdit} onDelete={onDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
