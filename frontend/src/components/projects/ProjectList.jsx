import ProjectCard from './ProjectCard';
import EmptyState from '../common/EmptyState';
import { Link } from 'react-router-dom';

const ProjectList = ({ projects, onEdit, onDelete }) => {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No projects found"
        description="Get started by creating your first project"
        action={
          <Link to="/projects/new" className="btn-primary">
            + Create Project
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProjectList;
