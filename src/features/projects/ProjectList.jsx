import { ProjectCard } from './ProjectCard.jsx';
import { ProjectTable } from './ProjectTable.jsx';

/** Table on tablet/desktop, stacked cards on phones. The hidden variant is display:none, so it is also hidden from screen readers. */
export function ProjectList({ projects, onEdit, onDelete }) {
  return (
    <>
      <div className="hidden md:block">
        <ProjectTable projects={projects} onEdit={onEdit} onDelete={onDelete} />
      </div>
      <ul className="space-y-3 md:hidden">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </ul>
    </>
  );
}
