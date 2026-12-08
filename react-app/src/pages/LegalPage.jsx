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
        backgroundImage="/assets/img/about/s4.jpg"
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
                <p>
                  If you want to delete or disable cookies, you can visit{' '}
                  <a href="https://www.aboutcookies.org/" target="_blank" rel="noopener noreferrer">www.aboutcookies.org</a>{' '}
                  for more information.
                </p>
              </>
            ) : type === 'terms' ? (
              <>
                <h2>Terms &amp; Conditions</h2>
                <p>
                  Welcome to our website www.ges.om. If you continue to browse and use this website, you are agreeing to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern GES&reg;&rsquo;s relationship with you in relation to this website.
                </p>
                <p>If you disagree with any part of these terms and conditions, please do not use our website.</p>
                <p>
                  The term &lsquo;GES&reg;&rsquo; or &lsquo;us&rsquo; or &lsquo;we&rsquo; refer to GES&reg;, its affiliates, subsidiaries, and network schools around the world. The term &lsquo;you&rsquo; refers to the user or viewer of our website. The use of this website is subject to the following terms of use:
                </p>
                <ul>
                  <li>The content of the pages of this website is for your general information and use only. It is subject to change without notice.</li>
                  <li>Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose.</li>
                  <li>Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable.</li>
                  <li>This website contains material which is owned by or licensed to us, including design, layout, look, appearance and graphics.</li>
                  <li>Access to and use of this website is subject to all applicable laws and regulations of the Sultanate of Oman.</li>
                </ul>
              </>
            ) : (
              <>
                <h2>Privacy Statement</h2>
                <p>
                  This Privacy Policy discloses the privacy practices for https://www.ges.om, the main Global Education Services Company (GES&reg;) website. By using this website, you are consenting to our collection and use of information in accordance with this Privacy Policy.
                </p>
                <h3>What information do we gather about you?</h3>
                <p>
                  We and our third-party vendors collect certain information regarding your use of www.ges.om, such as your IP address and browser type. Your session and the pages you visit on www.ges.om will be tracked, but you will remain anonymous.
                </p>
                <h3>What do we use your information for?</h3>
                <p>
                  We use the information we gather from you for systems administration purposes, abuse prevention, to track user trends, and to fulfill contact and meeting requests.
                </p>
                <h3>Information Protection</h3>
                <p>
                  This site has reasonable security measures in place to help protect against the loss, misuse, and alteration of the information under our control.
                </p>
                <h3>Effective Date</h3>
                <p>The effective date of this policy is January 1st, 2025.</p>
                <p>
                  Questions? Contact us at <a href={GES_SITE.contact.emailHref}>{GES_SITE.contact.email}</a> or call {GES_SITE.contact.phone}.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
