import { useState } from 'react';
import {
  CATALOG,
  addToCart,
  calculateOrderSummary,
  updateQuantity,
} from './orderEngine';
import type { CartItem, PaymentMethod } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [orderMessage, setOrderMessage] = useState<string>('');

  const summary = calculateOrderSummary(cart, discountPercent, paymentMethod);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderMessage(
      `Order placed via ${paymentMethod.toUpperCase()} — Total: ${summary.total.toFixed(2)} THB`,
    );
    setCart([]);
    setDiscountPercent(0);
  };

  return (
    <main style={{ maxWidth: 820, margin: '2rem auto', padding: '0 1rem', fontFamily: 'system-ui' }}>
      <h1>Order &amp; Cart Engine</h1>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Catalog</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
          {CATALOG.map((product) => (
            <div
              key={product.id}
              style={{ border: '1px solid #ddd', borderRadius: 8, padding: '0.75rem' }}
            >
              <strong>{product.name}</strong>
              <div>{product.price} THB</div>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  setOrderMessage('');
                  setCart((prev) => addToCart(prev, product));
                }}
                style={{ marginTop: '0.5rem' }}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
            {cart.map(({ product, quantity }) => (
              <li
                key={product.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #eee',
                }}
              >
                <span>
                  {product.name} — {product.price * quantity} THB
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button type="button" onClick={() => setCart((prev) => updateQuantity(prev, product.id, -1))}>
                    -
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => setCart((prev) => updateQuantity(prev, product.id, 1))}>
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ border: '1px solid #ddd', borderRadius: 8, padding: '1rem' }}>
        <h2>Summary</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <label>
            Discount (%):{' '}
            <input
              type="number"
              min={0}
              max={100}
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
            />
          </label>
          <label>
            Payment:{' '}
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            >
              <option value="upi">UPI</option>
              <option value="card">Card</option>
              <option value="cash">Cash</option>
            </select>
          </label>
        </div>

        <div>Subtotal: {summary.subtotal.toFixed(2)} THB</div>
        <div>Discount: -{summary.discountAmount.toFixed(2)} THB</div>
        <strong>Total: {summary.total.toFixed(2)} THB</strong>

        <div style={{ marginTop: '0.75rem' }}>
          <button type="button" disabled={cart.length === 0} onClick={handleCheckout}>
            Place Order
          </button>
        </div>

        {orderMessage && <p style={{ marginTop: '0.75rem', color: 'green' }}>{orderMessage}</p>}
      </section>
    </main>
  );
}