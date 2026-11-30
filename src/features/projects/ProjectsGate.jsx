import { useDispatch, useSelector } from 'react-redux';
import { TriangleAlert } from 'lucide-react';
import { Button } from '../../components/Button.jsx';
import { EmptyState } from '../../components/EmptyState.jsx';
import { loadProjects, projectsReset } from './projectsSlice.js';
import { selectProjectsError, selectProjectsLoadStatus } from './projectSelectors.js';

/** Shows a skeleton while projects load, an error with recovery actions, or the children once ready. */
export function ProjectsGate({ children }) {
  const dispatch = useDispatch();
  const status = useSelector(selectProjectsLoadStatus);
  const error = useSelector(selectProjectsError);

  if (status === 'failed') {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="Couldn’t load projects"
        description={error}
        action={
          <>
            <Button variant="secondary" onClick={() => dispatch(loadProjects())}>
              Try again
            </Button>
            <Button onClick={() => dispatch(projectsReset())}>Restore sample projects</Button>
          </>
        }
      />
    );
  }

  if (status !== 'succeeded') {
    return (
      <div aria-busy="true" className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <span className="sr-only">Loading projects…</span>
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex items-center gap-4 px-4 py-4 motion-safe:animate-pulse">
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-zinc-200" />
              <div className="h-3 w-2/3 rounded bg-zinc-100" />
            </div>
            <div className="h-5 w-20 rounded-full bg-zinc-100" />
          </div>
        ))}
      </div>
    );
  }

  return children;
}
