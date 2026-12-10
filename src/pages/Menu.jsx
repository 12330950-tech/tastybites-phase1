import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { categories, menuItems } from '../data/menuItems';
import { useShop } from '../context/ShopContext';
import { formatMoney } from '../lib/format';
import MenuCard from '../components/MenuCard';
import Cart from '../components/Cart';
import OrderTracker from '../components/OrderTracker';
import Icon from '../components/Icon';
import '../styles/menu.css';

export default function Menu() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const cartHeading = useRef(null);
  const { lines, itemCount, totalCents, addItem, placeOrder, storageAvailable } = useShop();
  const view = searchParams.get('view');
  const tracking = view === 'order';

  const dishes = useMemo(() => menuItems.filter((item) =>
    (category === 'All' || item.category === category) &&
    `${item.name} ${item.description}`.toLowerCase().includes(search.trim().toLowerCase())
  ), [category, search]);

  function focusCart() {
    cartHeading.current?.focus({ preventScroll: true });
    cartHeading.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (view === 'cart') {
        focusCart();
      } else {
        document.getElementById('main-content')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [view]);

  function handleAdd(id) {
    addItem(id);
    const dish = menuItems.find((item) => item.id === id);
    const quantity = (lines.find((item) => item.id === id)?.qty || 0) + 1;
    setAnnouncement(`${dish.name} added. ${quantity} in your cart.`);
  }

  function handleCheckout() {
    if (itemCount === 0) return;
    if (placeOrder()) navigate('/menu?view=order');
  }

  return (
    <div className="menu-page">
      <div className="menu-shell">
        <header className="menu-intro">
          <div><span className="menu-eyebrow">GOOD FOOD, SIMPLY ORDERED</span><h1>Find your next <em>favorite.</em></h1><p>Familiar favorites, fresh flavors. Build a meal that feels like you.</p></div>
          <span className="menu-intro-mark" aria-hidden="true">Made<br /><em>to savor.</em></span>
        </header>
        <nav className="menu-view-tabs" aria-label="Menu and order views">
          <Link to="/menu" className={!tracking ? 'is-active' : ''} aria-current={!tracking ? 'page' : undefined}>Menu &amp; cart</Link>
          <Link to="/menu?view=order" className={tracking ? 'is-active' : ''} aria-current={tracking ? 'page' : undefined}>Track order <Icon name="arrow-up-right" size={15} /></Link>
        </nav>
        {!storageAvailable && <p className="menu-storage-notice" role="status">Your browser could not save this session. Keep this tab open to retain your cart and demo order.</p>}
        <p className="menu-sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>

        {tracking ? <OrderTracker /> : (
          <>
            <div className="menu-layout">
              <section className="menu-catalogue" aria-label="Available dishes">
                <div className="menu-tools">
                  <div className="menu-category-filters" role="group" aria-label="Filter menu by category">
                    {categories.map((name) => <button type="button" className={category === name ? 'is-active' : ''} aria-pressed={category === name} onClick={() => setCategory(name)} key={name}>{name}</button>)}
                  </div>
                  <label className="menu-search">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
                    <span className="menu-sr-only">Search dishes</span>
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="What sounds good?" maxLength="100" />
                  </label>
                </div>
                <div className="menu-results-heading"><p aria-live="polite">{dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'} to discover</p><button type="button" className="menu-cart-jump" onClick={focusCart}>View cart ({itemCount}) <Icon name="arrow-right" size={15} style={{ transform: 'rotate(90deg)' }} /></button></div>
                {dishes.length ? (
                  <div className="dish-grid">
                    {dishes.map((item) => <MenuCard item={item} quantity={lines.find((line) => line.id === item.id)?.qty || 0} onAdd={handleAdd} key={item.id} />)}
                  </div>
                ) : (
                  <div className="menu-no-results"><h2>No dishes found.</h2><p>Try a different search or explore the full menu.</p><button type="button" className="menu-text-link" onClick={() => { setSearch(''); setCategory('All'); }}>Show all dishes <Icon name="arrow-right" size={17} /></button></div>
                )}
              </section>
              <Cart headingRef={cartHeading} onCheckout={handleCheckout} />
            </div>
            {itemCount > 0 && <button type="button" className="menu-mobile-cart" onClick={focusCart}><span>View your cart <span className="mobile-cart-count">{itemCount}</span></span><strong>{formatMoney(totalCents)} <Icon name="arrow-right" size={16} style={{ transform: 'rotate(90deg)' }} /></strong></button>}
          </>
        )}
      </div>
    </div>
  );
}
