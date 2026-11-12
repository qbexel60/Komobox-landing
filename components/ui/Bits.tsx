/* eslint-disable @next/next/no-img-element -- small local SVG logos in a static export */
import { Facebook, Instagram, MessageCircle, Megaphone } from 'lucide-react';
import KSymbol from '@/components/ui/KSymbol';

/*
 * Small pieces of KomoBox UI shared by the hero and the feature cards.
 * Everything they show is example data.
 */

export type Channel = 'messenger' | 'instagram' | 'fb-comment' | 'ig-comment' | 'ad-comment';

const CHANNEL: Record<Channel, { label: string; short: string; cls: string; Icon: typeof Facebook }> = {
  messenger: {
    label: 'Messenger',
    short: 'Messenger',
    cls: 'bg-[linear-gradient(135deg,#1f8bff,#7b4dff)] text-white',
    Icon: MessageCircle,
  },
  instagram: {
    label: 'Instagram',
    short: 'Instagram',
    cls: 'bg-[linear-gradient(135deg,#ff9a3c,#e1306c_55%,#9b36d6)] text-white',
    Icon: Instagram,
  },
  'fb-comment': { label: 'Facebook comment', short: 'Comment', cls: 'bg-[#1f5fe0] text-white', Icon: Facebook },
  'ig-comment': {
    label: 'Instagram comment',
    short: 'Comment',
    cls: 'bg-[linear-gradient(135deg,#ff9a3c,#e1306c_55%,#9b36d6)] text-white',
    Icon: Instagram,
  },
  'ad-comment': { label: 'Comment on your ad', short: 'Ad comment', cls: 'bg-[#1f5fe0] text-white', Icon: Megaphone },
};

/** A round channel mark (Messenger, Instagram, a comment). */
export function ChannelDot({ channel, size = 16, className = '' }: { channel: Channel; size?: number; className?: string }) {
  const c = CHANNEL[channel];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full ring-2 ring-white ${c.cls} ${className}`}
      style={{ width: size, height: size }}
    >
      <c.Icon style={{ width: size * 0.58, height: size * 0.58 }} strokeWidth={2.6} />
    </span>
  );
}

/** A small pill with the channel's name. */
export function ChannelTag({ channel, className = '' }: { channel: Channel; className?: string }) {
  const c = CHANNEL[channel];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-brand-50 px-1.5 py-[1px] text-[9.5px] font-semibold text-body ${className}`}>
      <c.Icon className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden />
      {c.short}
    </span>
  );
}

const FACES = [
  'bg-[linear-gradient(135deg,#ffb48a,#f7708f)]',
  'bg-[linear-gradient(135deg,#7dd3c0,#3b9ec9)]',
  'bg-[linear-gradient(135deg,#ffd36e,#f59e4b)]',
  'bg-[linear-gradient(135deg,#b6a8ff,#6b5cff)]',
  'bg-[linear-gradient(135deg,#9be29b,#3fa66a)]',
  'bg-[linear-gradient(135deg,#f9a8d4,#c05aa8)]',
];

/** A round initial for a customer or a staff member (drawn, no photos). */
export function Face({
  name,
  tone = 0,
  size = 32,
  channel,
  className = '',
}: {
  name: string;
  tone?: number;
  size?: number;
  channel?: Channel;
  className?: string;
}) {
  return (
    <span aria-hidden className={`relative inline-grid shrink-0 ${className}`} style={{ width: size, height: size }}>
      <span
        className={`grid h-full w-full place-items-center rounded-full font-bold text-white ${FACES[tone % FACES.length]}`}
        style={{ fontSize: Math.round(size * 0.4) }}
      >
        {name.charAt(0)}
      </span>
      {channel && <ChannelDot channel={channel} size={Math.max(12, Math.round(size * 0.44))} className="absolute -bottom-0.5 -right-1" />}
    </span>
  );
}

/** KomoBox's app tile: the K on Night with the purple glow from below (as in the app icon). */
export function KTile({ className = '', shine = false, inline = false }: { className?: string; shine?: boolean; inline?: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative ${inline ? 'inline-grid' : 'grid'} place-items-center overflow-hidden rounded-[28%] bg-[radial-gradient(90%_70%_at_50%_118%,#7f72ff_0%,#4b42eb_32%,rgb(44_41_186/0.35)_62%,transparent_80%),linear-gradient(180deg,#191c50_0%,#060b1e_58%,#0b0b34_100%)] ${className}`}
    >
      {shine && (
        <span className="shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.32),transparent)]" />
      )}
      <KSymbol className="relative h-[58%] w-[58%] text-white" />
    </span>
  );
}

/** AutoMate's app icon, for "order made in AutoMate" moments. */
export function AutoMateIcon({ className = '' }: { className?: string }) {
  return <img src="/brand/automate-app-icon.svg" alt="" width={64} height={64} className={`rounded-[28%] ${className}`} />;
}

/** One courier's delivery record as a thin bar. */
export function CourierBar({ name, done, total, on = true }: { name: string; done: number; total: number; on?: boolean }) {
  const pct = (done / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-[10.5px] font-semibold text-ink">
        <span>{name}</span>
        <span className="font-medium text-muted">
          {done} of {total}
        </span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-brand-50">
        <span
          className="block h-full origin-left rounded-full bg-ok transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
          style={{ width: `${pct}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
