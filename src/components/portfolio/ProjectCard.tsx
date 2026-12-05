import PortfolioCard from './PortfolioCard';
import { getProjectLinks } from '../../utils/projectLinks';
import type { UnifiedProject } from '../../types';

interface ProjectCardProps {
  project: UnifiedProject;
}

// Connects a web/app project to the shared PortfolioCard.
// Its only job is translating project data into card props.
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <PortfolioCard
      title={project.title}
      description={project.shortDescription}
      image={project.cardImage}
      imageAlt={project.imageAlt}
      to={`/projects/${project.id}`}
      links={getProjectLinks(project, 'short')}
    />
  );
}
