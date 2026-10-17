import { describe, it, expect } from 'vitest'
import { Checkout } from './checkout'

describe('Checkout', () => {
  it('should return a 0 total when there are no items', () => {
    const checkout = new Checkout({});
    const price = checkout.total();

    expect(price).toBe(0);
  });

  it('should return a 50 total when there is 1 A type item', () => {
    const checkout = new Checkout({ "A": 50 });
    checkout.scan("A");
    const price = checkout.total();

    expect(price).toBe(50);
  });

  it('should return a 80 total when there are 1 A type item and 1 B type item', () => {
    const checkout = new Checkout({ "A": 50, "B": 30 });
    checkout.scan("A");
    checkout.scan("B");
    const price = checkout.total();

    expect(price).toBe(80);
  });

  it('should return a 115 total when there are 1 of every known items type AND they are scanned in no specific order', () => {
    const checkout = new Checkout({ "A": 50, "B": 30, "C": 20, "D": 15 });
    checkout.scan("C");
    checkout.scan("D");
    checkout.scan("B");
    checkout.scan("A");
    const price = checkout.total();

    expect(price).toBe(115);
  });

});
