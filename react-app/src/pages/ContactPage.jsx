import { useEffect, useState } from 'react';
import { GES_SITE } from '../data/gesData';
import { PageHero } from '../components/PageHero';

const INQUIRY_TYPES = ['Meeting Request', 'Question', 'Suggestion', 'Complaint'];

const EMPTY = {
  name: '',
  email: '',
  mobile: '',
  type: 'Meeting Request',
  date: '',
  from: '09:30',
  to: '11:00',
  message: '',
};

function buildMailto(f) {
  const lines = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.mobile && `Mobile: ${f.mobile}`,
    `Inquiry: ${f.type}`,
    f.type === 'Meeting Request' && f.date && `Preferred date: ${f.date}, ${f.from}–${f.to}`,
    '',
    f.message,
  ].filter((l) => typeof l === 'string');
  const subject = `${f.type} – ${f.name}`;
  return `${GES_SITE.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us | Global Education Services Company Muscat, Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email and message.');
      return;
    }
    setError('');
    window.location.href = buildMailto(form);
    setSent(true);
  };

  const { address, contact, social } = GES_SITE;

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Contact Us' }]}
        title="Contact"
        emphasis="Us"
        subtitle="Reach Global Education Services Company in Muscat, Oman for meetings, partnerships, admissions or general questions."
        backgroundImage="/assets/img/project-1.jpg"
      />

      <div className="c-attachment">
        <section className="ges-section container" aria-labelledby="contact-title">
          <div className="ges-contact">
            {/* Details */}
            <div className="ges-contact_info">
              <p className="ges-section_eyebrow">Get in touch</p>
              <h2 id="contact-title" className="ges-section_title">
                We&rsquo;re here to help
              </h2>

              <ul className="ges-contact_list">
                <li>
                  <span className="ges-contact_label">Office</span>
                  <p>
                    Global Education Services Company (GES)
                    <br />
                    {address.poBox}, {address.area}
                    <br />
                    {address.postalCode}, {address.city}, {address.country}
                  </p>
                  <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Get directions ↗
                  </a>
                </li>
                <li>
                  <span className="ges-contact_label">Phone</span>
                  <a className="ges-contact_big" href={contact.phoneHref}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <span className="ges-contact_label">Email</span>
                  <a className="ges-contact_big" href={contact.emailHref}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="ges-contact_label">Office hours</span>
                  <p>
                    Sunday – Thursday, 7:30 AM – 3:30 PM
                    <br />
                    Closed Friday &amp; Saturday
                  </p>
                </li>
                <li>
                  <span className="ges-contact_label">Follow us</span>
                  <div className="ges-contact_social">
                    {social.map((s) => (
                      <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.name}
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            {/* Form */}
            <form className="ges-form" onSubmit={handleSubmit} noValidate>
              <h3 className="ges-form_title">Send us a message</h3>

              {sent && (
                <p className="ges-form_note -ok" role="status">
                  Your email app should now open with your message ready to send to {contact.email}. If it didn&rsquo;t,
                  email us directly at <a href={contact.emailHref}>{contact.email}</a>.
                </p>
              )}
              {error && (
                <p className="ges-form_note -error" role="alert">
                  {error}
                </p>
              )}

              <div className="ges-form_grid">
                <label>
                  <span>Full name *</span>
                  <input type="text" value={form.name} onChange={set('name')} placeholder="Your full name" required />
                </label>
                <label>
                  <span>Email address *</span>
                  <input type="email" value={form.email} onChange={set('email')} placeholder="name@example.com" required />
                </label>
                <label>
                  <span>Mobile number</span>
                  <input type="tel" value={form.mobile} onChange={set('mobile')} placeholder="+968 …" />
                </label>
                <label>
                  <span>Inquiry type</span>
                  <select value={form.type} onChange={set('type')}>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>

              {form.type === 'Meeting Request' && (
                <div className="ges-form_grid -three">
                  <label>
                    <span>Preferred date</span>
                    <input type="date" value={form.date} onChange={set('date')} />
                  </label>
                  <label>
                    <span>From</span>
                    <input type="time" min="09:00" max="14:30" value={form.from} onChange={set('from')} />
                  </label>
                  <label>
                    <span>To</span>
                    <input type="time" min="09:30" max="15:00" value={form.to} onChange={set('to')} />
                  </label>
                </div>
              )}

              <label className="ges-form_full">
                <span>Message *</span>
                <textarea rows={5} value={form.message} onChange={set('message')} placeholder="How can we help you?" required />
              </label>

              <button type="submit" className="ges-btn -dark">
                Send message <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </section>

        <section className="ges-section container" aria-label="Map">
          <div className="ges-map">
            <iframe
              src={address.embedUrl}
              width="100%"
              height="440"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Global Education Services Company (GES) location map"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
