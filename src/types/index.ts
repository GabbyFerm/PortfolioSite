import type { IconType } from 'react-icons';

// ─── Theme ────────────────────────────────────────────────────────────────────
export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
// One image in any gallery on the site. Shared by coding, design and
// graphic design projects so every gallery works the same way.
export interface GalleryImage {
  src: string;
  alt: string; // read by screen readers — describe what the image shows
  caption?: string; // optional visible text under the image
}

// How a gallery is laid out:
// 'grid' — many small thumbnails (app screens, social posts)
// 'wide' — fewer, larger images with captions (brand sheets, print, signage)
export type GalleryLayout = 'grid' | 'wide';

// ─── Design Phase ─────────────────────────────────────────────────────────────
// One named section of design work — e.g. "Wireframes" or "Final UI".
export interface DesignPhase {
  title: string;
  description: string;
  images: GalleryImage[];
}

// ─── Unified Project ──────────────────────────────────────────────────────────
// One type covers all web/app projects — coding, design, or both.
// Design-specific fields are optional so pure coding projects work fine.
export interface UnifiedProject {
  id: string;
  title: string;
  cardImage: string; // thumbnail shown on the portfolio card
  imageAlt: string;
  shortDescription: string; // one-liner shown on the card
  about: string; // full description shown on the project page
  tags: string[]; // tech stack and tools
  features?: string[]; // key features or contributions
  github?: string;
  demo?: string;
  demoLabel?: string; // optional label for the demo link (e.g. "Google Play")
  report?: string;
  // Design-specific — only present on projects with design work
  designGoals?: string[];
  designPhases?: DesignPhase[];
  screenshots?: GalleryImage[]; // live product screenshots
  designReflection?: string;
}

// ─── Graphic Design & Branding ────────────────────────────────────────────────
// A short label/value pair for the facts list, e.g. { label: 'Role', value: '...' }
export interface ProjectFact {
  label: string;
  value: string;
}

// One section of a graphic design case study — e.g. "The Logo" or "Print".
// Text and images are both optional, so a section can be text only
// (like "The Idea"), images only, or both.
export interface GraphicSection {
  title: string;
  paragraphs?: string[];
  images?: GalleryImage[];
  layout?: GalleryLayout; // defaults to 'grid'
}

// One graphic design project — appears as a card on the portfolio page
// and has its own dedicated page.
export interface GraphicProject {
  id: string;
  title: string;
  cardImage: string; // thumbnail on the portfolio card
  imageAlt: string;
  shortDescription: string; // one-liner on the card
  year?: string; // e.g. "2010–2011"
  heroImage?: GalleryImage; // large image at the top of the page
  intro: string[]; // one string per paragraph
  facts?: ProjectFact[]; // Type / Role / Scope / Tools etc.
  sections: GraphicSection[];
  footnote?: string; // small print at the end, e.g. about AI imagery
}

// ─── Skills ───────────────────────────────────────────────────────────────────
// One group in the Skills section, e.g. "Development".
// Each string in lines is shown on its own row under the label.
export interface SkillGroup {
  label: string;
  icon: IconType; // a react-icons component, e.g. HiPaintBrush
  lines: string[];
}

// ─── Experience ───────────────────────────────────────────────────────────────
// One job or internship in the "Experience & Work" list.
export interface Experience {
  company: string; // shown as the heading, e.g. "Code4Value, Jonsered"
  role: string;
  period: string; // free text, e.g. "March – June 2026"
  icon: IconType;
  highlights: string[]; // one bullet each
}

// ─── Logo ─────────────────────────────────────────────────────────────────────
export interface Logo {
  id: string;
  name: string;
  image: string;
  alt: string;
}
