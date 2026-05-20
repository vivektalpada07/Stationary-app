/**
 * IStationaryItem Interface
 * Declares the common operation for all stationary item classes.
 * All concrete classes and decorators must implement this interface.
 */
export interface IStationaryItem {
  /**
   * Returns the total cost of the stationary item
   * based on its unit price and quantity.
   */
  getTotalCost(): number;
}
