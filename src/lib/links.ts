import { SITE } from '../config/siteConfig';

export const telHref = `tel:${SITE.phoneTel}`;
export const mailHref = `mailto:${SITE.email}`;

export function waLink(message: string = SITE.whatsappDefaultMessage, number: string = SITE.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function isTodo(url: string | undefined): boolean {
  return !url || url.trim().toUpperCase().startsWith('TODO');
}

export function directionsHref(mapLinkUrl: string): string {
  return isTodo(mapLinkUrl) ? SITE.fallbackMapLink : mapLinkUrl;
}
