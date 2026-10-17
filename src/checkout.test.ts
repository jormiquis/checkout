import { describe, it, expect } from 'vitest';
import { Checkout } from './checkout';

const price = (products: string): number => {
  const pricingRules = { A: 50, B: 30, C: 20, D: 15 };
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

  it('should apply a multi-buy offer of 3 A type items', () => {
    expect(price("AAA")).toBe(130);
  });

  it('should apply a multi-buy offer of 4 A type items', () => {
    expect(price("AAAA")).toBe(180);
  });

});
