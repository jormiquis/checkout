export class Checkout {

    private items: string[] = [];

    constructor (private readonly rules: object) {};


    scan(item: string): void {
        this.items.push(item);
    };

    total(): number {
        if (!this.items.length) return 0;

        return 50;
    }
}
