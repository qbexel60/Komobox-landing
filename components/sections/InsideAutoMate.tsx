/* eslint-disable @next/next/no-img-element -- small local SVG logos in a static export */
import { Facebook, Instagram, Megaphone, MessageCircle, MessageSquareText, Smartphone, Truck } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { KTile } from '@/components/ui/Bits';
import Paused from '@/components/ui/Paused';
import SectionHead from '@/components/ui/SectionHead';
import VisitLink from '@/components/ui/VisitLink';

type Status = 'live' | 'soon' | 'later';

const ITEMS: {
  id: string;
  name: string;
  status: Status;
  statusLabel: string;
  text: string;
  logo?: { src: string; w: number; h: number };
  icon: ReactNode;
}[] = [
  {
    id: 'automate',
    name: 'AutoMate',
    status: 'live',
    statusLabel: 'Live',
    text: 'KomoBox lives inside AutoMate: one account, one sign-in, and your chats sit right next to your orders, customers and couriers.',
    logo: { src: '/brand/automate-logo-color-on-light.svg', w: 703, h: 152 },
    icon: <img src="/brand/automate-app-icon.svg" alt="" width={64} height={64} className="h-full w-full" />,
  },
  {
    id: 'komochat',
    name: 'KomoChat',
    status: 'soon',
    statusLabel: 'Launching soon',
    text: 'The AI salesman that answers customers in Bangla and Banglish, day and night, and hands chats to your team in KomoBox.',
    logo: { src: '/brand/komochat-logo-color-on-light.svg', w: 730, h: 152 },
    icon: <img src="/brand/komochat-app-icon.svg" alt="" width={64} height={64} className="h-full w-full" />,
  },
  {
    id: 'komovoice',
    name: 'KomoVoice',
    status: 'soon',
    statusLabel: 'Early access',
    text: 'The AI phone agent. It calls customers in Bangla to confirm cash-on-delivery orders and hands the call to your team when needed.',
    logo: { src: '/brand/komovoice-logo-color-on-light.svg', w: 825, h: 152 },
    icon: <img src="/brand/komovoice-app-icon.svg" alt="" width={64} height={64} className="h-full w-full" />,
  },
  {
    id: 'eastrak',
    name: 'Eastrak',
    status: 'soon',
    statusLabel: 'Early access',
    text: 'Server-side tracking for your ads. It sends your sales to Meta, Google and TikTok from your own server, so ad blockers stop losing them.',
    logo: { src: '/brand/eastrak-logo-color-on-light.svg', w: 551, h: 152 },
    icon: <img src="/brand/eastrak-app-icon.svg" alt="" width={64} height={64} className="h-full w-full" />,
  },
  {
    id: 'phone',
    name: 'KomoBox in the phone app',
    status: 'later',
    statusLabel: 'Coming',
    text: "KomoBox already works in your phone's browser. It is coming to the AutoMate phone app too.",
    icon: (
      <span className="grid h-full w-full place-items-center rounded-[28%] bg-white ring-1 ring-line">
        <Smartphone className="h-1/2 w-1/2 text-brand" />
      </span>
    ),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    status: 'later',
    statusLabel: 'Later',
    text: 'WhatsApp chats are planned for later, in the same inbox, with the same team and rules.',
    icon: (
      <span className="grid h-full w-full place-items-center rounded-[28%] bg-white ring-1 ring-line">
        <MessageCircle className="h-1/2 w-1/2 text-[#1f9d55]" />
      </span>
    ),
  },
];

const OUTER = [MessageCircle, Instagram, Facebook, Megaphone, MessageSquareText, Truck];

const STATUS: Record<Status, string> = {
  live: 'bg-ok-soft text-ok',
  soon: 'bg-[#eeedff] text-indigo',
  later: 'bg-canvas text-muted',
};

