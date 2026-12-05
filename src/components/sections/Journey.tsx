import Section from '../layout/Section';
import Squiggle from '../ui/Squiggle';
import { HiSparkles } from 'react-icons/hi2';
import { experiences } from '../../data/experienceData';

export default function Journey() {
  return (
    <Section id="journey" bgColor={2}>
      <div className="journey-grid">
        {/* Block 1: My Journey */}
        <div className="journey-block">
          <div className="section-header">
            <h2>My Journey</h2>
            <Squiggle delay={0.2} />
          </div>
          <p>
            My path hasn't exactly been a straight one — and I think that's one of its strengths.
          </p>
          <p>
            I spent more than ten years working with graphic design, creating everything from visual
            identities and websites to print materials and album artwork. Later, my work took me
            into B2B retail and customer service, where understanding people's needs, communicating
            clearly, and finding practical solutions became part of everyday life.
          </p>
          <p>
            Somewhere along the way, curiosity pulled me toward development. In June 2026, I
            graduated in .NET development from NBI Handelsakademin, adding another set of tools to
            my creative toolbox.
          </p>
          <p>
            Today, I bring those worlds together. I think about visuals and structure, but also
            about the person on the other end. Whether I'm working on a brand, an interface, a
            digital product, or solving a customer's problem, I care about understanding the need
            first and making the end result thoughtful, useful, and well put together.
          </p>
          <p>
            I don't really see design, technology, and people as separate things. That's probably
            why I enjoy working somewhere in the overlap.
          </p>
        </div>

        {/* Block 2: Who I Am */}
        <div className="journey-block">
          <div className="section-header">
            <h2>Who I Am</h2>
            <Squiggle delay={0.4} />
          </div>
          <p>
            I'm curious by nature and happiest when I'm creating, figuring something out, or
            learning something new. That might mean refining a layout, getting lost in a Figma file,
            solving a problem in code, finding exactly the right colour combination — or starting
            yet another craft project at home.
          </p>
          <p>
            I tend to notice both the bigger picture and the tiny details, and I'm usually the
            person asking questions until things make sense. Years of working with customers have
            also taught me that a good solution starts with listening, not assuming.
          </p>
          <p>
            I enjoy collaborative environments where ideas can bounce around, people help each
            other, and there's room to be both thoughtful and curious.
          </p>

          {/* Known For — sits under Who I Am to balance the taller My Journey column */}
          <div className="known-for">
            <h3>
              <HiSparkles className="experience-icon" aria-hidden="true" />
              Known for
            </h3>
            <p>
              Curiosity, creative problem-solving, a slight colour obsession, asking a lot of
              questions, and not giving up until things make sense.
            </p>
          </div>
          <p className="journey-closing">
            Give me something to create, something to figure out, or something new to learn, and I'm
            usually pretty happy.
          </p>
        </div>

        {/* Block 3: Experience — spans full width on desktop */}
        <div className="journey-block journey-block-full">
          <div className="section-header">
            <h2>Experience & Work</h2>
            <Squiggle delay={0.6} />
          </div>

          {/* Two-column grid for experience items on desktop */}
          <div className="experience-items-grid">
            {experiences.map(({ company, role, period, icon: Icon, highlights }) => (
              <div key={company} className="experience-item">
                <h3>
                  <Icon className="experience-icon" aria-hidden="true" />
                  {company}
                </h3>
                <p>
                  <strong>{role}</strong>
                  {period}
                </p>
                <ul className="experience-list">
                  {highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
