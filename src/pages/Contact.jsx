import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const emptyForm = {
  name: '',
  email: '',
  topic: 'General question',
  message: '',
};

/** The contact form validates locally and previews a message; it never sends it. */
export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const fields = useRef({});
  const previewHeading = useRef(null);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setPreview(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const values = {
      name: form.name.trim(),
      email: form.email.trim(),
      topic: form.topic,
      message: form.message.trim(),
    };
    const nextErrors = {};
    if (values.name.length < 2) {
      nextErrors.name = 'Please enter a name with at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.length < 10) {
      nextErrors.message = 'Please write a message with at least 10 characters.';
    }
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      requestAnimationFrame(() => fields.current[firstInvalid]?.focus());
      return;
    }
    setPreview(values);
    requestAnimationFrame(() => previewHeading.current?.focus());
  }

  function editMessage() {
    setPreview(null);
    requestAnimationFrame(() => fields.current.message?.focus());
  }

  function resetMessage() {
    setForm(emptyForm);
    setErrors({});
    setPreview(null);
    requestAnimationFrame(() => fields.current.name?.focus());
  }

  return (
    <div className="section-shell contact-page">
      <header className="page-heading">
        <span className="eyebrow">Get in touch</span>
        <h1>Good food. <em>Good conversations.</em></h1>
        <p className="lead">
          A menu question, a new idea, or a little feedback. There’s always room at the table.
        </p>
      </header>

      <div className="contact-layout">
        <aside className="contact-intro" aria-labelledby="contact-intro-title">
          <div className="contact-intro-icon"><Icon name="message" /></div>
          <h2 id="contact-intro-title">We’re all ears.</h2>
          <p>
            Explore the menu, try an order, and tell us what you think of the TastyBites experience.
          </p>
          <div className="contact-detail">
            <Icon name="bag" />
            <div>
              <h3>Looking for your next bite?</h3>
              <p>Find your favorites and build your order from the menu.</p>
              <Link className="text-link" to="/menu">Explore the menu <Icon name="arrow-right" /></Link>
            </div>
          </div>
          <div className="contact-detail">
            <Icon name="mail" />
            <div>
              <h3>Try the contact experience</h3>
              <p>This is a demo form. You can review a message here without sending it.</p>
            </div>
          </div>
          <p className="form-note">Your message is not saved after you leave or refresh this page.</p>
        </aside>

        {preview ? (
          <section className="contact-form contact-preview" aria-labelledby="preview-title">
            <div className="form-success">
              <Icon name="check" />
              <div>
                <h2 id="preview-title" ref={previewHeading} tabIndex={-1}>Your message preview is ready.</h2>
                <p>Nothing was sent. Review your message below or return to edit it.</p>
              </div>
            </div>
            <dl className="contact-preview-details">
              <div><dt>Name</dt><dd>{preview.name}</dd></div>
              <div><dt>Email</dt><dd>{preview.email}</dd></div>
              <div><dt>Topic</dt><dd>{preview.topic}</dd></div>
            </dl>
            <div className="contact-preview-message">
              <h3>Your message</h3>
              <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{preview.message}</p>
            </div>
            <div className="contact-preview-actions">
              <button className="btn btn-primary" type="button" onClick={editMessage}>Edit message <Icon name="arrow-right" /></button>
              <button className="btn btn-secondary" type="button" onClick={resetMessage}>Start again</button>
            </div>
          </section>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title">
            <h2 id="contact-form-title">Leave a little note.</h2>
            <p className="form-note">All fields are required except the topic selection.</p>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Your name <span aria-hidden="true">*</span></label>
                <input
                  id="contact-name" name="name" autoComplete="name" value={form.name}
                  onChange={updateField} ref={(node) => { fields.current.name = node; }}
                  placeholder="Your name" maxLength={80} minLength={2} required
                  aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <p className="form-error" id="contact-name-error">{errors.name}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
                <input
                  id="contact-email" name="email" type="email" autoComplete="email" value={form.email}
                  onChange={updateField} ref={(node) => { fields.current.email = node; }}
                  placeholder="you@example.com" maxLength={254} required
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && <p className="form-error" id="contact-email-error">{errors.email}</p>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-topic">What’s on your mind? <span className="optional-label">(optional)</span></label>
              <select id="contact-topic" name="topic" value={form.topic} onChange={updateField}>
                <option>General question</option>
                <option>Menu question</option>
                <option>Ordering experience</option>
                <option>Feedback</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Your message <span aria-hidden="true">*</span></label>
              <textarea
                id="contact-message" name="message" rows={5} value={form.message}
                onChange={updateField} ref={(node) => { fields.current.message = node; }}
                placeholder="Tell us what’s on your mind…" maxLength={1500} minLength={10} required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error contact-message-hint' : 'contact-message-hint'}
              />
              <div className="form-message-meta">
                <span className="form-note" id="contact-message-hint">At least 10 characters.</span>
                <span className="form-note" aria-label={`${form.message.length} of 1500 characters`}>{form.message.length}/1500</span>
              </div>
              {errors.message && <p className="form-error" id="contact-message-error">{errors.message}</p>}
            </div>

            {Object.values(errors).some(Boolean) && <p className="form-error" role="alert">Please check the highlighted fields.</p>}
            <button className="btn btn-primary" type="submit">Preview message <Icon name="arrow-right" /></button>
            <p className="form-note demo-form-note"><Icon name="mail" /> Demo contact form: messages are not sent.</p>
          </form>
        )}
      </div>
    </div>
  );
}
