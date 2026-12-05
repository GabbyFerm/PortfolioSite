import { useParams } from 'react-router-dom';
import ProjectPageLayout, { ProjectNotFound } from '../layout/ProjectPageLayout';
import ContentSection from '../layout/ContentSection';
import ImageGallery from '../ui/ImageGallery';
import { graphicProjects } from '../../data/graphicDesignData';

// Page for one graphic design / branding case study.
// Layout: hero image → intro → facts → sections → footnote.
export default function GraphicDesignPage() {
  const { id } = useParams<{ id: string }>();
  const project = graphicProjects.find((p) => p.id === id);

  if (!project) return <ProjectNotFound />;

  return (
    <ProjectPageLayout title={project.title} year={project.year}>
      {project.heroImage && (
        <div className="graphic-hero">
          <ImageGallery images={[project.heroImage]} label={project.title} layout="wide" />
        </div>
      )}

      <ContentSection title="About the Project">
        {project.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ContentSection>

      {/* Facts as a description list — the right HTML for label/value pairs */}
      {project.facts && project.facts.length > 0 && (
        <dl className="project-facts">
          {project.facts.map((fact) => (
            <div key={fact.label} className="project-fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.sections.map((section) => (
        <ContentSection key={section.title} title={section.title} divided>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="project-phase-description">
              {paragraph}
            </p>
          ))}
          {section.images && (
            <ImageGallery images={section.images} label={section.title} layout={section.layout} />
          )}
        </ContentSection>
      ))}

      {project.footnote && <p className="project-footnote">{project.footnote}</p>}
    </ProjectPageLayout>
  );
}
