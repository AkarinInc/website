import Image from 'next/image';
import { ArrowDown, ArrowUpRight, FlaskConical, GraduationCap, Map, MessagesSquare } from 'lucide-react';
import type { Dictionary } from '@/content/types';
import { site } from '@/content/site';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { Button } from './ui/basic/button';

const featureIcons = [Map, MessagesSquare, FlaskConical, GraduationCap];

export function LandingPage({ dictionary: d }: { dictionary: Dictionary }) {
  return (
    <>
      <SiteHeader dictionary={d} hasContact={Boolean(site.email)} />
      <main id="main" tabIndex={-1}>
        <section className="hero container" aria-labelledby="hero-heading">
          <h1 id="hero-heading">{d.hero.lines.map((line) => <span key={line}>{line}</span>)}</h1>
          <div className="hero-note">
            <p className="hero-description">{d.hero.description}</p>
            <div className="hero-actions">
              <Button asChild variant="primary" className="primary-action hero-work-link">
                <a href="#work">{d.hero.action}<ArrowDown size={17} aria-hidden="true" /></a>
              </Button>
              <a className="text-link" href="#about">{d.hero.secondary}</a>
            </div>
          </div>
        </section>

        <section className="work-section container" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">{d.project.heading}</h2>
            <span className="project-license">{d.project.openSource}</span>
          </div>
          <article aria-labelledby="project-name">
            <div className="project-stage">
              <picture className="project-backdrop">
                <source media="(max-width: 639px)" type="image/avif" srcSet="/images/night-trails-tall.avif" />
                <source media="(max-width: 639px)" type="image/webp" srcSet="/images/night-trails-tall.webp" />
                <source type="image/avif" srcSet="/images/night-trails-wide.avif" />
                <Image src="/images/night-trails-wide.webp" alt="" width={1600} height={800} loading="eager" />
              </picture>
              <div className="project-mark">
                <h3 id="project-name">{d.project.name}</h3>
                <span translate="no">{d.project.secondaryName}</span>
              </div>
              <div className="project-focus">
                <p>{d.project.category}</p>
                <ul className="feature-list">
                  {d.project.features.map((feature, index) => {
                    const Icon = featureIcons[index];
                    return <li key={feature}><Icon size={20} strokeWidth={1.5} aria-hidden="true" />{feature}</li>;
                  })}
                </ul>
              </div>
              <p className="project-tagline">{d.project.tagline}</p>
            </div>
            <div className="project-details">
              <div className="project-copy">
                <p className="body-copy">{d.project.description}</p>
                <p className="project-credit">{d.project.owner}</p>
              </div>
              <div className="project-actions">
                <Button asChild variant="outline" className="project-visit">
                  <a href={site.projectUrl} target="_blank" rel="noopener noreferrer">{d.project.website}<ArrowUpRight size={18} aria-hidden="true" /></a>
                </Button>
                <a className="text-link" href={site.repositoryUrl} target="_blank" rel="noopener noreferrer">{d.project.source}</a>
              </div>
            </div>
            <a className="photo-credit" href={site.photoUrl} target="_blank" rel="noopener noreferrer">{d.project.photoCredit}</a>
          </article>
        </section>

        <section className="services-section section-space container" id="services" aria-labelledby="services-heading">
          <div className="services-intro">
            <h2 id="services-heading">{d.services.heading}</h2>
            <p className="body-copy">{d.services.description}</p>
          </div>
          <div className="services-list">
            {d.services.items.map((service) => (
              <article className="service-item" key={service.title}>
                <h3>{service.title}</h3>
                <p className="body-copy">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section container" id="about" aria-labelledby="about-heading">
          <div className="about-layout">
            <h2 id="about-heading">{d.about.heading}</h2>
            <div className="about-copy">
              <p>{d.about.description}</p>
              <dl className="company-facts">
                <div><dt>{d.about.legalLabel}</dt><dd translate="no">{d.about.legalValue}</dd></div>
                <div><dt>{d.about.locationLabel}</dt><dd>{d.about.locationValue}</dd></div>
                <div><dt>{d.about.focusLabel}</dt><dd>{d.about.focusValue}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {site.email && (
          <section className="contact-section section-space container" id="contact" aria-labelledby="contact-heading">
            <div><h2 id="contact-heading">{d.contact.heading}</h2><p className="body-copy">{d.contact.description}</p></div>
            <div className="contact-action">
              <a className="contact-email" href={`mailto:${encodeURIComponent(site.email).replace('%40', '@')}`}>{site.email}<ArrowUpRight size={24} aria-hidden="true" /></a>
              <span>{d.contact.action}</span>
            </div>
          </section>
        )}
      </main>
      <SiteFooter dictionary={d} />
    </>
  );
}
