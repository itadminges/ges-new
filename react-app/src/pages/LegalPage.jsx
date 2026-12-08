import { useEffect } from 'react';
import { GES_SITE } from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function LegalPage({ type = 'privacy' }) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    cookies: 'Cookies Policy',
  };

  useEffect(() => {
    document.title = `${titles[type] || 'Privacy Policy'} | GES Quality Education`;
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [type]);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: titles[type] || 'Privacy Policy' }]}
        title={titles[type] || 'Privacy Policy'}
        variant="-light"
      />

      <div className="c-attachment">
        <div className="m-auto md:max-w-[grid-space(8/12)]! mt-fluid-xl mb-fluid-3xl container">
          <div className="c-wysiwyg">
            {type === 'cookies' ? (
              <>
                <h2>Cookies Policy</h2>
                <p>
                  Our website uses cookies. A cookie is a small file of letters and numbers that we put on your computer if you agree. Most browsers allow you to control cookies, including whether or not to accept them and how to remove them.
                </p>
                <p>
                  The cookies we use are analytical tools that allow us to collect anonymous information about how you use our website and the pages you viewed. They also help us provide you with a good experience when you browse our website and allow us to improve the site.
                </p>
                <p>
                  Some cookies are necessary for the operation of our website, so if you choose to block them, some aspects of the site may not work for you.
                </p>
              </>
            ) : type === 'terms' ? (
              <>
                <h2>Terms &amp; Conditions</h2>
                <p>
                  Welcome to the official website of {GES_SITE.name} ({GES_SITE.brandName}). By accessing or using this website, you agree to comply with and be bound by applicable laws of the Sultanate of Oman and these Terms &amp; Conditions.
                </p>
                <p>
                  All trademarks, logos, campus imagery, brochures, and educational materials displayed on this website are the intellectual property of {GES_SITE.legalName} or its accredited school brands.
                </p>
                <p>
                  For official inquiries regarding licensing, partnerships, or school operations, please contact{' '}
                  <a href={GES_SITE.contact.emailHref}>{GES_SITE.contact.email}</a>.
                </p>
              </>
            ) : (
              <>
                <h2>Privacy Policy</h2>
                <p>
                  {GES_SITE.legalName} (“GES”, “we”, “our”) is committed to safeguarding the personal information collected through our website and digital communications channels.
                </p>
                <p>
                  Information submitted through our contact or meeting request forms (such as your name, email address, phone number, and inquiry details) is used solely to respond to your request and route inquiries to the appropriate academic, admissions, or administration team in Muscat, Oman.
                </p>
                <p>
                  We do not sell or lease personal information to third parties. For questions regarding your data or privacy rights, please contact us at{' '}
                  <a href={GES_SITE.contact.emailHref}>{GES_SITE.contact.email}</a> or call {GES_SITE.contact.phone}.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
