import { ArrowUp } from 'lucide-react';
import type { Dictionary } from '@/content/types';
import { site } from '@/content/site';
import { LanguageLink } from './site-header';

export function SiteFooter({ dictionary: d }: { dictionary: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div><a className="wordmark footer-wordmark" href={d.path} aria-label={d.brand} translate="no">Akarin<span className="brand-period">.</span></a><p>{d.footer.description}</p></div>
          <a className="back-top" href="#top">{d.footer.backToTop}<ArrowUp size={16} aria-hidden="true" /></a>
        </div>
        <div className="footer-bottom">
          <p>© {site.year} {d.footer.copyright}</p>
          <div><a href={site.repositoryUrl} target="_blank" rel="noopener noreferrer" translate="no">GitHub <span aria-hidden="true">↗</span></a><span className="footer-divider" aria-hidden="true" /><span>{d.footer.language}</span><LanguageLink dictionary={d} /></div>
        </div>
      </div>
    </footer>
  );
}
