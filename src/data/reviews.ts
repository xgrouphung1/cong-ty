export interface Review {
  id: string;
  initials: string;
  stars: number;
  source: 'Google' | 'Tripadvisor' | 'Hotpepper';
}

// name + body live in /messages under `reviews.items.<id>`
export const reviews: Review[] = [
  { id: 'r1', initials: 'MK', stars: 5, source: 'Google' },
  { id: 'r2', initials: 'TL', stars: 5, source: 'Tripadvisor' },
  { id: 'r3', initials: 'YS', stars: 4, source: 'Hotpepper' },
  { id: 'r4', initials: 'AN', stars: 5, source: 'Google' },
  { id: 'r5', initials: 'RH', stars: 5, source: 'Tripadvisor' },
];
