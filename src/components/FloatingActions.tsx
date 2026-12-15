import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { telHref, waLink } from '../lib/links';

/** Bottom-right floating call / WhatsApp. On mobile it sits above the sticky bar. */
export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-4 z-40 hidden flex-col gap-3 md:flex" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={telHref} aria-label="Call Navnirman Abhyasika" className="flex h-14 w-14 animate-pulse-ring-blue items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:scale-105">
        <Phone size={24} aria-hidden="true" />
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-14 w-14 animate-pulse-ring items-center justify-center rounded-full bg-leaf text-white shadow-lg transition hover:scale-105">
        <WhatsAppIcon width={28} height={28} />
      </a>
    </div>
  );
}
