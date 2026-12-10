import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-brand-block">
          <Link to="/" className="brand footer-brand"><span className="brand-mark"><Icon name="leaf" size={23} /></span><span>TastyBites<span className="brand-dot">.</span></span></Link>
          <p>A little comfort. A lot of flavor.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/menu">Explore the menu</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Get in touch</Link>
        </nav>
      </div>
      <div className="section-shell footer-bottom">
        <p>© {new Date().getFullYear()} Tasty Bites.</p>
        <p><span className="status-dot" />Frontend demo · Orders are simulated.</p>
      </div>
    </footer>
  );
}
