export type Order = { price: number; cost: number; ship: number; delivered: number; ads: number };

/** Averages per order placed: product cost is only lost on delivered orders, shipping is paid on all of them. */
export function profitPerOrder({ price, cost, ship, delivered, ads }: Order) {
  const rate = delivered / 100;
  const collected = price * rate;
  const product = cost * rate;
  const maxAds = collected - product - ship;
  return { collected, product, maxAds, profit: maxAds - ads };
}
