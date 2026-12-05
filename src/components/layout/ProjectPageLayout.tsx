import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import Section from './Section';
import Squiggle from '../ui/Squiggle';

interface ProjectPageLayoutProps {
  title: string;
  year?: string;
  children: ReactNode;
}

// The frame every project page shares: breadcrumb, back button,
// title with squiggle and an optional year. The page only supplies its content.
export default function ProjectPageLayout({ title, year, children }: ProjectPageLayoutProps) {
  const navigate = useNavigate();

  return (
    <Section bgColor={1}>
      <article className="project-page">
        {/* Breadcrumb — tells screen readers and users where they are */}
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            {/* aria-current="page" marks the current page in the breadcrumb */}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>

        {/* Back — returns to the portfolio section on the home page */}
        <button
          className="project-back-btn"
          onClick={() => navigate('/', { state: { scrollTo: 'portfolio' } })}
          aria-label="Back to portfolio"
        >
          <HiArrowLeft size={20} aria-hidden="true" />
          Back
        </button>

        <header className="project-page-header">
          <div className="section-header">
            <h1>{title}</h1>
            <Squiggle />
          </div>
          {year && <p className="project-year">{year}</p>}
        </header>

        {children}
      </article>
    </Section>
  );
}

// Shown when the id in the URL doesn't match any project.
export function ProjectNotFound() {
  const navigate = useNavigate();

  return (
    <Section bgColor={1}>
      <div className="project-not-found">
        <h1>Project not found</h1>
        <p>The project you're looking for doesn't exist or has been moved.</p>
        <button className="button" onClick={() => navigate('/')}>
          Back to portfolio
        </button>
      </div>
    </Section>
  );
}
