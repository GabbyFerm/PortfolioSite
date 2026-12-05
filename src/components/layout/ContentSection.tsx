import { useId, type ReactNode } from 'react';

interface ContentSectionProps {
  title: string;
  children: ReactNode;
  // true = adds a dividing line and extra space above (used for image sections)
  divided?: boolean;
}

// A titled section on a project page.
// useId() gives each heading a unique id automatically, so aria-labelledby
// always points at the right heading — no need to pass indexes around.
export default function ContentSection({ title, children, divided = false }: ContentSectionProps) {
  const headingId = useId();

  return (
    <section className={divided ? 'project-phase' : 'project-section'} aria-labelledby={headingId}>
      <h2 id={headingId} className="project-section-title">
        {title}
      </h2>
      {children}
    </section>
  );
}
