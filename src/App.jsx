import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Menu from './pages/Menu';

function PageNavigation() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = { '/': 'Home', '/about': 'About', '/features': 'Features', '/contact': 'Contact', '/menu': 'Menu & orders' };
    document.title = (titles[pathname] || 'Page not found') + ' | TastyBites';
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.focus();
        main?.scrollIntoView();
      }}>Skip to content</a>
      <Navbar />
      <PageNavigation />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="*" element={
            <section className="section-shell not-found">
              <p className="eyebrow">A little detour</p>
              <h1>This page is not on the menu.</h1>
              <p>Choose a page above, or head back to our kitchen.</p>
              <Link className="btn btn-primary" to="/">Back to home</Link>
            </section>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
