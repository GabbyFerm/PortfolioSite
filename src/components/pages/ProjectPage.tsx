import { useParams } from 'react-router-dom';
import ProjectPageLayout, { ProjectNotFound } from '../layout/ProjectPageLayout';
import ContentSection from '../layout/ContentSection';
import ImageGallery from '../ui/ImageGallery';
import { projects } from '../../data/projectsData';
import { getProjectLinks } from '../../utils/projectLinks';

// Page for one web/app project — coding, design, or both.
// Sections only render when the project has data for them.
export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) return <ProjectNotFound />;

  const links = getProjectLinks(project, 'long');

  return (
    <ProjectPageLayout title={project.title}>
      <ContentSection title="About the Project">
        <p>{project.about}</p>
      </ContentSection>

      {project.features && project.features.length > 0 && (
        <ContentSection title="Key Features & Contributions">
          <ul className="modal-feature-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </ContentSection>
      )}

      <ContentSection title="Technologies Used">
        <div className="modal-tech-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </ContentSection>

      {links.length > 0 && (
        <div className="project-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {project.designGoals && project.designGoals.length > 0 && (
        <ContentSection title="Design Goals">
          <ul className="modal-feature-list">
            {project.designGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </ContentSection>
      )}

      {/* Design phases — wireframes, design system, final UI etc. */}
      {project.designPhases
        ?.filter((phase) => phase.images.length > 0)
        .map((phase) => (
          <ContentSection key={phase.title} title={phase.title} divided>
            <p className="project-phase-description">{phase.description}</p>
            <ImageGallery images={phase.images} label={phase.title} />
          </ContentSection>
        ))}

      {/* Screenshots from the deployed product */}
      {project.screenshots && project.screenshots.length > 0 && (
        <ContentSection title="Live Product" divided>
          <p className="project-phase-description">Screenshots from the deployed product.</p>
          <ImageGallery images={project.screenshots} label={`${project.title} live product`} />
        </ContentSection>
      )}

      {project.designReflection && (
        <ContentSection title="Reflection">
          <p>{project.designReflection}</p>
        </ContentSection>
      )}
    </ProjectPageLayout>
  );
}
