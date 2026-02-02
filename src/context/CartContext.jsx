import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Add with quantity
  function addToCart(product) {

    setCart((prev) => {

      const existing = prev.find(
        (item) => item.id === product.id
      );

      if (existing) {
        // Increase quantity
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // New product
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  // ✅ Remove only ONE item
  function removeFromCart(id) {

    setCart((prev) => {

      const existing = prev.find(
        (item) => item.id === id
      );

      if (existing.quantity === 1) {
        // Remove completely
        return prev.filter((item) => item.id !== id);
      }

      // Decrease quantity
      return prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
