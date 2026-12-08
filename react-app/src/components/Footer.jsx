import { Link } from 'react-router-dom';
import { GES_SITE } from '../data/gesData';

export function Footer() {
  return (
    <footer className="c-footer || container-full || transition-inner">
      <h2 className="sr-only">Additional resources</h2>
      <div className="c-footer_inner flex flex-col gap-y-fluid-2xl md:gap-y-fluid-2xl">
        <div className="grid gap-x-gutter grid-cols-12 gap-y-fluid-2xl">
          <div className="col-span-full md:col-span-5 md:pl-unit-md">
            <div>
              <Link to="/" className="c-footer_logo">
                <img
                  src="/assets/img/banner/ges-logo-internal.png"
                  alt="GES Quality Education"
                  className="c-footer_logo-img"
                  style={{ maxWidth: '210px', height: 'auto', display: 'block' }}
                />
              </Link>
            </div>
            <div className="flex flex-col justify-between mt-fluid-lg gap-fluid-sm">
              <div>
                <h3 className="heading-xs font-sans mb-fluid-sm">Contact Us</h3>
                <p className="body-sm text-grey-200">
                  <a
                    className="link"
                    href={GES_SITE.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {GES_SITE.address.full}
                  </a>
                </p>
              </div>
              <div>
                <ul className="inline-flex flex-wrap gap-2">
                  <li>
                    <a className="c-button -large -grey -icon -with-icon" href={GES_SITE.contact.phoneHref}>
                      <span className="c-button_inner">
                        <span className="c-button_label">Phone {GES_SITE.contact.phone}</span>
                        <span className="c-button_icon -default">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-phone" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#phone" />
                            </svg>
                          </span>
                        </span>
                        <span className="c-button_icon -hover">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-phone" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#phone" />
                            </svg>
                          </span>
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="c-button -large -grey -icon -with-icon" href={GES_SITE.contact.emailHref}>
                      <span className="c-button_inner">
                        <span className="c-button_label">Email {GES_SITE.contact.email}</span>
                        <span className="c-button_icon -default">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-email" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#email" />
                            </svg>
                          </span>
                        </span>
                        <span className="c-button_icon -hover">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-email" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#email" />
                            </svg>
                          </span>
                        </span>
                      </span>
                    </a>
                  </li>
                  {GES_SITE.social.map((item) => (
                    <li key={item.name}>
                      <a
                        className="c-button -large -grey -icon -with-icon"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">{item.name}</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className={`svg-${item.icon}`} aria-hidden="true">
                                <use href={`/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#${item.icon}`} />
                              </svg>
                            </span>
                          </span>
                          <span className="c-button_icon -hover">
                            <span className="c-icon c-button_icon_svg">
                              <svg className={`svg-${item.icon}`} aria-hidden="true">
                                <use href={`/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#${item.icon}`} />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-fluid-2xl col-span-full md:col-span-7">
            <div className="grid gap-x-gutter gap-y-fluid-lg sm:grid-cols-2 md:gap-x-[grid-space(1/12,2)]">
              <div className="grid grid-rows-subgrid row-span-3 gap-fluid-sm">
                <h3 className="heading-xs font-sans max-w-[300px] text-balance">Quick Links</h3>
                <div className="col-span-full">
                  <ul>
                    <li>
                      <Link className="link text-base-text" to="/">
                        Homepage
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/about">
                        About GES
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/vision">
                        Vision &amp; Mission
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/leadership">
                        Executive Leadership
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/operational">
                        Operational Models
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/news">
                        In The News
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-rows-subgrid row-span-3 gap-fluid-sm">
                <h3 className="heading-xs font-sans max-w-[300px] text-balance">GES Schools &amp; Downloads</h3>
                <div className="col-span-full">
                  <ul>
                    <li>
                      <Link className="link text-base-text" to="/schools#sips">
                        Al Shomoukh International Private School
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/schools#qurum">
                        Shomoukh ECE — Al Qurum
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/schools#mouj">
                        Shomoukh ECE — Al Mouj
                      </Link>
                    </li>
                    <li>
                      <Link className="link text-base-text" to="/partner">
                        Partner With Us
                      </Link>
                    </li>
                    <li>
                      <a
                        className="link text-base-text"
                        href={GES_SITE.downloads.brochure}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GES Corporate Brochure (PDF)
                      </a>
                    </li>
                    <li>
                      <a
                        className="link text-base-text"
                        href={GES_SITE.downloads.awards}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Awards &amp; Recognition (PDF)
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-rows-subgrid row-span-3 gap-fluid-sm">
                <h3 className="heading-xs font-sans max-w-[300px] text-balance">Careers with us</h3>
                <div>
                  <Link className="c-button -large -grey -with-icon c-footer_button" to="/careers">
                    <span className="c-button_inner">
                      <span className="c-button_label">Careers @ GES</span>
                      <span className="c-button_icon -default">
                        <span className="c-icon c-button_icon_svg">
                          <svg className="svg-arrow-right" aria-hidden="true">
                            <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                          </svg>
                        </span>
                      </span>
                      <span className="c-button_icon -hover">
                        <span className="c-icon c-button_icon_svg">
                          <svg className="svg-arrow-right" aria-hidden="true">
                            <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                          </svg>
                        </span>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-rows-subgrid row-span-3 gap-fluid-sm">
                <h3 className="heading-xs font-sans max-w-[300px] text-balance">Get in Touch</h3>
                <div>
                  <Link className="c-button -large -grey -with-icon c-footer_button" to="/contact">
                    <span className="c-button_inner">
                      <span className="c-button_label">Contact Us</span>
                      <span className="c-button_icon -default">
                        <span className="c-icon c-button_icon_svg">
                          <svg className="svg-arrow-right" aria-hidden="true">
                            <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                          </svg>
                        </span>
                      </span>
                      <span className="c-button_icon -hover">
                        <span className="c-icon c-button_icon_svg">
                          <svg className="svg-arrow-right" aria-hidden="true">
                            <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                          </svg>
                        </span>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid items-end gap-x-gutter max-sm:gap-y-fluid-xs sm:gap-y-fluid-sm grid-cols-12 body-sm text-navy-100 sm:gap-y-1">
          <div className="col-span-full sm:col-span-5 md:pl-unit-md">
            <p>©2026 Global Education Services Company (GES). All rights reserved.</p>
          </div>
          <div className="col-span-full sm:col-span-4">
            <ul className="inline-flex flex-col gap-x-gutter">
              <li>
                <Link to="/privacy-policy" className="link text-navy-100! py-1 inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="link text-navy-100! py-1 inline-block">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="link text-navy-100! py-1 inline-block">
                  Cookies Policy
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-full sm:col-span-3">
            <p>Muscat, Sultanate of Oman</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
