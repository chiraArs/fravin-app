import type { Review } from './types';

/** Starting reviews, matching the Reviews (07) and Profile (11) designs. */
export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    recipeId: 'dolma',
    userId: 'araz',
    rating: 5,
    text: "This recipe tastes just like my mom's. The seasonings and spices made it delicious. I highly recommend it to anyone who misses home cooking.",
    date: '2026-12-01',
  },
  {
    id: 'r2',
    recipeId: 'dolma',
    userId: 'hanaz',
    rating: 4,
    text: 'Lovely and fresh. I added a little more lemon at the end.',
    date: '2026-11-30',
  },
  {
    id: 'r3',
    recipeId: 'tabsi',
    userId: 'araz',
    rating: 3,
    text: 'Not as seasoned as I wanted it to be, but the vegetables were a great touch. Great for vegans if you leave out the meat.',
    date: '2026-09-11',
  },
];
