/**
 * Stationary Item Classes (Task 03)
 *
 * Each class implements IStationaryItem and provides
 * the unit cost for its respective item in NZD.
 *
 * Item Prices (NZD):
 *   Exercise Books = $30
 *   Pens           = $12
 *   Pencils        = $10
 *   Sharpener      = $18
 *   Glue Sticks    = $25
 */

import { IStationaryItem } from "../interfaces/IStationaryItem";

// ─── Concrete Component: Exercise Books ─────────────────────────────────────

/**
 * ExerciseBooks class
 * Unit cost: $30 NZD
 */
export class ExerciseBooks implements IStationaryItem {
  private readonly unitCost: number = 30;

  /** Returns the unit cost for a single Exercise Book */
  getTotalCost(): number {
    return this.unitCost;
  }
}

// ─── Concrete Component: Pens ────────────────────────────────────────────────

/**
 * Pens class
 * Unit cost: $12 NZD
 */
export class Pens implements IStationaryItem {
  private readonly unitCost: number = 12;

  /** Returns the unit cost for a single Pen */
  getTotalCost(): number {
    return this.unitCost;
  }
}

// ─── Concrete Component: Pencils ─────────────────────────────────────────────

/**
 * Pencils class
 * Unit cost: $10 NZD
 */
export class Pencils implements IStationaryItem {
  private readonly unitCost: number = 10;

  /** Returns the unit cost for a single Pencil */
  getTotalCost(): number {
    return this.unitCost;
  }
}

// ─── Concrete Component: Sharpener ───────────────────────────────────────────

/**
 * Sharpener class
 * Unit cost: $18 NZD
 */
export class Sharpener implements IStationaryItem {
  private readonly unitCost: number = 18;

  /** Returns the unit cost for a single Sharpener */
  getTotalCost(): number {
    return this.unitCost;
  }
}

// ─── Concrete Component: Glue Sticks ─────────────────────────────────────────

/**
 * GlueSticks class
 * Unit cost: $25 NZD
 */
export class GlueSticks implements IStationaryItem {
  private readonly unitCost: number = 25;

  /** Returns the unit cost for a single Glue Stick */
  getTotalCost(): number {
    return this.unitCost;
  }
}
