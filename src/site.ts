// The pages of the site and the navigation bar.
// To add a page: create an HTML file like research.html (copy one and change data-page),
// add it to the `pages` list in vite.config.ts and in scripts/prerender.mjs, add a component in
// src/pages/, register it in src/pages.ts, and add a link here.

export type PageKey =
  | 'home'
  | 'about'
  | 'research'
  | 'results'
  | 'publications'
  | 'teaching'
  | 'cv'
  | 'contact'
  | 'notfound';

export interface NavLink {
  key: PageKey;
  label: string;
  href: string;
}

export const HOME_HREF = './';

export const NAV: NavLink[] = [
  { key: 'home', label: 'Home', href: HOME_HREF },
  { key: 'about', label: 'About', href: 'about.html' },
  { key: 'research', label: 'Research', href: 'research.html' },
  { key: 'results', label: 'Results', href: 'results.html' },
  { key: 'publications', label: 'Publications', href: 'publications.html' },
  { key: 'teaching', label: 'Teaching', href: 'teaching.html' },
  { key: 'cv', label: 'CV', href: 'cv.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
];
