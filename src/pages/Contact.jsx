import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

export default function Contact() {
  return (
    <div className="section-shell contact-page">
      <header className="page-heading">
        <p className="eyebrow">Contact</p>
        <h1>Meet the team.<br /><em>Explore the project.</em></h1>
        <p className="lead">TastyBites is a CSCI426 frontend project by Hadi Abdullrahim and Darwish Al Fil.</p>
      </header>

      <div className="contact-layout">
        <section className="contact-intro" aria-labelledby="contact-intro-title">
          <div className="contact-intro-icon"><Icon name="leaf" size={24} /></div>
          <h2 id="contact-intro-title">A simple restaurant experience.</h2>
          <p>Browse the menu, build a cart, and follow a demo order. TastyBites brings these three steps together in one responsive website.</p>
          <Link className="btn btn-primary" to="/menu">Explore the menu <Icon name="arrow-right" /></Link>
        </section>

        <section className="contact-information" aria-labelledby="project-information-title">
          <p className="eyebrow">TastyBites</p>
          <h2 id="project-information-title">Project information</h2>
          <dl className="contact-information-list">
            <div><dt>Group members</dt><dd>Hadi Abdullrahim - 12330950<br />Darwish Al Fil - 12131203</dd></div>
            <div><dt>Course</dt><dd>CSCI426 - Advanced Web Programming</dd></div>
            <div><dt>Project</dt><dd>Restaurant Ordering Website - Phase 1</dd></div>
            <div>
              <dt>Project repository</dt>
              <dd><a className="text-link" href="https://github.com/12330950-tech/tastybites-phase1" target="_blank" rel="noopener noreferrer" aria-label="View TastyBites on GitHub, opens in a new tab">View on GitHub <Icon name="arrow-up-right" size={17} /></a></dd>
            </div>
          </dl>
          <p className="contact-information-note">This is a frontend demonstration. Orders are simulated.</p>
        </section>
      </div>
    </div>
  );
}
