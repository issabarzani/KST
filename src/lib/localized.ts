import { home } from 'virtual:content';
import type { Lang } from '@/lib/lang-context';
import type { L10n } from '@/lib/i18n';

/*
  Text that lives in src/content (home.json, portfolio.json) in one field per language.
  Turkish fields are optional: a client without nameTr / locationTr shows its English name.
*/

interface ClientLike {
  nameKu: string;
  nameEn: string;
  nameAr: string;
  nameTr?: string;
  location: string;
  locationEn: string;
  locationAr: string;
  locationTr?: string;
}

export const clientName = (p: ClientLike, lang: Lang): string =>
  lang === 'ku' ? p.nameKu : lang === 'ar' ? p.nameAr : lang === 'tr' ? p.nameTr || p.nameEn : p.nameEn;

export const clientLocation = (p: ClientLike, lang: Lang): string =>
  lang === 'ku' ? p.location : lang === 'ar' ? p.locationAr : lang === 'tr' ? p.locationTr || p.locationEn : p.locationEn;

/** Every name of a client, for search boxes */
export const clientNames = (p: ClientLike): string[] => [p.nameKu, p.nameEn, p.nameAr, p.nameTr ?? ''].filter(Boolean);

/** The office address; Turkish reuses the English one with the region name in Turkish */
export const address: L10n = {
  ku: home.contact.addressKu,
  en: home.contact.addressEn,
  ar: home.contact.addressAr,
  tr: home.contact.addressEn.replace('Kurdistan Region', 'Kürdistan Bölgesi'),
};
