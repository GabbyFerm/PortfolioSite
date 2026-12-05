import { useNavigate } from 'react-router-dom';
import { HiChevronRight } from 'react-icons/hi2';

// An external link shown as a small badge on the card, e.g. "GitHub"
export interface CardLink {
  label: string;
  href: string;
}

interface PortfolioCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  to: string; // route to the project's own page
  year?: string;
  links?: CardLink[];
}

// The one card used for every project in the portfolio grid.
// It doesn't know about project types — the caller decides what to show.
export default function PortfolioCard({
  title,
  description,
  image,
  imageAlt,
  to,
  year,
  links = [],
}: PortfolioCardProps) {
  const navigate = useNavigate();
  const goToProject = () => navigate(to);

  return (
    // article — each card is a self-contained piece of content
    <article className="portfolio-card">
      {/* Image as a button — clicking navigates to the project page */}
      <button
        className="portfolio-card-image"
        onClick={goToProject}
        aria-label={`View ${title} project details`}
      >
        <img src={image} alt={imageAlt} />
      </button>

      <div className="portfolio-card-content">
        <h3 className="portfolio-card-title">{title}</h3>
        {year && <p className="portfolio-card-year">{year}</p>}
        <p className="portfolio-card-description">{description}</p>

        <div className="portfolio-card-links">
          {/* Row 1 — external links as badges, only rendered if there are any */}
          {links.length > 0 && (
            <div className="portfolio-card-badges">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-badge"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {/* Row 2 — primary action */}
          <div className="portfolio-card-action">
            <button
              className="portfolio-link portfolio-link-more"
              onClick={goToProject}
              aria-label={`View ${title} project details`}
            >
              View Project <HiChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
