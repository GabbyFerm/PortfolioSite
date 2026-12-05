import type { ReactNode } from 'react';
import Section from '../layout/Section';
import Squiggle from '../ui/Squiggle';
import ProjectCard from '../portfolio/ProjectCard';
import GraphicDesignCard from '../portfolio/GraphicDesignCard';
import LogoGrid from '../portfolio/LogoGrid';
import { projects } from '../../data/projectsData';
import { graphicProjects } from '../../data/graphicDesignData';

// ─── Portfolio Group ───────────────────────────────────────────────────────────
// One titled group inside the portfolio — heading, short intro, then content.
// Written once and used for every group, so they always look the same.
interface PortfolioGroupProps {
  title: string;
  intro: string;
  children: ReactNode;
}

function PortfolioGroup({ title, intro, children }: PortfolioGroupProps) {
  return (
    <div className="portfolio-group">
      <div className="portfolio-intro">
        <h3>{title}</h3>
        <p>{intro}</p>
      </div>
      {children}
    </div>
  );
}

// ─── Portfolio Section ─────────────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <Section id="portfolio" bgColor={1}>
      <div className="section-header">
        <h2>Portfolio</h2>
        <Squiggle />
      </div>

      <div className="portfolio-intro">
        <p>
          A mix of code, design, and everything in between. Some projects are built from scratch,
          some are design case studies, and some are both.
        </p>
      </div>

      <PortfolioGroup
        title="Web Design & Development"
        intro="Web and app projects — from Figma design systems to full-stack builds, and often both."
      >
        <div className="portfolio-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </PortfolioGroup>

      <PortfolioGroup
        title="Graphic Design & Branding"
        intro="Brand identities, print and packaging — from complete brand systems to CD artwork and merchandise."
      >
        <div className="portfolio-grid">
          {graphicProjects.map((project) => (
            <GraphicDesignCard key={project.id} project={project} />
          ))}
        </div>
      </PortfolioGroup>

      <PortfolioGroup
        title="Logos"
        intro="A selection of logos created for various companies and clients — part of my broader background in graphic design and visual branding."
      >
        <LogoGrid />
      </PortfolioGroup>
    </Section>
  );
}
