import galleryData from '../../content/gallery.json';

export interface GalleryImage {
  id: string;
  src: string;
  tall?: boolean; // spans two rows in the masonry grid
}

// Gallery is edited via the /admin panel and stored in content/gallery.json.
// alt text lives in /messages under `gallery.items.<id>`.
export const galleryImages = galleryData as unknown as GalleryImage[];
