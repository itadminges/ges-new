import { useEffect, useState } from 'react';
import { GES_SITE } from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [inquiryType, setInquiryType] = useState('Meeting Request');
  const [meetingDate, setMeetingDate] = useState('');
  const [timeFrom, setTimeFrom] = useState('09:30');
  const [timeTo, setTimeTo] = useState('11:00');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Contact Us | Global Education Services Company Muscat, Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all required fields (Name, Email, and Message).');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMobile('');
    setMeetingDate('');
    setMessage('');
  };

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Contact Us' }]}
        title="24/7 Effective"
        emphasis="Support"
        subtitle="Connect with Global Education Services Company in Muscat, Oman for school admissions, partnership inquiries, meeting requests, or general support."
        variant="-light"
      />

      <div className="c-attachment">
        {/* Contact Tiles Grid */}
        <div className="container mt-fluid-xl mb-fluid-2xl">
          <div className="grid gap-gutter sm:grid-cols-2">
            <div className="@container">
              <div className="c-tile-content is-inview" data-scroll>
                <div className="c-tile-content_inner">
                  <div className="c-tile-content_slot_title">
                    <h2 className="c-tile-content_title">Headquarters Address</h2>
                  </div>
                  <div className="c-tile-content_group">
                    <div className="c-tile-content_slot_text">
                      <div className="c-wysiwyg -text-small">
                        <p>
                          Global Education Services Company (GES)<br />
                          {GES_SITE.address.poBox}, {GES_SITE.address.area}<br />
                          {GES_SITE.address.postalCode}, {GES_SITE.address.city}, {GES_SITE.address.country}
                        </p>
                      </div>
                    </div>
                    <div className="c-tile-content_slot_cta">
                      <a
                        className="c-button -grey -large -with-icon"
                        href={GES_SITE.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">Directions on Google Maps</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-external" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-external" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="c-tile-content_bg theme-collegial:theme-primary:bg-[var(--color-navy-50)]"></div>
              </div>
            </div>

            <div className="@container">
              <div className="c-tile-content is-inview" data-scroll>
                <div className="c-tile-content_inner">
                  <div className="c-tile-content_slot_title flex items-center gap-3">
                    <img src="/assets/img/dialing.png" alt="Phone" width="28" height="28" />
                    <h2 className="c-tile-content_title">Call Us</h2>
                  </div>
                  <div className="c-tile-content_group">
                    <div className="c-tile-content_slot_text">
                      <div className="c-wysiwyg -text-small">
                        <p>{GES_SITE.contact.hours}</p>
                      </div>
                    </div>
                    <div className="c-tile-content_slot_cta">
                      <a className="c-button -grey -large -with-icon" href={GES_SITE.contact.phoneHref}>
                        <span className="c-button_inner">
                          <span className="c-button_label">{GES_SITE.contact.phone}</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-right" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="c-tile-content_bg theme-collegial:theme-primary:bg-[var(--color-navy-50)]"></div>
              </div>
            </div>

            <div className="@container">
              <div className="c-tile-content is-inview" data-scroll>
                <div className="c-tile-content_inner">
                  <div className="c-tile-content_slot_title flex items-center gap-3">
                    <img src="/assets/img/mailing.png" alt="Email" width="28" height="28" />
                    <h2 className="c-tile-content_title">General &amp; Partnership Inquiries</h2>
                  </div>
                  <div className="c-tile-content_group">
                    <div className="c-tile-content_slot_text">
                      <div className="c-wysiwyg -text-small">
                        <p>Reach our administration, admissions, and partnership office directly via email.</p>
                      </div>
                    </div>
                    <div className="c-tile-content_slot_cta">
                      <a className="c-button -grey -large -with-icon" href={GES_SITE.contact.emailHref}>
                        <span className="c-button_inner">
                          <span className="c-button_label">{GES_SITE.contact.email}</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-right" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="c-tile-content_bg theme-collegial:theme-primary:bg-[var(--color-navy-50)]"></div>
              </div>
            </div>

            <div className="@container">
              <div className="c-tile-content is-inview" data-scroll>
                <div className="c-tile-content_inner">
                  <div className="c-tile-content_slot_title">
                    <h2 className="c-tile-content_title">Follow GES Official Channels</h2>
                  </div>
                  <div className="c-tile-content_group">
                    <div className="c-tile-content_slot_text">
                      <div className="c-wysiwyg -text-small">
                        <p>Stay connected with campus life, student achievements, and corporate announcements.</p>
                      </div>
                    </div>
                    <div className="c-tile-content_slot_cta flex flex-wrap gap-2">
                      {GES_SITE.social.map((item) => (
                        <a
                          key={item.name}
                          className="c-button -grey -small"
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="c-button_inner">
                            <span className="c-button_label">{item.name}</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="c-tile-content_bg theme-collegial:theme-primary:bg-[var(--color-navy-50)]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Inquiry & Meeting Request Form */}
        <div className="container my-fluid-2xl">
          <form
            onSubmit={handleSubmit}
            className="c-card-background -rounded p-8 md:p-12 max-w-4xl mx-auto"
            style={{ backgroundColor: '#ffffff', boxShadow: '0 14px 44px rgba(15, 23, 42, 0.08)' }}
          >
            <h2 className="heading-lg text-navy-300 text-center mb-8">Get In Touch</h2>

            {submitted && (
              <div
                style={{
                  backgroundColor: '#dcfce7',
                  color: '#166534',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  border: '1px solid #bbf7d0',
                }}
              >
                <strong>Submission Successfully Received!</strong>
                <p className="body-sm mt-1">
                  Thank you. Your inquiry has been recorded for the GES Administration team.
                </p>
              </div>
            )}

            {error && (
              <div
                style={{
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                }}
              >
                {error}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="fullName" className="body-xs text-navy-300 block mb-2" style={{ fontWeight: 600 }}>
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full"
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label htmlFor="email" className="body-xs text-navy-300 block mb-2" style={{ fontWeight: 600 }}>
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full"
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label htmlFor="mobile" className="body-xs text-navy-300 block mb-2" style={{ fontWeight: 600 }}>
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+968 ..."
                  className="w-full"
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label htmlFor="inquiryType" className="body-xs text-navy-300 block mb-2" style={{ fontWeight: 600 }}>
                  Inquiry Category
                </label>
                <select
                  id="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full"
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#fff' }}
                >
                  <option value="Meeting Request">Meeting Request</option>
                  <option value="Complaint">Complaint</option>
                  <option value="Suggestion">Suggestion</option>
                  <option value="Question">Question</option>
                </select>
              </div>
            </div>

            {inquiryType === 'Meeting Request' && (
              <div
                className="grid sm:grid-cols-3 gap-4 mb-5 p-4"
                style={{ backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}
              >
                <div>
                  <label htmlFor="meetingDate" className="body-xs text-navy-300 block mb-1" style={{ fontWeight: 600 }}>
                    Preferred Date
                  </label>
                  <input
                    id="meetingDate"
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full"
                    style={{ padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label htmlFor="timeFrom" className="body-xs text-navy-300 block mb-1" style={{ fontWeight: 600 }}>
                    From
                  </label>
                  <input
                    id="timeFrom"
                    type="time"
                    min="09:00"
                    max="14:30"
                    value={timeFrom}
                    onChange={(e) => setTimeFrom(e.target.value)}
                    className="w-full"
                    style={{ padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label htmlFor="timeTo" className="body-xs text-navy-300 block mb-1" style={{ fontWeight: 600 }}>
                    To
                  </label>
                  <input
                    id="timeTo"
                    type="time"
                    min="09:30"
                    max="15:00"
                    value={timeTo}
                    onChange={(e) => setTimeTo(e.target.value)}
                    className="w-full"
                    style={{ padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>
            )}

            <div className="mb-6">
              <label htmlFor="message" className="body-xs text-navy-300 block mb-2" style={{ fontWeight: 600 }}>
                Your Message *
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we assist you?"
                className="w-full"
                style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div className="text-center">
              <button type="submit" className="c-button -navy -large -with-icon">
                <span className="c-button_inner">
                  <span className="c-button_label">Send Inquiry</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-arrow-right" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                      </svg>
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Muscat Map */}
        <div className="my-fluid-xl container">
          <div className="rounded-fluid-lg overflow-hidden">
            <iframe
              src={GES_SITE.address.embedUrl}
              width="100%"
              height="520"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Global Education Services Company (GES) Location Map"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
