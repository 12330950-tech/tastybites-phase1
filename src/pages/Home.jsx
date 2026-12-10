import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { menuItems } from '../data/menuItems';
import { assetUrl, formatMoney } from '../lib/format';

const values = [
  { image: 'fresh.jpeg', alt: 'A selection of colorful fresh vegetables', icon: 'leaf', title: 'Fresh ingredients', text: 'Colorful produce and simple ingredients are at the heart of our menu.' },
  { image: 'chef.jpeg', alt: 'A chef preparing food in a kitchen', icon: 'chef', title: 'Made with care', text: 'Comforting favorites, thoughtful combinations, and plenty of flavor.' },
  { image: 'delivery.jpeg', alt: 'Illustration of a food delivery scooter', icon: 'bag', title: 'Easy from the start', text: 'Choose your favorites, build your order, and follow every step.' },
];

export default function Home() {
  const favorites = menuItems.filter((item) => [1, 2, 5].includes(item.id));

  return (
    <>
      <section className="section-shell home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="tiny-leaf"><Icon name="leaf" size={15} /></span>Good food, simple pleasures</p>
          <h1 id="home-title">A little comfort.<br /><em>A lot of flavor.</em></h1>
          <p className="hero-description">From the first bite to the last. Discover your next favorite meal with Tasty Bites.</p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">Explore our menu <Icon name="arrow-right" /></Link>
            <Link to="/about" className="text-link">A taste of our story <Icon name="arrow-up-right" size={17} /></Link>
          </div>
          <div className="hero-details"><span><Icon name="leaf" size={17} />Fresh inspiration</span><span className="detail-divider" /><span><Icon name="heart" size={17} />Everyday favorites</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame"><img src={assetUrl('images/hero-food.jpeg')} alt="Three generously filled burgers served with fries" fetchPriority="high" /></div>
          <div className="hero-image-label"><span className="label-icon"><Icon name="chef" size={24} /></span><span><strong>Something to savor.</strong><small>Find your kind of delicious.</small></span></div>
          <div className="hero-caption"><span className="status-dot" />The Tasty Bites table</div>
        </div>
      </section>

      <section className="favorites-section section-shell" aria-labelledby="favorites-title">
        <div className="section-heading">
          <div><p className="eyebrow">Pick your next favorite</p><h2 id="favorites-title">A taste of the menu.</h2></div>
          <Link to="/menu" className="text-link">View the full menu <Icon name="arrow-up-right" size={18} /></Link>
        </div>
        <div className="preview-grid">
          {favorites.map((item) => (
            <Link to="/menu" className="preview-card" key={item.id}>
              <div className="preview-image"><img src={assetUrl(item.image)} alt={item.name} loading="lazy" /><span className="preview-arrow"><Icon name="arrow-up-right" size={21} /></span></div>
              <div className="preview-card-body"><span className="food-category">{item.category}</span><div className="preview-title-row"><h3>{item.name}</h3><span className="preview-price">{formatMoney(item.priceCents)}</span></div><p>{item.description}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="values-section" aria-labelledby="values-title">
        <div className="section-shell">
          <div className="section-heading centered"><p className="eyebrow">The little things matter</p><h2 id="values-title">Good food. Thoughtfully simple.</h2><p className="section-description">A familiar menu, a welcoming feeling, and an easy way to order.</p></div>
          <div className="values-grid">{values.map((value) => (
            <article className="value-card" key={value.title}><div className={`value-image ${value.icon === 'bag' ? 'illustration' : ''}`}><img src={assetUrl(`images/${value.image}`)} alt={value.alt} loading="lazy" /></div><div className="value-copy"><span className="feature-icon"><Icon name={value.icon} size={23} /></span><h3>{value.title}</h3><p>{value.text}</p></div></article>
          ))}</div>
        </div>
      </section>

      <section className="section-shell home-cta" aria-labelledby="home-cta-title"><div><p className="eyebrow">Your next good bite</p><h2 id="home-cta-title">What are you craving?</h2><p>Something savory, something sweet, or a little of both.</p></div><Link to="/menu" className="btn btn-primary">Find your favorite <Icon name="arrow-right" /></Link></section>
    </>
  );
}
