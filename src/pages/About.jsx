import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { assetUrl } from '../lib/format';

export default function About() {
  return (
    <div className="section-shell page-shell about-page">
      <header className="page-heading"><p className="eyebrow">A seat at our table</p><h1>Comfort food.<br /><em>A thoughtful experience.</em></h1><p className="lead">Tasty Bites brings familiar favorites together in one welcoming place.</p></header>
      <section className="story-grid" aria-labelledby="story-title">
        <div className="story-photo"><img src={assetUrl('images/chef.jpeg')} alt="A chef preparing a meal" /><span className="photo-caption">Good food starts with a little care.</span></div>
        <div className="story-copy"><p className="eyebrow">The idea behind Tasty Bites</p><h2 id="story-title">Simple choices.<br />Satisfying bites.</h2><p>Some days call for a classic burger. Others call for a slice of pizza, a crisp salad, or something sweet. Our restaurant concept brings those everyday cravings together in a small, approachable menu.</p><p>The experience is just as simple: explore the dishes, choose your quantities, and follow a demo order. Clear descriptions and visible prices help you decide at your own pace.</p><Link to="/menu" className="text-link">Meet the menu <Icon name="arrow-right" size={18} /></Link></div>
      </section>
      <section className="about-principles" aria-labelledby="principles-title"><div className="section-heading"><div><p className="eyebrow">What guides the experience</p><h2 id="principles-title">Small details, better choices.</h2></div></div><div className="principles-grid"><article><span className="feature-icon"><Icon name="leaf" size={24} /></span><h3>Keep it approachable</h3><p>Familiar dishes, clear descriptions, and a menu that is easy to explore.</p></article><article><span className="feature-icon"><Icon name="receipt" size={24} /></span><h3>Make it clear</h3><p>See each price, adjust your order, and know the total before you confirm.</p></article><article><span className="feature-icon"><Icon name="heart" size={24} /></span><h3>Make it welcoming</h3><p>A calm, readable design that feels at home on a phone or a desktop.</p></article></div></section>
      <aside className="concept-note"><Icon name="info" size={23} /><div><h3>A restaurant concept you can explore</h3><p>Tasty Bites is a frontend demonstration. The menu, cart, and tracking are interactive; orders are simulated and no payment is collected.</p></div></aside>
    </div>
  );
}
