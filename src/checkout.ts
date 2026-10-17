import { Offer } from './Offer';

type PricingRule = { unitPrice: number; offer?: Offer };
export type PricingRules = Record<string, PricingRule>;

export class Checkout {
  private items = new Map<string, number>();

  constructor(private readonly pricingRules: PricingRules) {};

  scan(item: string): void {
    this.items.set(item, (this.items.get(item) ?? 0) + 1);
  }

  total(): number {
    let sum = 0;

    this.items.forEach((quantity, item) => {

      const { unitPrice, offer } = this.pricingRules[item];
      sum += offer
        ? offer.priceFor(quantity, unitPrice)
        : quantity * unitPrice;
    });

    return sum;
  }
}