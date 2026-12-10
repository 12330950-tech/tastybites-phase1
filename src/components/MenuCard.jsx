import { assetUrl, formatMoney } from '../lib/format';

export default function MenuCard({ item, quantity = 0, onAdd }) {
  return (
    <article className="dish-card">
      <div className="dish-photo">
        <img src={assetUrl(item.image)} alt={item.name} loading="lazy" width="600" height="440" />
        <span className="dish-category">{item.category}</span>
        {quantity > 0 && <span className="dish-in-cart">{quantity} in your cart</span>}
      </div>
      <div className="dish-body">
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <div className="dish-bottom">
          <strong>{formatMoney(item.priceCents)}</strong>
          <button
            type="button"
            className="dish-add"
            onClick={() => onAdd(item.id)}
            disabled={quantity >= 99}
            aria-label={`Add ${item.name} to cart`}
          >
            <span aria-hidden="true">+</span> {quantity >= 99 ? 'Limit reached' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
