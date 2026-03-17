'use client';

import { useCart } from '@/components/CartContext';

const currencies = ['IDR', 'NOK', 'USD', 'EUR'];

export default function CurrencySwitcher() {
  const { currency, setCurrency } = useCart();

  return (
    <div className="currency-switcher-wrap">
      <div className="currency-switcher" role="tablist" aria-label="Select currency">
        {currencies.map((item) => (
          <button
            key={item}
            type="button"
            className={`currency-button ${currency === item ? 'currency-button-active' : ''}`}
            onClick={() => setCurrency(item)}
            aria-pressed={currency === item}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}