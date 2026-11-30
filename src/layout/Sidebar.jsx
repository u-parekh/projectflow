import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { CircleCheck, CircleDot, FolderKanban, LayoutGrid, Settings, X } from 'lucide-react';
import { Logo } from '../components/Logo.jsx';
import { IconButton } from '../components/Button.jsx';
import { ConnectionIndicator } from '../components/ConnectionIndicator.jsx';
import { selectProjectsLoadStatus, selectStatusCounts } from '../features/projects/projectSelectors.js';

const PROJECT_LINKS = [
  { to: '/projects', label: 'All Projects', icon: FolderKanban, countKey: 'all' },
  { to: '/projects/in-progress', label: 'In Progress', icon: CircleDot, countKey: 'in_progress' },
  { to: '/projects/completed', label: 'Completed', icon: CircleCheck, countKey: 'completed' },
];

export function Sidebar({ onNavigate, onClose }) {
  const counts = useSelector(selectStatusCounts);
  const loaded = useSelector(selectProjectsLoadStatus) === 'succeeded';

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <Logo />
        {onClose && <IconButton icon={X} label="Close navigation" onClick={onClose} />}
      </div>

      <nav aria-label="Main" className="flex-1 space-y-6 overflow-y-auto px-3 py-2">
        <SidebarLink to="/" icon={LayoutGrid} label="Overview" onClick={onNavigate} />
        <div>
          <p className="px-2 pb-1.5 text-xs font-medium text-zinc-400">Projects</p>
          <div className="space-y-0.5">
            {PROJECT_LINKS.map((link) => (
              <SidebarLink
                key={link.to}
                {...link}
                count={loaded ? counts[link.countKey] : undefined}
                onClick={onNavigate}
              />
            ))}
          </div>
        </div>
      </nav>

      <div className="space-y-1 border-t border-zinc-200 px-3 py-3">
        <SidebarLink to="/settings" icon={Settings} label="Settings" onClick={onNavigate} />
        <div className="px-2 py-1.5">
          <ConnectionIndicator />
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ to, icon: Icon, label, count, onClick }) {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
      className={({ isActive }) =>
        `focus-ring group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${
          isActive ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={`size-4 ${isActive ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-500'}`}
            aria-hidden="true"
          />
          <span className="flex-1">{label}</span>
          {count !== undefined && <span className="text-xs text-zinc-400 tabular-nums">{count}</span>}
        </>
      )}
    </NavLink>
  );
}
