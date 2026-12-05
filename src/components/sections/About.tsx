import { useTheme } from '../../hooks/useTheme';

import portraitImg from '../../assets/images/personal/portrait.webp';

// Background images
import bgDark from '../../assets/images/backgrounds/bg-image.jpg';
import bgLight from '../../assets/images/backgrounds/bg-image-light.jpg';

export default function About() {
  const { theme } = useTheme();

  // Choose background image based on theme
  const backgroundImage = theme === 'dark' ? bgDark : bgLight;

  return (
    <section
      className="about-section"
      id="about"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay for better text readability */}
      <div className="about-overlay">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h1>Hi, I'm Gabriella - but most people call me Gabby!</h1>
              <p className="lead">
                I'm a designer, developer, crazy cat person and creation lover.
              </p>
              <p className="lead">
                I enjoy making things — whether that's with pixels, code, yarn, or a paintbrush.
                Design has always been at the heart of what I do, but I'm just as curious about what
                happens behind the screen. I love exploring how visual thinking, technology, and a
                good understanding of people come together to make things that are useful,
                thoughtful, and nice to look at.
              </p>
              <p className="lead">
                Also: I'm a lifelong Star Wars nerd and yes — the hairstyle probably won't be the
                same next time you meet me...
              </p>
              <a
                href="https://www.linkedin.com/in/gabriella-frank-ferm-75aa10291/"
                className="button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Say hi on LinkedIn
              </a>
            </div>

            {/* Illustration — one picture that tells the same story as the text */}
            <img
              className="about-illustration"
              src={portraitImg}
              alt="Illustration of Gabby with curly hair and pink glasses, daydreaming at her desk. A cat sleeps next to her laptop, surrounded by knitting, a basket of yarn, paintbrushes, a sketchbook with a rocket doodle, and a small poster of a ringed planet."
              width={1000}
              height={987}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
