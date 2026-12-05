import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import type { GalleryImage, GalleryLayout } from '../../types';

interface ImageGalleryProps {
  images: GalleryImage[];
  label: string; // describes the gallery for screen readers, e.g. "Final UI"
  layout?: GalleryLayout;
}

// A list of clickable images that open in a full-screen lightbox.
// Every gallery on the site uses this one component, so the behaviour
// and accessibility only have to be right in one place.
export default function ImageGallery({ images, label, layout = 'grid' }: ImageGalleryProps) {
  // null = lightbox closed, a number = index of the open image
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <ul className={`image-gallery image-gallery--${layout}`} aria-label={`${label} images`}>
        {images.map((image, i) => (
          <li key={image.src} className="image-gallery-item">
            <button
              className="image-gallery-btn"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open ${label} image ${i + 1} of ${images.length} in full view`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
            {image.caption && <p className="image-gallery-caption">{image.caption}</p>}
          </li>
        ))}
      </ul>

      <Lightbox
        open={openIndex !== null}
        close={() => setOpenIndex(null)}
        index={openIndex ?? 0}
        slides={images.map(({ src, alt }) => ({ src, alt }))}
        styles={{ container: { backgroundColor: 'var(--color-bg-1)' } }}
      />
    </>
  );
}
