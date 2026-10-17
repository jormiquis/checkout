type Offer = { quantity: number; price: number };
type PricingRule = { unitPrice: number; offer?: Offer };
export type PricingRules = Record<string, PricingRule>;


export class Checkout {

    private items: Map<string, number> = new Map<string, number> ();

    constructor (private readonly pricingRules: PricingRules) {};


    scan(item: string): void {
         this.items.set(item, (this.items.get(item) ?? 0) + 1);
    };

    total(): number {
        let sum = 0;

        this.items.forEach((itemQuantity, item) => {
            const rule = this.pricingRules[item];
            const offer = rule.offer;

            if (!offer) {
                sum += (itemQuantity * rule.unitPrice);
                return;
            }

            const offerGroups = Math.floor(itemQuantity / offer.quantity);
            const singleUnits = itemQuantity % offer.quantity;
            sum += (offerGroups * offer.price) + (singleUnits * rule.unitPrice);
        });

        return sum;
    }
}
