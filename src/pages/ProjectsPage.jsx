import { Navigate, useNavigate, useParams } from 'react-router';
import { Plus } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { ProjectManager } from '../features/projects/ProjectManager.jsx';
import { useProjectDialogs } from '../features/projects/useProjectDialogs.jsx';
import { STATUS_META, statusFromSlug } from '../features/projects/status.js';

const PAGE_COPY = {
  all: { title: 'All projects', description: 'Every project the team is tracking, in one place.' },
  planned: { title: 'Planned', description: 'Scoped and approved, waiting for the team to pick them up.' },
  in_progress: { title: 'In progress', description: 'Projects the team is actively working on right now.' },
  completed: { title: 'Completed', description: 'Shipped work, kept here for reference.' },
  on_hold: { title: 'On hold', description: 'Paused projects that need a decision before work resumes.' },
};

export default function ProjectsPage() {
  const { statusSlug } = useParams();
  const navigate = useNavigate();
  const { openCreate, openEdit, requestDelete, dialogs } = useProjectDialogs();
  const status = statusSlug ? statusFromSlug(statusSlug) : 'all';

  if (!status) return <Navigate to="/projects" replace />;

  // The URL is the source of truth for the status filter, so filtered views are linkable.
  const handleStatusChange = (next) => navigate(next === 'all' ? '/projects' : `/projects/${STATUS_META[next].slug}`);

  return (
    <div className="space-y-6">
      <PageHeader
        title={PAGE_COPY[status].title}
        description={PAGE_COPY[status].description}
        actions={
          <Button icon={Plus} onClick={openCreate}>
            New project
          </Button>
        }
      />
      <ProjectManager
        status={status}
        onStatusChange={handleStatusChange}
        onCreate={openCreate}
        onEdit={openEdit}
        onDelete={requestDelete}
      />
      {dialogs}
    </div>
  );
}