/** KomoBox in the middle of the shop: channels coming in, the rest of the Qbexel family beside it. */
export default function InsideAutoMate() {
  return (
    <section id="automate" aria-labelledby="automate-title" className="mx-auto max-w-[1200px] overflow-x-clip px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHead
        id="automate-title"
        title="Lives inside AutoMate"
        text="Chats come in from Facebook and Instagram, orders go out through AutoMate, and KomoChat joins the team soon. KomoVoice for phone calls and Eastrak for ad tracking are in early access: one Qbexel family."
      />

      <div className="mt-12 grid items-center gap-10 sm:mt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <Orbit />

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {ITEMS.map((p, i) => (
            <li key={p.id} className="card reveal group relative p-5 sm:p-6" style={{ ['--d' as string]: `${i * 0.06}s` }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {p.logo ? (
                  <h3>
                    <img src={p.logo.src} alt={p.name} width={p.logo.w} height={p.logo.h} className="h-[21px] w-auto" />
                  </h3>
                ) : (
                  <h3 className="flex items-center gap-1.5 text-[17px] font-bold tracking-tight text-ink">
                    <span aria-hidden className="h-[22px] w-[22px]">
                      {p.icon}
                    </span>
                    {p.name}
                  </h3>
                )}
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${STATUS[p.status]}`}>
                  {p.status === 'live' && <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#1f9d55]" />}
                  {p.statusLabel}
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-body">{p.text}</p>
              <VisitLink id={p.id} name={p.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The K in the middle; AutoMate, KomoChat, KomoVoice, Eastrak, the phone app and WhatsApp on the inner ring; channels and couriers outside. */
function Orbit() {
  const place = (deg: number, r: string): CSSProperties => ({
    transform: `rotate(${deg}deg) translateX(${r}) rotate(${-deg}deg)`,
  });
  return (
    <Paused aria-hidden className="reveal relative mx-auto aspect-square w-full max-w-[520px] [container-type:inline-size]">
      <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgb(140_132_255/0.2),rgb(140_132_255/0.06)_60%,transparent)]" />
      <div className="absolute inset-[5%] rounded-full border border-dashed border-brand-200" />
      <div className="absolute inset-[20%] rounded-full border border-brand-200" />

      {/* outer ring: where chats come from, and the couriers */}
      <div className="orbit-spin-slow absolute inset-0">
        {OUTER.map((Icon, i) => (
          <div key={i} className="absolute left-1/2 top-1/2 h-0 w-0" style={place((i / OUTER.length) * 360 + 18, '43.5cqw')}>
            <div className="orbit-spin-slow-rev absolute left-[-17px] top-[-17px] grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-[#5e5a86] shadow-[var(--shadow-soft)] ring-1 ring-line sm:left-[-21px] sm:top-[-21px] sm:h-[42px] sm:w-[42px]">
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </div>
          </div>
        ))}
      </div>

      {/* inner ring */}
      <div className="orbit-spin absolute inset-0">
        {ITEMS.map((p, i) => (
          <div key={p.id} className="absolute left-1/2 top-1/2 h-0 w-0" style={place((i * 360) / ITEMS.length - 45, '30cqw')}>
            <div className="orbit-spin-rev absolute left-[-22px] top-[-22px] h-11 w-11 sm:left-[-28px] sm:top-[-28px] sm:h-14 sm:w-14">
              <span className="block h-full w-full overflow-hidden rounded-[28%] shadow-[var(--shadow-float)]">{p.icon}</span>
              <span className="absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-ink shadow-[var(--shadow-soft)] sm:text-[11px]">
                {p.id === 'phone' ? 'Phone app' : p.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* KomoBox */}
      <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-[104px] sm:w-[104px]">
        <span className="ring-out absolute inset-0 rounded-[28%] border-2 border-brand-light/60" />
        <span className="ring-out absolute inset-0 rounded-[28%] border-2 border-brand-light/50 [animation-delay:-1.8s]" />
        <KTile shine className="relative h-full w-full shadow-[0_20px_40px_-12px_rgb(91_75_255/0.6),0_0_0_6px_#fff]" />
      </div>
    </Paused>
  );
}
