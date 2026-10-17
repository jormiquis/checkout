import { describe, it, expect } from 'vitest';
import { Offer } from './Offer';
import { Checkout, PricingRules } from './checkout';

const price = (products: string): number => {
  const pricingRules: PricingRules = {
    A: { unitPrice: 50, offer: new Offer(3, 130) },
    B: { unitPrice: 30, offer: new Offer(2, 45) },
    C: { unitPrice: 20 },
    D: { unitPrice: 15 },
  };

  const checkout: Checkout = new Checkout(pricingRules);

  Array.from(products).forEach((product: string) => {
    checkout.scan(product);
  });

  return checkout.total();
}

describe('Checkout', () => {
  it('should return a 0 total when there are no items', () => {
    expect(price("")).toBe(0);
  });

  it('should return a 50 total when there is 1 A type item', () => {
    expect(price("A")).toBe(50);
  });

  it('should return a 80 total when there are 1 A type item and 1 B type item', () => {
     expect(price("AB")).toBe(80);
  });

  it('should not depend on scanning order', () => {
    expect(price("CDAB")).toBe(115);
  });

  it('should total repeated items', () => {
    expect(price("AA")).toBe(100);
  });

  it('should apply an offer', () => {
    expect(price("AAA")).toBe(130);
  });

  it('should apply an offer and some other single items', () => {
    expect(price("AAAA")).toBe(180);
  });

  it('should apply offers to different products', () => {
    expect(price("BB")).toBe(45);
  });

  it('should apply several offers to a mixed basket', () => {
    expect(price('DABABA')).toBe(190);
  });

});
