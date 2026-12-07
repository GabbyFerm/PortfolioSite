import type { GalleryImage, GraphicProject } from '../types';
import { createImageLookup, toGallery } from '../utils/imageLookup';

// ─── Image helpers ─────────────────────────────────────────────────────────────
// Vite needs the glob pattern written out here — it's replaced at build time.
const BASE_PATH = '../assets/images/graphic-design/';
const { img, fromFolder } = createImageLookup(
  import.meta.glob<{ default: string }>(
    '../assets/images/graphic-design/**/*.{jpg,jpeg,png,svg,webp,avif}',
    { eager: true }
  ),
  BASE_PATH
);

// Short way to write one gallery image with its own alt text and caption.
// The file extension can be left out — .webp is picked over .png if both exist.
const image = (path: string, alt: string, caption?: string): GalleryImage => ({
  src: img(path),
  alt,
  caption,
});

// ─── Projects ──────────────────────────────────────────────────────────────────
// Latest work first.
export const graphicProjects: GraphicProject[] = [
  // ── Lina & Gabby re:DESIGN & fluff ─────────────────────────────────────────────
  {
    id: 'lina-gabby-redesign',
    title: 'Lina & Gabby re:DESIGN & fluff',
    cardImage: img('lina-gabby/01-hero-skyltfonster'),
    imageAlt: 'Shop window with the Lina & Gabby logo and refurbished furniture behind the glass',
    shortDescription:
      'Brand identity, print, signage, web and social for a concept furniture-and-craft shop in Gothenburg.',
    year: '2026',
    heroImage: image(
      'lina-gabby/01-hero-skyltfonster',
      'Shop window with the Lina & Gabby logo in white vinyl and a frosted ampersand, refurbished furniture behind the glass.',
      'The shop window with a frosted ampersand.'
    ),
    intro: [
      'Lina & Gabby re:DESIGN & fluff is a small shop with a workshop in the back room. Second-hand solid-wood furniture is sanded, painted and stained by hand, then sold next to yarn, decor and small finds the two owners love.',
      'I built the brand from brief to finished touchpoints to show how one identity carries across every format — from a business card to a shop window.',
    ],
    facts: [
      { label: 'Type', value: 'Self-initiated concept project' },
      { label: 'Role', value: 'Brand strategy, identity, print, web and social design' },
      {
        label: 'Scope',
        value:
          'Brand brief, colour and type system, business cards, flyer, shop window, landing page, Instagram templates',
      },
      { label: 'Tools', value: 'Figma, Figma AI, Affinity' },
      { label: 'Language', value: 'Designs in Swedish (the shop’s market), captions in English' },
    ],
    sections: [
      {
        title: 'The Idea',
        paragraphs: [
          'The shop buys well-made furniture cheaply at flea markets and from private sellers, refurbishes it in the back room, and sells it at a fair mid-range price. The customer is 28–45, lives in or around Gothenburg, and wants a home with character without paying designer prices.',
          'The challenge: a shop full of one-off furniture and colourful yarn is already visually busy. The brand had to feel warm and personal, show the craft behind every piece, and still step back so the products could speak.',
          'The key idea: “re:” reads like a reply in an email thread. Every piece is a reply to its previous life — re: Mormors byrå (re: Grandma’s dresser). That one device runs through product names, social posts and the website.',
          'The name: re:DESIGN & fluff covers both halves of the shop. The uppercase DESIGN stands for the precise craft in the workshop; the lowercase fluff is the softer, personal side out front — yarn, decor and small finds.',
        ],
      },
      {
        title: 'The Logo',
        paragraphs: [
          'The wordmark is a hand-lettered brush script over a large ampersand. It feels like a signature: two real people behind the counter.',
          'The script is beautiful large but hard to read small, so the ampersand became the workhorse of the system. On its own it works as a favicon, Instagram avatar, price tag mark and a stamp for the back of every refurbished piece.',
          'A rule I learned the hard way: inside the full logo the ampersand is a background layer. Darkening it for contrast made the script harder to read, so it stays light sage behind the walnut script — deep sage, walnut or linen are only for the standalone mark.',
        ],
        layout: 'wide',
        images: [
          image(
            'lina-gabby/02-logotyp',
            'Lina & Gabby logo in dark brown brush script over a light green ampersand, with re:DESIGN & fluff below.',
            'The final logo: brush script over a sage ampersand.'
          ),
        ],
      },
      {
        title: 'Two Directions',
        paragraphs: [
          'I explored two colour directions on the same layouts, so the comparison was about colour alone. Sågspån (Sawdust) is oiled wood, linen and sage — calm, natural and Scandinavian. Färgburken (The paint tin) is deep ink, rust and mustard — bold and urban.',
          'Färgburken used three saturated colours in large blocks with no calm ground, and it competed with the products. Sågspån lets linen dominate and keeps the accents muted, so the furniture carries the colour. That fits a shop where every piece is one of a kind.',
        ],
        layout: 'wide',
        images: [
          image(
            'lina-gabby/03-grafisk-profil-sagspan',
            'Brand sheet showing logo, seven-colour palette, typography and three example uses.',
            'The chosen direction, Sågspån: linen, walnut and sage.'
          ),
          image(
            'lina-gabby/04-utforskat-fargburken',
            'Alternative brand sheet in navy, rust and mustard yellow.',
            'The explored direction, Färgburken: ink, rust and mustard.'
          ),
        ],
      },
      {
        title: 'Identity System',
        paragraphs: [
          'The system is built as Figma variables and type styles, so every touchpoint pulls from the same source. Seven colour roles: linen as the dominant background, walnut for text, sage tones for the ampersand and calm panels, oak for small accents and clay for buttons. Every text pairing was checked against WCAG — walnut on linen is 11.7:1 and the clay buttons are 5.3:1.',
          'The script logo is the only decorative type. Fraunces sets headings, Work Sans the body text, and DM Mono the small labels that look like email headers. Italic Fraunces is only used for “re:” titles, upright for product names.',
        ],
      },
      {
        title: 'Print',
        paragraphs: [
          'Business cards (85 × 55 mm): the front carries the full logo on linen. The back uses a large cropped ampersand running into the bleed, with the name introduced by a small “re:” label — as if each card were a reply.',
          'Opening flyer (A5): the front leads with Gamla möbler. Nya kapitel. (Old furniture. New chapters.) and a before-and-after of the same dresser, because the transformation is the strongest argument the shop has. At this size the full logo would fall below its minimum, so the flyer uses the standalone ampersand.',
        ],
        layout: 'wide',
        images: [
          image(
            'lina-gabby/06-visitkort-gabby-fram',
            'Business card front with the logo on a linen background.',
            'Business card, front.'
          ),
          image(
            'lina-gabby/07-visitkort-gabby-bak',
            'Business card back with name, contact details and a large cropped ampersand.',
            'Business card, back: a “re:” label introduces the name.'
          ),
          image(
            'lina-gabby/08-visitkort-lina-fram',
            'Business card front with the logo on a linen background.',
            'Business card, front.'
          ),
          image(
            'lina-gabby/09-visitkort-lina-bak',
            'Business card back with name, contact details and a large cropped ampersand.',
            'Business card, back.'
          ),
          image(
            'lina-gabby/10-invigningsblad-fram',
            'A5 flyer with a large headline, event details in a rust band and a before-and-after photo of a dresser.',
            'Opening flyer, front: “Old furniture. New chapters.”'
          ),
          image(
            'lina-gabby/11-invigningsblad-bak',
            'A5 flyer back with text about the owners and a photo of hands sanding a drawer.',
            'Opening flyer, back: the story of the shop and workshop.'
          ),
        ],
      },
      {
        title: 'Signage: The Shop Window',
        paragraphs: [
          'The window is where the logo is biggest, and vinyl on glass brings real constraints: limited colours, reflections, and a view from both sides. I tested three builds — two-colour vinyl, one-colour white, and a frosted ampersand with a solid script.',
          'The frosted version won. It feels the most crafted, lets daylight into the shop, and keeps the script readable from the street. It sits at roughly eye height so it doesn’t cover the furniture display behind it, with the categories Möbler · Garn · Inredning (Furniture · Yarn · Decor) and opening hours below.',
        ],
        layout: 'wide',
        images: [
          // The two discarded builds sit side by side, the winner spans the full width below
          image(
            'lina-gabby/05a-utforskat-skyltfonster-tvafargad',
            'Shop window with the logo in linen vinyl and a light sage ampersand.',
            'Explored: two-colour vinyl, linen script with a light sage ampersand.'
          ),
          image(
            'lina-gabby/05b-utforskat-skyltfonster-vit',
            'Shop window with the logo in solid white vinyl.',
            'Explored: one-colour white vinyl, knocked out where the script meets the ampersand.'
          ),
          // Same image as the hero — repeated here so the comparison is complete
          image(
            'lina-gabby/01-hero-skyltfonster',
            'Shop window with the Lina & Gabby logo in white vinyl and a frosted ampersand, refurbished furniture behind the glass.',
            'The winner: a frosted ampersand behind a solid white script.'
          ),
        ],
      },
      {
        title: 'Web: Landing Page',
        paragraphs: [
          'If the shop sits outside the city centre, it becomes somewhere people travel to rather than walk past — so the website has to do more of the work. The page follows the visit: who we are, how the workshop works, what’s in the shop right now, the “fluff”, and how to find us.',
          'Product cards carry a “re:” title and a before/after toggle, so every piece shows its transformation. On mobile they sit in a horizontal scroll row with the next card peeking in.',
          'At the top of the page the header shows the full logo with its tagline; on scroll it shrinks to a compact sticky header with the logo alone. The design is made to be built with Next.js and custom CSS, without a UI library.',
        ],
        layout: 'wide',
        images: [
          image(
            'lina-gabby/12-landningssida-dator',
            'Full desktop landing page with hero, workshop steps, product cards, yarn section, map and newsletter.',
            'Landing page, desktop.'
          ),
          image(
            'lina-gabby/13-landningssida-mobil',
            'Mobile version of the landing page.',
            'Landing page, mobile, with product cards in a scroll row.'
          ),
          // Slim and wide — as the odd one out it gets the full width below the two pages
          image(
            'lina-gabby/12b-landningssida-dator-sticky',
            'Slim website header with the logo and navigation links.',
            'Sticky header on scroll: compact, logo without tagline.'
          ),
        ],
      },
      {
        title: 'Social: Instagram Templates',
        paragraphs: [
          'Four post templates and one story, designed so the owners can fill them with their own photos without breaking the brand. Before/After is the signature format. At Instagram sizes the full logo would fall below its minimum, so every template uses the standalone ampersand.',
        ],
        layout: 'grid',
        images: [
          image(
            'lina-gabby/14-instagram-fore-efter',
            'Instagram post template with a “re:” title bar and two photo areas labelled before and after.',
            'Before and after.'
          ),
          image(
            'lina-gabby/15-instagram-nyinkommet',
            'Instagram post template with a product photo area, product name and a price tag.',
            'New arrival.'
          ),
          image(
            'lina-gabby/16-instagram-citat',
            'Instagram post with a large linen ampersand on green and a quote in Swedish.',
            'Quote.'
          ),
          image(
            'lina-gabby/17-instagram-invigning',
            'Instagram post inviting to the shop opening, with event details in a rust band.',
            'Opening announcement.'
          ),
          image(
            'lina-gabby/18-instagram-story',
            'Vertical Instagram story template with a headline, photo area and button.',
            'Story, kept inside the safe zones.'
          ),
        ],
      },
      {
        title: 'Reflection',
        paragraphs: [
          'The most useful part of this project was writing rules, not just making layouts. Minimum logo sizes, the ampersand colour rule and the italic/upright split all came from spotting problems in my own mockups and fixing them at system level instead of one frame at a time.',
          'I used Figma AI to explore directions and generate mood imagery quickly, then spent most of my time on judgement: which direction fits the business, where contrast matters, and what the brand should leave out.',
          'If the shop becomes real, the next steps are real photography of real pieces, print proofs to match the colours on paper, and the remaining touchpoints: price tags, a furniture stamp, the fascia sign and the website build.',
        ],
      },
    ],
    footnote:
      'Self-initiated concept project. Product and interior imagery is AI-generated concept imagery.',
  },

  // ── Engel — Threnody ───────────────────────────────────────────────────────
  {
    id: 'engel-threnody',
    title: 'Engel — Threnody',
    cardImage: img('engel/eu-edition/01-threnody'),
    imageAlt: 'Engel Threnody album artwork',
    shortDescription:
      "Full CD artwork, booklet design, and merchandise for Swedish metal band Engel's second album, released internationally through Season of Mist.",
    year: '2010–2011',
    intro: [
      "Threnody is the second studio album by Swedish metal band Engel, released in Japan in April 2010 and in Europe and North America later that year through Season of Mist. I was responsible for the complete layout and print design — the CD booklet, inlay, back cover, and digipack artwork for both the European and Japanese editions, as well as the band's merchandise including t-shirt and poster designs.",
      'The front cover concept was initiated by Niklas Sundin, known for his work with Dark Tranquillity, and I developed it further into a complete visual package — building out the full booklet, typography system, and print-ready files for both releases. Both Niklas and I are credited on the layout and cover in the album’s liner notes.',
      'Beyond the album artwork I also designed the band’s website and worked closely with the members during this period — a genuinely creative collaboration with people I knew personally.',
    ],
    sections: [
      {
        title: 'European Edition',
        paragraphs: [
          "The European edition released through Season of Mist on 8 November 2010. Includes the front cover, full booklet inlay, and back cover. The design carries a dark, textural aesthetic built around the album's themes.",
        ],
        images: toGallery(fromFolder('engel/eu-edition'), 'Threnody European edition'),
      },
      {
        title: 'Japanese Edition',
        paragraphs: [
          'The Japanese edition released through Trooper Entertainment on 7 April 2010 — the first international release of the album. Japanese editions typically include bonus tracks and adapted packaging to meet regional market standards.',
        ],
        images: toGallery(fromFolder('engel/japan-edition'), 'Threnody Japanese edition'),
      },
      {
        title: 'Merchandise',
        paragraphs: [
          'T-shirt and poster designs created alongside the album release, as well as physical product shots of the finished CD.',
        ],
        images: toGallery(fromFolder('engel/merch'), 'Engel merchandise'),
      },
    ],
  },
];
