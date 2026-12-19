/**
 * Events data. The three entries below are SAMPLES — replace with real events.
 * date format: YYYY-MM-DD, time: HH:mm (24h, IST). Put posters in /public/events/.
 */
export interface EventItem {
  id: string;
  titleMr: string;
  titleEn: string;
  date: string;
  time: string;
  venue: string;
  descriptionMr: string;
  descriptionEn: string;
  image: string;
  registrationOpen: boolean;
  sample?: boolean;
}

export const EVENTS: EventItem[] = [
  {
    id: 'sample-mpsc-seminar',
    titleMr: 'मोफत MPSC मार्गदर्शन सेमिनार (नमुना)',
    titleEn: 'Free MPSC Guidance Seminar (sample)',
    date: '2027-02-14',
    time: '10:00',
    venue: 'Navnirman Abhyasika, Malegaon (TODO: venue)',
    descriptionMr: 'MPSC परीक्षेची रणनीती, अभ्यासक्रम आणि वेळापत्रक यावर तज्ज्ञांचे मार्गदर्शन.',
    descriptionEn: 'Expert guidance on MPSC strategy, syllabus and a smart study timetable.',
    image: '/events/event-1.svg',
    registrationOpen: true,
    sample: true,
  },
  {
    id: 'sample-mock-test',
    titleMr: 'राज्यस्तरीय मॉक टेस्ट (नमुना)',
    titleEn: 'Open Mock Test Day (sample)',
    date: '2027-03-07',
    time: '09:00',
    venue: 'Navnirman Abhyasika, Malegaon (TODO: venue)',
    descriptionMr: 'प्रत्यक्ष परीक्षेसारखी मॉक टेस्ट आणि त्वरित निकाल विश्लेषण.',
    descriptionEn: 'A real exam-like mock test with instant result analysis.',
    image: '/events/event-2.svg',
    registrationOpen: false,
    sample: true,
  },
  {
    id: 'sample-felicitation',
    titleMr: 'यशस्वी विद्यार्थी सत्कार समारंभ (नमुना)',
    titleEn: 'Achievers Felicitation Ceremony (sample)',
    date: '2026-09-20',
    time: '17:00',
    venue: 'Navnirman Abhyasika, Malegaon (TODO: venue)',
    descriptionMr: 'यश मिळवलेल्या विद्यार्थ्यांचा सत्कार आणि प्रेरणादायी भाषणे.',
    descriptionEn: 'Felicitating our achievers with motivational talks.',
    image: '/events/event-3.svg',
    registrationOpen: false,
    sample: true,
  },
];

export const PAST_EVENT_PHOTOS: { src: string; alt: string }[] = [
  { src: '/gallery/reception.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Reception & Office' },
  { src: '/gallery/main-hall.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Main Study Hall' },
  { src: '/gallery/girls-hall.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Separate Girls Hall' },
];

/** Event is "past" when its date is before today (IST-agnostic, date only). */
export function eventStart(e: EventItem): Date {
  return new Date(`${e.date}T${e.time}:00+05:30`);
}
export function isPast(e: EventItem, now = new Date()): boolean {
  return eventStart(e).getTime() < now.getTime();
}
export function eventStatus(e: EventItem): 'completed' | 'open' | 'upcoming' {
  if (isPast(e)) return 'completed';
  return e.registrationOpen ? 'open' : 'upcoming';
}
