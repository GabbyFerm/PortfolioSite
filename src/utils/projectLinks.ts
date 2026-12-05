import type { UnifiedProject } from '../types';
import type { CardLink } from '../components/portfolio/PortfolioCard';

// Builds the list of external links for a project in one place,
// so the card and the project page can never disagree about which links exist.
// 'short' labels fit the small card badges, 'long' labels fit the page buttons.
export function getProjectLinks(project: UnifiedProject, style: 'short' | 'long'): CardLink[] {
  const isLong = style === 'long';
  const links: CardLink[] = [];

  if (project.github) {
    links.push({ label: isLong ? 'View on GitHub' : 'GitHub', href: project.github });
  }
  if (project.demo) {
    const defaultLabel = isLong ? 'View Live Demo' : 'Live Demo';
    links.push({ label: project.demoLabel ?? defaultLabel, href: project.demo });
  }
  if (project.report) {
    links.push({ label: 'Read Report', href: project.report });
  }

  return links;
}
