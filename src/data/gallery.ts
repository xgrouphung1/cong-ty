export interface GalleryImage {
  id: string;
  src: string;
  tall?: boolean; // spans two rows in the masonry grid
}

// Real photos of the shop — space first (storefront, interior, wall board), then signature dishes.
// alt text lives in /messages under `gallery.items.<id>`
export const galleryImages: GalleryImage[] = [
  { id: 'g1', src: '/img/story.jpg', tall: true }, // storefront
  { id: 'g2', src: '/img/kitchen.jpg' }, // red counter + steamer inside
  { id: 'g3', src: '/img/g1.jpg', tall: true }, // hand-written price board on the wall
  { id: 'g4', src: '/img/trotter.jpg' }, // signature trotters
  { id: 'g5', src: '/img/skewers.jpg' }, // charcoal skewers
  { id: 'g6', src: '/img/broth.jpg', tall: true }, // trotter broth
];
