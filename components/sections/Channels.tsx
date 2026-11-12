import { Facebook, Instagram, Megaphone, MessageCircle, MessageSquareText, Truck } from 'lucide-react';
import Paused from '@/components/ui/Paused';

/** What lands in KomoBox today (names only, no third-party logos). */
const ITEMS = [
  { icon: MessageCircle, label: 'Messenger' },
  { icon: Instagram, label: 'Instagram DMs' },
  { icon: Facebook, label: 'Facebook comments' },
  { icon: MessageSquareText, label: 'Instagram comments' },
  { icon: Megaphone, label: 'Comments on ads' },
  { icon: Truck, label: 'Steadfast' },
  { icon: Truck, label: 'Pathao' },
  { icon: Truck, label: 'RedX' },
];

export default function Channels() {
  return (
    <section aria-labelledby="channels-title" className="relative mx-auto max-w-[1200px] px-4 pt-16 sm:px-6 sm:pt-24">
      <h2 id="channels-title" className="reveal mx-auto max-w-[580px] text-center text-[15px] leading-relaxed text-body">
        <span className="font-semibold text-ink">Everything your customers send, in one place:</span> chats and comments
        from your Facebook Page and Instagram, with delivery records from the couriers you use.
      </h2>

      <Paused className="marquee reveal relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="marquee-track flex w-max items-center">
          {[...ITEMS, ...ITEMS].map(({ icon: Icon, label }, i) => (
            <li
              key={`${label}-${i}`}
              aria-hidden={i >= ITEMS.length}
              className="flex shrink-0 items-center gap-2.5 px-6 text-[17px] font-semibold tracking-tight text-[#6c6a90] sm:px-9 sm:text-[19px]"
            >
              <Icon className="h-5 w-5 text-[#8d8aae]" strokeWidth={2} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </Paused>
    </section>
  );
}
