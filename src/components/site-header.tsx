'use client';

import Image from 'next/image';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Button } from './ui/basic/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/basic/dropdown-menu';
import type { MouseEvent } from 'react';
import type { Dictionary } from '@/content/types';
import { ThemeSwitcher } from './theme-switcher';

export function LanguageLink({ dictionary, className = '' }: { dictionary: Dictionary; className?: string }) {
  function preserveSection(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.href = `${dictionary.language.targetPath}${window.location.hash}`;
  }
  return <a className={className} href={dictionary.language.targetPath} hrefLang={dictionary.language.targetLang} aria-label={dictionary.language.label} onClick={preserveSection} onAuxClick={preserveSection}><span lang={dictionary.language.targetLang}>{dictionary.language.targetLabel}</span></a>;
}

export function SiteHeader({ dictionary: d, hasContact = false }: { dictionary: Dictionary; hasContact?: boolean }) {
  const links = [
    { href: '#work', label: d.navigation.work },
    { href: '#services', label: d.navigation.services },
    { href: '#about', label: d.navigation.about },
    ...(hasContact ? [{ href: '#contact', label: d.navigation.contact }] : []),
  ];
  return (
    <>
      <a className="skip-link" href="#main">{d.navigation.skip}</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href={d.path} aria-label={d.brand} translate="no"><Image className="brand-mark" src="/favicon.svg" alt="" width={24} height={24} unoptimized aria-hidden="true" />Akarin<span className="brand-period">.</span>{d.locale === 'zh-CN' && <span className="chinese-wordmark">灯凛科技</span>}</a>
          <nav className="desktop-navigation" aria-label={d.navigation.label}>
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <div className="header-controls">
            <LanguageLink dictionary={d} className="language-control" />
            <span className="control-divider" aria-hidden="true" />
            <ThemeSwitcher labels={d.theme} />
            <div className="mobile-navigation">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="icon-control" aria-label={d.navigation.menu}><Menu size={20} aria-hidden="true" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="site-menu" align="end">
                  {links.map((link) => <DropdownMenuItem key={link.href} asChild><a href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a></DropdownMenuItem>)}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>
      <noscript>
        <nav className="native-navigation container" aria-label={d.navigation.label}>
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
      </noscript>
    </>
  );
}
