import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { assetUrl } from '../lib/format';

const steps = [
  { number: '01', icon: 'search', title: 'Find your favorite', text: 'Explore the menu, browse categories, or search for a dish. Every item has a photo, description, and price.' },
  { number: '02', icon: 'bag', title: 'Make it your order', text: 'Add dishes to your cart and adjust the quantities. Your total updates as you go, so everything stays clear.' },
  { number: '03', icon: 'truck', title: 'Follow every step', text: 'Place a demo order and see its progress. Use the demo controls to move through the order stages.' },
];

export default function Features() {
  return (
    <div className="section-shell page-shell features-page">
      <header className="page-heading"><p className="eyebrow">A simpler way to order</p><h1>From craving<br /><em>to your next bite.</em></h1><p className="lead">A few easy steps. An order that is yours from start to finish.</p></header>
      <section className="steps-grid" aria-label="How ordering works">{steps.map((step) => (<article className="step-card" key={step.number}><div className="step-top"><span className="step-number">{step.number}</span><span className="feature-icon"><Icon name={step.icon} size={25} /></span></div><h2>{step.title}</h2><p>{step.text}</p></article>))}</section>
      <section className="feature-highlight" aria-labelledby="feature-highlight-title"><div className="feature-highlight-image"><img src={assetUrl('images/fresh.jpeg')} alt="Fresh vegetables, herbs, and ingredients arranged together" loading="lazy" /></div><div className="feature-highlight-copy"><p className="eyebrow">The details are taken care of</p><h2 id="feature-highlight-title">Your menu.<br />Your pace.</h2><ul className="check-list"><li><Icon name="check" /><span><strong>Easy to explore</strong>Find mains, sides, desserts, and drinks in one place.</span></li><li><Icon name="check" /><span><strong>Clear as you go</strong>See quantities and the order total update immediately.</span></li><li><Icon name="check" /><span><strong>Made for any screen</strong>Browse comfortably on your phone, tablet, or desktop.</span></li><li><Icon name="check" /><span><strong>Pick up where you left off</strong>Your cart and latest demo order stay in this browser when storage is available.</span></li></ul><Link to="/menu" className="btn btn-primary">Try the menu <Icon name="arrow-right" /></Link></div></section>
      <div className="feature-bottom"><div><p className="eyebrow">Try the complete journey</p><h2>A practice order, from start to finish.</h2><p>This frontend demo lets you explore ordering without payment or a real delivery. Tracking stages are changed with the demo controls.</p></div><Link to="/menu" className="text-link">Start an order <Icon name="arrow-up-right" /></Link></div>
    </div>
  );
}
