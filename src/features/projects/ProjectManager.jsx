import { useState } from 'react';
import { useSelector } from 'react-redux';
import { FolderOpen, Plus, SearchX } from 'lucide-react';
import { Button } from '../../components/Button.jsx';
import { EmptyState } from '../../components/EmptyState.jsx';
import { ProjectList } from './ProjectList.jsx';
import { ProjectsGate } from './ProjectsGate.jsx';
import { ProjectToolbar } from './ProjectToolbar.jsx';
import { selectStatusCounts, selectVisibleProjects } from './projectSelectors.js';
import { STATUS_META } from './status.js';

/**
 * Search + filter + sort + list. Search text and sort order are view state, so they live here;
 * the status filter is passed in because pages control it (URL or local state). The Redux
 * collection itself is only ever read here.
 */
export function ProjectManager({ status, onStatusChange, onCreate, onEdit, onDelete }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const projects = useSelector((state) => selectVisibleProjects(state, { status, query, sort }));
  const counts = useSelector(selectStatusCounts);

  const statusLabel = status === 'all' ? '' : `${STATUS_META[status].label.toLowerCase()} `;
  const clearFilters = () => {
    setQuery('');
    onStatusChange('all');
  };

  return (
    <section aria-label="Projects" className="space-y-4">
      <ProjectToolbar
        status={status}
        onStatusChange={onStatusChange}
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortChange={setSort}
        counts={counts}
      />

      <ProjectsGate>
        <p className="text-sm text-zinc-500" aria-live="polite">
          {projects.length} {statusLabel}
          {projects.length === 1 ? 'project' : 'projects'}
          {query.trim() && ` matching “${query.trim()}”`}
        </p>

        {counts.all === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No projects yet"
            description="Create your first project to start tracking its progress with the team."
            action={
              <Button icon={Plus} onClick={onCreate}>
                New project
              </Button>
            }
          />
        ) : projects.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching projects"
            description={
              query.trim()
                ? `Nothing in ${statusLabel || 'your '}projects matches “${query.trim()}”. Try a different word or clear the filters.`
                : `There are no ${statusLabel}projects right now.`
            }
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <ProjectList projects={projects} onEdit={onEdit} onDelete={onDelete} />
        )}
      </ProjectsGate>
    </section>
  );
}
