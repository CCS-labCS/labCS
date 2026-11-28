import { pt } from './pt';
import { en } from './en';

export type Locale = 'pt' | 'en';
export type PageKey = 'home' | 'members' | 'projects' | 'publications';

const dictionaries = { pt, en } as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

const routeMap: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home: '',
    members: 'membros/',
    projects: 'projetos/',
    publications: 'publicacoes/',
  },
  en: {
    home: 'en/',
    members: 'en/members/',
    projects: 'en/projects/',
    publications: 'en/publications/',
  },
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function getLocalizedPath(locale: Locale, page: PageKey): string {
  return withBase(routeMap[locale][page]);
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}
