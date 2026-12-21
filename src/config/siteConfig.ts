/**
 * SINGLE PLACE THE OWNER EDITS.
 * Replace every "TODO" value with real information. No secrets here — this file ships to the browser.
 */
export const SITE = {
  nameMr: 'नवनिर्माण अभ्यासिका',
  nameEn: 'Navnirman Abhyasika',
  tagline: 'Study • Learn • Grow',
  phoneDisplay: '+91 91851 56204',
  phoneTel: '+919185156204', // for tel: links
  whatsappNumber: '919185156204', // digits only, for wa.me
  whatsappDefaultMessage:
    'Namaskar! I would like to know more about Navnirman Abhyasika (seat availability, fees and timings).',
  email: 'navnirmanabhyasika01@gmail.com',
  city: 'Malegaon, Nashik, Maharashtra',
  /** Used when a branch has no real map link yet — always points to Shakha 2. */
  fallbackMapLink: 'https://maps.app.goo.gl/GKa629JTKFvChmiZ7',
  totalBranches: 3,
  branches: [
    {
      id: 'shakha-2',
      name: 'Shakha 2',
      address: 'Navnirman Abhyasika, Shakha 2, Malegaon, Dist. Nashik',
      mapEmbedUrl: 'https://www.google.com/maps?q=20.558226,74.5192723&z=18&output=embed',
      mapLinkUrl: 'https://maps.app.goo.gl/GKa629JTKFvChmiZ7',
      timings: 'Open 24/7',
    },
    {
      id: 'shakha-1',
      name: 'Shakha 1',
      address: 'बारा बंगला, समर्थ नर्सिंग होम शेजारी, 60 फुटी रोड, सोयगाव, मालेगाव',
      mapEmbedUrl: 'https://www.google.com/maps?q=Navnirman+Abhyasika+Bara+Bangla+Samarth+Nursing+Home+Soygaon+Malegaon&z=17&output=embed',
      mapLinkUrl: 'https://maps.app.goo.gl/6Yk3iTrP4Wivk5az8',
      timings: 'Open 24/7',
    },
    {
      id: 'shakha-3',
      name: 'Shakha 3',
      address: 'कॉलेज रोड, गिलानकर नगर, प्रयास हॉस्पिटल शेजारी, सोयगाव, मालेगाव',
      mapEmbedUrl: 'https://www.google.com/maps?q=HG57%2BPH7+Navnirman+abhyasika+shakha+no.3,+Soygaon,+Malegaon,+Maharashtra+423203&z=17&output=embed',
      mapLinkUrl: 'https://maps.app.goo.gl/DJQYheQvYXicDWwHA?g_st=ac',
      timings: 'Open 24/7',
    },
  ],
  /** Leave '' to hide an icon automatically. */
  social: { instagram: '', facebook: '', youtube: '' },
  /** Public site URL used for SEO tags (update after go-live). */
  /** Optional hero photo: put a file in /public (e.g. '/hero.jpg') and set it here. Empty = animated 3D scene. */
  heroImage: '/gallery/main-hall.jpg',
  siteUrl: 'https://navnirmanabhyasika.in',
};

export type Branch = (typeof SITE.branches)[number];
