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
- Items can be scanned in any order: `BAB` costs the same as `ABB`.
- An offer applies as many times as possible, and any remaining items are charged at the unit price. For example, four A cost one offer (130) plus one A (50) = 180.
- The total can be requested at any time, including halfway through a basket, and must be correct for the items scanned so far.

### Interface

```typescript
const checkout = new Checkout(pricingRules)
checkout.scan('A')
checkout.scan('B')
checkout.total() // 80
```

Pricing rules are passed in when the checkout is created, because prices and offers change often and should not require code changes.

### Examples

| Items scanned | Total |
| ------------- | ----- |
| (none)        | 0     |
| A             | 50    |
| AB            | 80    |
| CDBA          | 115   |
| AAA           | 130   |
| AAAA          | 180   |
| AAAAAA        | 260   |
| BB            | 45    |
| BAB           | 95    |
| AAABB         | 175   |

Incremental scanning: scanning A, B, A, A, B gives a running total of 50, 80, 130, 160 and 175.

### Out of scope

- Other offer types (buy one get one free, percentage discounts)
- Unknown items
- More than one offer for the same item

## Running the tests

```bash
npm install
npx vitest
```