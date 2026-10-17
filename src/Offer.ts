export class Offer {

  constructor(
    readonly quantity: number,
    readonly price: number
  ) {}

  priceFor(quantity: number, unitPrice: number): number {
    const offerGroups = Math.floor(quantity / this.quantity);
    const singleUnits = quantity % this.quantity;

    return offerGroups * this.price + singleUnits * unitPrice;
  }
}