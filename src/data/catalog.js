const base = import.meta.env.BASE_URL;

export const products = [
  { id: 1, name: 'Celestial Denim Shorts', category: 'Denim', price: 380, creator: 'Tumi Vance', image: `${base}assets/images/product-denim-shorts.png`, tag: 'Artist edition', impact: 'Made to last' },
  { id: 2, name: 'The Green Rework Jacket', category: 'Outerwear', price: 750, creator: 'Hive Studio', image: `${base}assets/images/donate-green-jacket.png`, tag: 'One of one', impact: 'Reworked' },
  { id: 3, name: 'Second Life — Studio Look', category: 'Artist editions', price: 680, creator: 'Hive Collective', image: `${base}assets/images/hero-model-01.png`, tag: 'Limited release', impact: 'Low-impact dye' },
  { id: 4, name: 'Everyday Circular', category: 'Everyday', price: 420, creator: 'Hive Studio', image: `${base}assets/images/hero-model-02.png`, tag: 'New arrival', impact: 'Made for another life' }
];

export const auctions = [
  { id: 1, name: 'The Melville Archives — Denim Shorts', bid: 390, bids: 12, ends: 'Demo countdown', image: `${base}assets/images/product-denim-shorts.png` },
  { id: 2, name: 'Reworked Green Jacket', bid: 850, bids: 8, ends: 'Demo countdown', image: `${base}assets/images/donate-green-jacket.png` }
];
