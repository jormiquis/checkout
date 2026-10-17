# Design Decisions — Checkout Kata

A record of the decisions made while solving the kata with TDD, in the order they came up. Decisions marked **(from the kata statement)** are given by the original exercise; the rest are my own.

## 1. One `scan` per product (from the kata statement)

**Decision:** `scan(item)` takes a single product. There is no function that receives the whole basket as a string.

**Why:** the kata defines this interface, and it models the real domain (at a till, products are scanned one at a time). I wrote a test with `scan("AB")` by mistake: it failed with `NaN` and confirmed that sticking to one product per `scan` was the right reading.

## 2. Pricing rules are injected from outside (from the kata statement)

**Decision:** `Checkout` receives the pricing rules in its constructor instead of having them written inside.

**Why:** the kata defines the constructor this way, since prices change more often than the checkout logic. In my process, the first green had the price hardcoded; with the second product, the duplication made me read prices from the injected rules.

## 3. `price()` helper in the tests (from the kata statement)

**Decision:** the tests use `price('AAB')`, which creates the checkout, scans each letter and returns the total.

**Why:** the original kata tests use the same helper. I introduced it when, by the fourth test, the repeated setup took up more space than what was being checked. Each test is now a single line that reads like the statement, without changing the production interface (still one `scan` per product).

## 4. From Fake It to generalisation

**Decision:** the first offer (`AAA` = 130) was solved with a hardcoded value; I then triangulated with `AAAA` = 180 until reaching the general calculation.

**Why:** Fake It gave me a quick green. When I noticed I was adding a second, almost identical `if`, the duplication showed me what to generalise: offer groups plus single units.

## 5. The basket stores quantities, not a list

**Decision:** `items` is a `Map<product, quantity>` updated on every `scan`.

**Why:** applying offers requires knowing how many units of each product there are. Counting them on scan means the basket stores exactly the information the calculation needs.

## 6. A longer step than usual

**Decision:** in a single commit I changed the pricing rules type, switched to counting quantities and read offers from the rules.

**Why:** I already had the offer-groups-plus-single-units logic working for A and was confident about the general solution. If the tests had failed, I would have split it into smaller steps. Step size depends on confidence.

## 7. `Offer` as a value object with behaviour

**Decision:** `Offer` is a class that knows how to price a quantity given the unit price. `PricingRule` stays as a plain type (unit price plus optional offer), and `Checkout` decides whether to apply the offer or the unit price.

**Why:** the offer calculation lived in `Checkout` but only used the offer's data (Feature Envy). I moved it into `Offer` (Tell, Don't Ask). I kept `PricingRule` as a type because the remaining logic, choosing between offer and unit price, is a single line and didn't justify another class.

**Discarded:** an `OfferCalculator`, because it would separate data from behaviour (anaemic model).

## 8. Testing through the public API

**Decision:** there are no unit tests for `Offer`; everything is tested through `scan` and `total`.

**Why:** the `Checkout` tests already cover all its paths (exact offer, offer plus single units, below the offer quantity). Testing behaviour rather than structure let me extract `Offer` without rewriting tests.