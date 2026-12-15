/**
 * SINGLE PLACE THE OWNER EDITS.
 * Replace every "TODO" value with real information. No secrets here — this file ships to the browser.
 */
export const SITE = {
  nameMr: 'नवनिर्माण अभ्यासिका',
  nameEn: 'Navnirman Abhyasika',
  tagline: 'Study • Learn • Grow',
  phoneDisplay: '+91 93738 56204',
  phoneTel: '+919373856204', // for tel: links
  whatsappNumber: '919373856204', // digits only, for wa.me
  whatsappDefaultMessage:
    'Namaskar! I would like to know more about Navnirman Abhyasika (seat availability, fees and timings).',
  email: 'navnirmanabhyasika01@gmail.com',
  city: 'Malegaon, Nashik, Maharashtra',
  /** Used when a branch has no real map link yet. */
  fallbackMapLink:
    'https://www.google.com/maps/search/?api=1&query=Navnirman+Abhyasika+Malegaon+Nashik',
  branches: [
    {
      id: 'shakha-1',
      name: 'Shakha 1',
      address: 'TODO: full address of Shakha 1, Malegaon, Dist. Nashik',
      mapEmbedUrl: 'TODO_GOOGLE_MAPS_EMBED_URL_1',
      mapLinkUrl: 'TODO_GOOGLE_MAPS_SHARE_LINK_1',
      timings: '6:00 AM – 11:00 PM',
    },
    {
      id: 'shakha-2',
      name: 'Shakha 2',
      address: 'TODO: full address of Shakha 2, Malegaon, Dist. Nashik',
      mapEmbedUrl: 'https://www.google.com/maps?q=20.5577205,74.5204581&z=17&output=embed',
      mapLinkUrl: 'https://maps.app.goo.gl/b35s5dMbZiUeTAmV9',
      timings: '6:00 AM – 11:00 PM',
    },
  ],
  /** Leave '' to hide an icon automatically. */
  social: { instagram: '', facebook: '', youtube: '' },
  /** Public site URL used for SEO tags (update after go-live). */
  /** Optional hero photo: put a file in /public (e.g. '/hero.jpg') and set it here. Empty = animated 3D scene. */
  heroImage: '/hero.jpg',
  siteUrl: 'https://navnirman-abhyasika.vercel.app',
};

export type Branch = (typeof SITE.branches)[number];
