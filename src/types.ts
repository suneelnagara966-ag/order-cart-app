export type PaymentMethod = 'card' | 'upi' | 'cash';

export interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderSummary {
  subtotal: number;
  discountAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
}