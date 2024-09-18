'use client';

import { useState } from 'react';

type CheckoutButtonProps = {
  items: { price: string; quantity: number }[];
};

const CheckoutButton = ({ items }: CheckoutButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items }),
      });

      const data = await res.json();

      if (data.url) {
        // Redirect to Stripe Checkout page
        window.location.href = data.url;
      } else {
        console.error('Error:', data.error);
        setLoading(false);
      }
    } catch (error) {
      console.error('Checkout Error:', error);
      setLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={loading}>
      {loading ? 'Redirecting...' : 'Checkout'}
    </button>
  );
};

export default CheckoutButton;