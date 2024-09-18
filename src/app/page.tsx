import CheckoutButton from './components/CheckoutButton';

export default function Page() {

  const items = [
    {
      price: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID as string,
      quantity: 1,
    },
  ];

  return (
    <div className="text-center">
      <h1 className="text-xl font-bold">ShipKit</h1>
      <CheckoutButton items={items} />
    </div>
  );
}