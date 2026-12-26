import type { CartItem, OrderSummary, PaymentMethod, Product } from './types';

export const CATALOG: Product[] = [
  { id: 'p-1', name: 'Pad Thai', price: 120, inStock: true },
  { id: 'p-2', name: 'Mango Sticky Rice', price: 90, inStock: true },
  { id: 'p-3', name: 'Thai Iced Tea', price: 60, inStock: true },
  { id: 'p-4', name: 'Tom Yum Soup', price: 150, inStock: false },
];

export function addToCart(items: CartItem[], product: Product): CartItem[] {
  if (!product.inStock) return items;
  const existing = items.find((i) => i.product.id === product.id);
  if (existing) {
    return items.map((i) =>
      i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
    );
  }
  return [...items, { product, quantity: 1 }];
}

export function updateQuantity(items: CartItem[], productId: string, delta: number): CartItem[] {
  return items
    .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
    .filter((i) => i.quantity > 0);
}

export function calculateOrderSummary(
  items: CartItem[],
  discountPercent: number,
  paymentMethod: PaymentMethod,
): OrderSummary {
  const safeDiscount = Math.min(100, Math.max(0, discountPercent));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountAmount = (subtotal * safeDiscount) / 100;
  const total = Math.max(0, subtotal - discountAmount);
  return { subtotal, discountAmount, total, paymentMethod };
}