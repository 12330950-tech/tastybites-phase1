import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Icon from './Icon';

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useShop();
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('navigation-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Tasty Bites home">
          <span className="brand-mark"><Icon name="leaf" size={23} /></span>
          <span>Tasty<span className="brand-accent">Bites</span><span className="brand-dot">.</span></span>
        </Link>
        <nav id="main-navigation" className={`main-navigation ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/menu?view=cart" className="cart-link" aria-label={`View your cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
            <Icon name="bag" /><span className="cart-link-label">Your order</span><span className="cart-count">{itemCount}</span>
          </Link>
          <button id="navigation-toggle" className="menu-toggle" type="button"
            aria-controls="main-navigation" aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
