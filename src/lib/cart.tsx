import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "./site-data";

type CartLine = { slug: string; qty: number };

type CartValue = {
  lines: (CartLine & { product: Product })[];
  count: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const KEY = "opc-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(KEY);
      if (stored) setRaw(JSON.parse(stored) as CartLine[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {
      /* ignore */
    }
  }, [raw]);

  const value = useMemo<CartValue>(() => {
    const lines = raw
      .map((l) => {
        const product = products.find((p) => p.slug === l.slug);
        return product ? { ...l, product } : null;
      })
      .filter((l): l is CartLine & { product: Product } => l !== null);

    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (slug, qty = 1) =>
        setRaw((prev) =>
          prev.some((l) => l.slug === slug)
            ? prev.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l))
            : [...prev, { slug, qty }],
        ),
      setQty: (slug, qty) =>
        setRaw((prev) =>
          qty <= 0
            ? prev.filter((l) => l.slug !== slug)
            : prev.map((l) => (l.slug === slug ? { ...l, qty } : l)),
        ),
      remove: (slug) => setRaw((prev) => prev.filter((l) => l.slug !== slug)),
      clear: () => setRaw([]),
    };
  }, [raw]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
