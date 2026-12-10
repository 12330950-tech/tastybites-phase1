import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ORDER_STAGES } from '../lib/shop';
import { assetUrl, formatMoney } from '../lib/format';
import Icon from './Icon';

export default function OrderTracker() {
  const { order, advanceOrder } = useShop();

  if (!order) {
    return (
      <section className="order-empty" aria-labelledby="order-empty-heading">
        <span className="order-empty-symbol" aria-hidden="true"><Icon name="arrow-up-right" size={32} /></span>
        <h2 id="order-empty-heading">Your next meal starts here.</h2>
        <p>Place a demo order from the menu, then follow its progress here.</p>
        <Link className="menu-primary-button" to="/menu">Explore the menu <Icon name="arrow-right" size={18} /></Link>
      </section>
    );
  }

  const complete = order.status === ORDER_STAGES.length - 1;
  return (
    <div className="order-layout">
      <section className="order-progress-panel" aria-labelledby="order-heading">
        <span className="order-demo-badge"><span aria-hidden="true" />Latest demo order</span>
        <h2 id="order-heading">Your meal, step by step.</h2>
        <p className="order-explanation">Explore a sample order journey. The stages below are a demonstration, not live restaurant updates.</p>
        <div className="order-current-status" role="status">Current status: <strong>{ORDER_STAGES[order.status].label}</strong></div>
        <ol className="order-timeline" aria-label="Demo order progress">
          {ORDER_STAGES.map((stage, index) => (
            <li className={`order-stage ${index < order.status ? 'is-complete' : ''} ${index === order.status ? 'is-current' : ''}`} key={stage.label} aria-current={index === order.status ? 'step' : undefined}>
              <span className="order-stage-number" aria-hidden="true">{index < order.status ? '✓' : String(index + 1).padStart(2, '0')}</span>
              <div><h3>{stage.label}</h3><p>{stage.detail}</p></div>
              {index === order.status && <span className="order-stage-now">Now</span>}
            </li>
          ))}
        </ol>
        {complete ? (
          <div className="order-complete"><strong>Demo complete. Enjoy the experience!</strong><p>You can return to the menu to create another practice order.</p></div>
        ) : (
          <>
            <button type="button" className="menu-primary-button" onClick={advanceOrder}>Advance demo status <Icon name="arrow-right" size={18} /></button>
            <p className="order-control-note">Move to the next stage yourself to try the tracker.</p>
          </>
        )}
      </section>

      <aside className="order-receipt" aria-labelledby="receipt-heading">
        <span className="menu-eyebrow">YOUR MEAL</span>
        <h2 id="receipt-heading">Order details</h2>
        <div className="order-reference"><span>Reference</span><strong>{order.id}</strong></div>
        <ul className="order-items">
          {order.items.map((item) => (
            <li key={item.id}>
              <img src={assetUrl(item.image)} alt="" width="54" height="54" />
              <div><h3>{item.name}</h3><span>Quantity: {item.qty}</span></div>
              <strong>{formatMoney(item.priceCents * item.qty)}</strong>
            </li>
          ))}
        </ul>
        <div className="cart-total"><span>Total</span><strong>{formatMoney(order.totalCents)}</strong></div>
        <p className="order-receipt-note">This is your latest demo order. Placing another order replaces the one shown here. No payment was taken.</p>
        <Link className="menu-text-link" to="/menu">Back to the menu <Icon name="arrow-up-right" size={18} /></Link>
      </aside>
    </div>
  );
}
