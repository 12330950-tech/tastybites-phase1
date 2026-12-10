import { useShop } from '../context/ShopContext';
import { assetUrl, formatMoney } from '../lib/format';
import Icon from './Icon';

export default function Cart({ headingRef, onCheckout }) {
  const { lines, itemCount, totalCents, addItem, decreaseItem, removeItem, clearCart } = useShop();

  return (
    <aside className="cart-panel" aria-labelledby="cart-heading">
      <div className="cart-heading-row">
        <h2 id="cart-heading" ref={headingRef} tabIndex="-1">Your order</h2>
        <span className="cart-count" aria-label={`${itemCount} items in cart`}>{itemCount}</span>
      </div>
      <p className="cart-subheading">A little of what you love.</p>

      {lines.length === 0 ? (
        <div className="cart-empty">
          <span className="cart-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M7 11h18l2 16H5l2-16Z" /><path d="M11 11V8a5 5 0 0 1 10 0v3" /></svg>
          </span>
          <h3>Something delicious awaits</h3>
          <p>Add a dish from the menu to start your order.</p>
        </div>
      ) : (
        <>
          <ul className="cart-lines">
            {lines.map((item) => (
              <li className="cart-line" key={item.id}>
                <img src={assetUrl(item.image)} alt="" width="60" height="60" />
                <div className="cart-line-details">
                  <h3>{item.name}</h3>
                  <span className="cart-unit-price">{formatMoney(item.priceCents)} each</span>
                  <div className="cart-line-controls">
                    <div className="cart-stepper" role="group" aria-label={`Quantity of ${item.name}`}>
                      <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => decreaseItem(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => addItem(item.id)} disabled={item.qty >= 99}>+</button>
                    </div>
                    <strong className="cart-line-total">{formatMoney(item.priceCents * item.qty)}</strong>
                  </div>
                  <button className="cart-remove" type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name} from cart`}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="cart-clear" onClick={clearCart}>Clear cart</button>
        </>
      )}

      <div className="cart-summary">
        <div className="cart-total" role="status" aria-live="polite"><span>Total</span><strong>{formatMoney(totalCents)}</strong></div>
        <p>All prices in USD. No added fees.</p>
        <button className="menu-primary-button checkout-button" type="button" onClick={onCheckout} disabled={lines.length === 0}>
          Place demo order <Icon name="arrow-up-right" size={19} />
        </button>
        <p className="cart-demo-note">A practice order only. No payment or real delivery.</p>
      </div>
    </aside>
  );
}
