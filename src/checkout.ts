export class Checkout {

    private items: string[] = [];

    constructor (private readonly pricingRules: Record<string, number>) {};


    scan(item: string): void {
        this.items.push(item);
    };

    total(): number {
        const numberOfA = this.items.filter(item => item === 'A').length;
        const offerGroups = Math.trunc(numberOfA / 3);
        const singleUnits = numberOfA % 3;
        const priceOfA = offerGroups * 130 + singleUnits * this.pricingRules['A'];

        const priceOfOthers = this.items
            .filter(item => item !== 'A')
            .reduce((sum, item) => sum + this.pricingRules[item], 0);

        return priceOfA + priceOfOthers;
    }
}
