// Real customer reviews only. Add one entry per review the customer agreed to share.
// The reviews row on the home page stays hidden while this list is empty.
export type Review = { name: string; business: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const REVIEWS: Review[] = [];
