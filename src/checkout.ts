export class Checkout {

    private items: string[] = [];

    constructor (private readonly pricingRules: Record<string, number>) {};


    scan(item: string): void {
        this.items.push(item);
    };

    total(): number {
        let sum = 0;

        this.items.forEach(
            item => sum += this.pricingRules[item]
        );

        return sum;
    }
}
