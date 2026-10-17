# Checkout Kata

A supermarket checkout that calculates the total price of a shopping basket, including multi-buy offers. Built with TDD in TypeScript and Vitest.

Based on [Kata09: Back to the Checkout](http://codekata.com/kata/kata09-back-to-the-checkout/) by Dave Thomas.

## Problem statement

Items are identified by a single letter. Prices are in cents.

| Item | Unit price | Special offer |
| ---- | ---------- | ------------- |
| A    | 50         | 3 for 130     |
| B    | 30         | 2 for 45      |
| C    | 20         | –             |
| D    | 15         | –             |

### Rules

- Items are scanned one at a time.
- Items can be scanned in any order: `CDAB` costs the same as `ABCD`.
- An offer applies as many times as possible, and any remaining items are charged at the unit price. For example, four A cost one offer (130) plus one A (50) = 180.

### Interface

```typescript
const checkout = new Checkout(pricingRules);
checkout.scan('A');
checkout.scan('B');
checkout.total(); // 80
```

Pricing rules are passed in when the checkout is created, because prices and offers change more often than the checkout logic.

## Covered cases

Every example below has a test in `src/checkout.test.ts`.

| Items scanned | Total | What it covers                       |
| ------------- | ----- | ------------------------------------ |
| (none)        | 0     | Empty basket                         |
| A             | 50    | Single item at unit price            |
| AB            | 80    | Different items                      |
| CDAB          | 115   | Scanning order doesn't matter        |
| AA            | 100   | Repeated items below the offer       |
| AAA           | 130   | Exact offer                          |
| AAAA          | 180   | Offer plus remaining units           |
| BB            | 45    | Offer on a second product            |
| DABABA        | 190   | Several offers in a mixed basket     |

## Design

- `Checkout` counts the quantity of each scanned item and asks the pricing rules for the total.
- `Offer` is a value object that knows how to price a quantity given the unit price.
- Pricing rules are a plain record of unit price plus optional offer.

The reasoning behind each decision, in the order it came up while doing TDD, is in [DECISIONS.md](DECISIONS.md). The commit history follows the red-green-refactor cycles step by step.

### Out of scope

- Other offer types (buy one get one free, percentage discounts)
- Unknown items
- More than one offer for the same item

## Running the tests

```bash
npm install
npx vitest
```