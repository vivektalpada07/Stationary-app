/**
 * Decorator Pattern Implementation
 *
 * QuantityDecorator wraps any IStationaryItem and multiplies
 * its unit cost by the selected quantity.
 *
 * This follows the Decorator Design Pattern:
 *   - QuantityDecorator implements IStationaryItem (same interface)
 *   - It wraps a concrete IStationaryItem (wrappee)
 *   - It extends the behaviour by applying a quantity multiplier
 */

import { IStationaryItem } from "../interfaces/IStationaryItem";

/**
 * QuantityDecorator
 * Decorates any IStationaryItem to calculate cost for a given quantity.
 */
export class QuantityDecorator implements IStationaryItem {
  // The wrapped stationary item (concrete component)
  private readonly wrappee: IStationaryItem;

  // The quantity selected by the user
  private readonly quantity: number;

  /**
   * @param item     - The stationary item being decorated
   * @param quantity - The number of units selected
   */
  constructor(item: IStationaryItem, quantity: number) {
    this.wrappee = item;
    this.quantity = quantity;
  }

  /**
   * Returns total cost = unit cost * quantity
   * Delegates unit cost retrieval to the wrapped item.
   */
  getTotalCost(): number {
    return this.wrappee.getTotalCost() * this.quantity;
  }
}
