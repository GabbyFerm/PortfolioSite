import PortfolioCard from './PortfolioCard';
import type { GraphicProject } from '../../types';

interface GraphicDesignCardProps {
  project: GraphicProject;
}

// Connects a graphic design project to the shared PortfolioCard.
// Graphic projects have no external links — just their own page.
export default function GraphicDesignCard({ project }: GraphicDesignCardProps) {
  return (
    <PortfolioCard
      title={project.title}
      description={project.shortDescription}
      image={project.cardImage}
      imageAlt={project.imageAlt}
      to={`/graphic-design/${project.id}`}
      year={project.year}
    />
  );
}
