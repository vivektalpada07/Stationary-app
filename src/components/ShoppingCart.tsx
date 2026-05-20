/**
 * ShoppingCart UI Component (Task 04)
 */

import { useState, useEffect } from "react";
import { ExerciseBooks, Pens, Pencils, Sharpener, GlueSticks } from "./StationaryItems";
import { QuantityDecorator } from "../decorators/QuantityDecorator";
import { IStationaryItem } from "../interfaces/IStationaryItem";
import "../styles/ShoppingCart.css";

interface Product {
  id: string;
  name: string;
  unitCost: number;
  createItem: () => IStationaryItem;
}

interface CartItem {
  selected: boolean;
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: "exerciseBooks", name: "Exercise Book",  unitCost: 30, createItem: () => new ExerciseBooks() },
  { id: "pens",          name: "Pens",           unitCost: 12, createItem: () => new Pens() },
  { id: "pencils",       name: "Pencils",        unitCost: 10, createItem: () => new Pencils() },
  { id: "sharpener",     name: "Sharpener",      unitCost: 18, createItem: () => new Sharpener() },
  { id: "glueSticks",    name: "Glue Sticks",    unitCost: 25, createItem: () => new GlueSticks() },
];

const QUANTITY_OPTIONS: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const ShoppingCart: React.FC = () => {
  const [cart, setCart] = useState<Record<string, CartItem>>(() => {
    const initial: Record<string, CartItem> = {};
    PRODUCTS.forEach((p) => { initial[p.id] = { selected: false, quantity: 1 }; });
    return initial;
  });

  const [displayedTotal, setDisplayedTotal] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleCheckboxChange = (productId: string): void => {
    setCart((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], selected: !prev[productId].selected },
    }));
  };

  const handleQuantityChange = (productId: string, quantity: number): void => {
    setCart((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], quantity },
    }));
  };

  const calculateTotal = (): number => {
    let total = 0;
    PRODUCTS.forEach((product) => {
      const cartItem = cart[product.id];
      if (cartItem.selected) {
        const baseItem: IStationaryItem = product.createItem();
        const decoratedItem: IStationaryItem = new QuantityDecorator(baseItem, cartItem.quantity);
        total += decoratedItem.getTotalCost();
      }
    });
    return total;
  };

  const handleDisplayTotal = (): void => {
    setDisplayedTotal(calculateTotal());
    setShowResults(true);
  };

  useEffect(() => {
    if (showResults) {
      setDisplayedTotal(calculateTotal());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart, showResults]);

  const selectedProducts = PRODUCTS.filter((p) => cart[p.id].selected);

  return (
    <div className="page">
      <div className="container">

        {/* Top Section */}
        <div className="top-section">
          <h1 className="page-title">Shopping Cart Example</h1>

          <div className="btn-row">
            <button className="btn-total" onClick={handleDisplayTotal}>
              Display Total Cost
            </button>
          </div>

          <div className="item-list">
            {PRODUCTS.map((product) => (
              <div className="item-row" key={product.id}>
                <input
                  type="checkbox"
                  id={`chk-${product.id}`}
                  checked={cart[product.id].selected}
                  onChange={() => handleCheckboxChange(product.id)}
                  className="item-checkbox"
                />
                <label htmlFor={`chk-${product.id}`} className="item-name">
                  {product.name}
                </label>
                <select
                  className="qty-select"
                  value={cart[product.id].quantity}
                  onChange={(e) => handleQuantityChange(product.id, Number(e.target.value))}
                >
                  {QUANTITY_OPTIONS.map((q) => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="divider" />

        {/* Results Section */}
        <div className="results-section">
          {showResults && (
            <>
              <h2 className="results-title">Selected Items:</h2>
              {selectedProducts.length === 0 ? (
                <p className="no-items">No items selected.</p>
              ) : (
                <>
                  {selectedProducts.map((product) => (
                    <p key={product.id} className="result-item">
                      {product.name} - Quantity: {cart[product.id].quantity}
                    </p>
                  ))}
                  <p className="total-cost">
                    Total Cost is : {displayedTotal}
                  </p>
                </>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default ShoppingCart;