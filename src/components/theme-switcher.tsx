'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { Button } from './ui/basic/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/basic/dropdown-menu';
import type { Dictionary } from '@/content/types';
import { useAppearance } from './theme-provider';
import type { Preference } from './theme-provider';

export function ThemeSwitcher({ labels }: { labels: Dictionary['theme'] }) {
  const { preference, select } = useAppearance();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="icon-control" aria-label={labels.label}>
          <Sun className="theme-light-icon" size={18} aria-hidden="true" />
          <Moon className="theme-dark-icon" size={18} aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="site-menu">
        <DropdownMenuRadioGroup value={preference} onValueChange={(value) => select(value as Preference)}>
          <DropdownMenuRadioItem value="light"><Sun size={16} aria-hidden="true" />{labels.light}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark"><Moon size={16} aria-hidden="true" />{labels.dark}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system"><Monitor size={16} aria-hidden="true" />{labels.system}</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
