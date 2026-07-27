import reviewsData from '../../content/reviews.json';

export interface Review {
  id: string;
  initials: string;
  stars: number;
  source: 'Google' | 'Tripadvisor' | 'Hotpepper';
}

// Reviews are edited via the /admin panel and stored in content/reviews.json.
// name + body live in /messages under `reviews.items.<id>`.
export const reviews = reviewsData as unknown as Review[];
