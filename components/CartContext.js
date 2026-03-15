"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { packages } from "@/lib/siteData";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [currency, setCurrency] = useState("IDR");

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("bvolae-cart");
      const savedCurrency = window.localStorage.getItem("bvolae-currency");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedCurrency) setCurrency(savedCurrency);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("bvolae-cart", JSON.stringify(cart));
      window.localStorage.setItem("bvolae-currency", currency);
    } catch {}
  }, [cart, currency]);

  const addToCart = (input) => {
    const slug = typeof input === "string" ? input : input?.slug;
    if (!slug) return;

    const item = packages.find((entry) => entry.slug === slug);
    if (!item) return;

    setCart((current) => {
      const exists = current.find((entry) => entry.slug === slug);

      if (exists) {
        return current.map((entry) =>
          entry.slug === slug
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }

      return [
        ...current,
        {
          slug,
          name: item.name,
          baseRange: item.baseRange,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (slug) =>
    setCart((current) => current.filter((entry) => entry.slug !== slug));

  const clearCart = () => setCart([]);

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      currency,
      setCurrency,
      addToCart,
      removeFromCart,
      clearCart,
      count,
    }),
    [cart, currency, count]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}