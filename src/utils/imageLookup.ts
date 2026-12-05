import type { GalleryImage } from '../types';

// The shape Vite gives us from import.meta.glob(..., { eager: true }):
// { '../assets/images/projects/dojo/01.jpg': { default: '/assets/01-abc123.jpg' }, ... }
export type ImageModules = Record<string, { default: string }>;

// If the same image exists in several formats, the first match in this list wins.
// SVG comes first because vector art is sharp at any size, then modern
// compressed formats, and old PNG/JPG last.
const EXTENSION_PRIORITY = ['svg', 'webp', 'avif', 'jpg', 'jpeg', 'png'];

// "lina-gabby/01-hero.png" → "lina-gabby/01-hero"
const removeExtension = (path: string): string => path.replace(/\.[^/.]+$/, '');

// "lina-gabby/01-hero.png" → "png"
const getExtension = (path: string): string => path.split('.').pop()?.toLowerCase() ?? '';

const extensionRank = (path: string): number => {
  const rank = EXTENSION_PRIORITY.indexOf(getExtension(path));
  return rank === -1 ? EXTENSION_PRIORITY.length : rank;
};

// Builds image helpers for one assets folder.
//
// Why a factory? Vite needs import.meta.glob() to be called with a plain
// string in each data file (it's replaced at build time), so the glob itself
// can't live here. Each data file runs its own glob and passes the result in —
// the lookup logic is written once and shared.
export function createImageLookup(modules: ImageModules, basePath: string) {
  // Map of "path without extension" → { url, path } for the best format found
  const imagesByName = new Map<string, { url: string; path: string }>();

  for (const [fullPath, module] of Object.entries(modules)) {
    const relativePath = fullPath.slice(basePath.length);
    const name = removeExtension(relativePath);
    const existing = imagesByName.get(name);

    // Keep this file only if it's the first one, or a preferred format
    if (!existing || extensionRank(relativePath) < extensionRank(existing.path)) {
      imagesByName.set(name, { url: module.default, path: relativePath });
    }
  }

  // Get one image by its path. The extension is optional and ignored,
  // so img('dojo/01-dojo') and img('dojo/01-dojo.jpg') both work.
  const img = (path: string): string => {
    const url = imagesByName.get(removeExtension(path))?.url;
    if (!url && import.meta.env.DEV) {
      console.warn(`[images] Not found: ${basePath}${path}`);
    }
    return url ?? '';
  };

  // Get all images directly inside a folder (not subfolders), sorted by name.
  // Numbered prefixes like 01-, 02- control the order.
  const fromFolder = (folderPath: string): string[] => {
    const prefix = `${folderPath}/`;
    return [...imagesByName.keys()]
      .filter((name) => name.startsWith(prefix) && !name.slice(prefix.length).includes('/'))
      .sort((a, b) => a.localeCompare(b))
      .map((name) => imagesByName.get(name)!.url);
  };

  // First image in a folder — handy for card thumbnails.
  const firstFrom = (folderPath: string): string => fromFolder(folderPath)[0] ?? '';

  return { img, fromFolder, firstFrom };
}

// Turns a list of image urls into gallery images with numbered alt text.
// Used for folders of screenshots where writing alt text per image
// would be a lot of work for little value.
export const toGallery = (urls: string[], label: string): GalleryImage[] =>
  urls.map((src, i) => ({ src, alt: `${label} — image ${i + 1} of ${urls.length}` }));
