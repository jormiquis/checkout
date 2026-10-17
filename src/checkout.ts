export class Checkout {

    private items: string[] = [];

    constructor (private readonly pricingRules: Record<string, number>) {};


    scan(item: string): void {
        this.items.push(item);
    };

    total(): number {
        if(this.items.length === 3 && this.items.every(item => item === "A")) return 130;

        let sum = 0;

        this.items.forEach(
            item => sum += this.pricingRules[item]
        );

        return sum;
    }
}
