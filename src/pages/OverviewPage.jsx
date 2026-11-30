import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { ProjectManager } from '../features/projects/ProjectManager.jsx';
import { SummaryCards } from '../features/projects/SummaryCards.jsx';
import { useProjectDialogs } from '../features/projects/useProjectDialogs.jsx';
import { ActivityFeed } from '../features/realtime/ActivityFeed.jsx';
import { greetingForHour } from '../utils/date.js';

export default function OverviewPage() {
  const [status, setStatus] = useState('all');
  const { openCreate, openEdit, requestDelete, dialogs } = useProjectDialogs();

  return (
    <div className="space-y-8">
      <PageHeader
        title={greetingForHour()}
        description="Here’s where the team’s projects stand today. Status changes from the team stream in live."
        actions={
          <Button icon={Plus} onClick={openCreate}>
            New project
          </Button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SummaryCards />
        </div>
        <ActivityFeed />
      </div>

      <ProjectManager
        status={status}
        onStatusChange={setStatus}
        onCreate={openCreate}
        onEdit={openEdit}
        onDelete={requestDelete}
      />

      {dialogs}
    </div>
  );
}
