import React, { createContext, useContext, useState } from "react";

export type CartItem = {
  name: string;
  price: number;
  qty: number;
};

type CartContextType = {
  selectedTable: string;
  setSelectedTable: (table: string) => void;

  cart: CartItem[];
  total: number;

  addItem: (name: string, price: number) => void;
  increaseQty: (name: string) => void;
  decreaseQty: (name: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedTable, setSelectedTable] = useState("T01");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  function addItem(name: string, price: number) {
    const existing = cart.find((item) => item.name === name);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.name === name
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          name,
          price,
          qty: 1,
        },
      ]);
    }

    setTotal((t) => t + price);
  }

  function increaseQty(name: string) {
    const item = cart.find((i) => i.name === name);
    if (!item) return;

    setCart(
      cart.map((i) =>
        i.name === name ? { ...i, qty: i.qty + 1 } : i
      )
    );

    setTotal((t) => t + item.price);
  }

  function decreaseQty(name: string) {
    const item = cart.find((i) => i.name === name);
    if (!item) return;

    const updated = cart
      .map((i) =>
        i.name === name ? { ...i, qty: i.qty - 1 } : i
      )
      .filter((i) => i.qty > 0);

    setCart(updated);

    setTotal((t) => Math.max(0, t - item.price));
  }

  function clearCart() {
    setCart([]);
    setTotal(0);
  }

  return (
    <CartContext.Provider
      value={{
        selectedTable,
        setSelectedTable,
        cart,
        total,
        addItem,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}