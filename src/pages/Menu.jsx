import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { menuItems } from '../data/menuItems';
import { useShop } from '../context/ShopContext';
import MenuCard from '../components/MenuCard';
import Cart from '../components/Cart';
import OrderTracker from '../components/OrderTracker';
import Icon from '../components/Icon';
import '../styles/menu.css';

export default function Menu() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [announcement, setAnnouncement] = useState('');
  const cartHeading = useRef(null);
  const { lines, itemCount, addItem, placeOrder } = useShop();
  const view = searchParams.get('view');
  const tracking = view === 'order';

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (view === 'cart') {
        cartHeading.current?.focus({ preventScroll: true });
        cartHeading.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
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
        <p className="menu-sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>

        {tracking ? <OrderTracker /> : (
          <div className="menu-layout">
            <section className="menu-catalogue" aria-label="Available dishes">
              <div className="dish-grid">
                {menuItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    quantity={lines.find((line) => line.id === item.id)?.qty || 0}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            </section>
            <Cart headingRef={cartHeading} onCheckout={handleCheckout} />
          </div>
        )}
      </div>
    </div>
  );
}
