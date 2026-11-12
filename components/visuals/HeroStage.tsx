'use client';

import { m, useScroll, useTransform } from 'motion/react';
import { Bookmark, Check, CheckCheck, EyeOff, Plus, Reply, Search, Send, Sparkles, StickyNote, Tag, Truck } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { AutoMateIcon, ChannelDot, ChannelTag, CourierBar, Face, KTile, type Channel } from '@/components/ui/Bits';
import { useMediaQuery, useOnScreen, usePrefersReducedMotion, useSteps } from '@/lib/hooks';

/*
 * The hero's story, one loop of about 14 seconds (example data):
 *   0  the inbox is calm; a customer is typing
 *   1  a Messenger chat and a comment on an ad come in at the top of the list
 *   2  the chat is handed to Nusrat by the shop's rules
 *   3  Nusrat answers with a saved reply
 *   4  the customer sends a phone number: her delivery history shows up
 *   5  Nusrat confirms with ✅
 *   6  AI reads the ✅ reply and the order is made in AutoMate
 * Wide screens show the KomoBox inbox (list, chat, customer) leaning back in
 * 3D, settling flat as you scroll, with cards around it. Phones show the chat
 * on its own with cards. Reduced motion: the finished picture, no loop, no tilt.
 */
const STEPS = [1300, 1800, 1600, 1700, 1900, 1500, 4400];
const REST = STEPS.length - 1;

const LABEL =
  'Example: a Messenger chat and a comment on an ad arrive in the KomoBox inbox. The chat is handed to Nusrat by the shop’s rules, she answers with a saved reply, the customer sends her phone number and her delivery history across Steadfast, Pathao and RedX shows up. Nusrat confirms with a ✅ reply and AI makes the order in AutoMate.';

export default function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, '0px');
  const step = useSteps(STEPS, onScreen, REST);
  const reduce = usePrefersReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const tilt = wide && !reduce;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.78', 'start 0.12'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={LABEL}
      data-paused={onScreen ? 'false' : 'true'}
      className="relative mx-auto max-w-[1180px] px-4 sm:px-6"
    >
      {/* ---------- Tablet and desktop ---------- */}
      <div className="relative hidden h-[600px] md:block lg:h-[620px]">
        <div className="absolute inset-x-0 top-0 lg:inset-x-[8%] xl:inset-x-[12%]">
          <m.div
            style={tilt ? { rotateX, scale, transformPerspective: 2200 } : undefined}
            className="origin-[50%_100%] motion-safe:[transform:perspective(2200px)_rotateX(16deg)_scale(0.94)]"
          >
            <InboxWindow step={step} />
          </m.div>
        </div>

        {/* Cards sit beside the window on wide screens, so the list and the chat stay readable. */}
        <Pop on={step >= 1} className="absolute left-[-5%] top-[96px] z-30 hidden xl:block min-[1400px]:left-[-8%]" delay={0} wait={0.5}>
          <CommentCard />
        </Pop>
        <Pop on={step >= 2} className="absolute right-[-5%] top-[30px] z-30 hidden xl:block min-[1400px]:right-[-8%]" delay={1.4}>
          <AssignCard />
        </Pop>
        <Pop on={step >= 4} className="absolute bottom-[64px] left-[-6px] z-30 lg:left-[-2%] xl:left-[-5%] min-[1400px]:left-[-8%]" delay={2.4} wait={0.2}>
          <HistoryCard />
        </Pop>
        <Pop on={step >= 6} className="absolute bottom-[16px] right-[-6px] z-30 lg:right-[-2%] xl:right-[-5%] min-[1400px]:right-[-8%]" delay={0.8} wait={0.5}>
          <OrderCard />
        </Pop>
      </div>

      {/* ---------- Phones ---------- */}
      {/* The chat on its own; the cards gather below it, so the messages stay readable. */}
      <div className="relative mx-auto h-[650px] max-w-[390px] md:hidden">
        <ChatPanel step={step} compact className="absolute inset-x-3 top-0 h-[470px] rounded-[26px] border border-white bg-white shadow-[0_40px_80px_-30px_rgb(30_22_110/0.5)]" />
        <Pop on={step >= 2} className="absolute right-[-4px] top-[-18px] z-20" delay={1.2}>
          <AssignCard compact />
        </Pop>
        <Pop on={step >= 4} className="absolute left-[-4px] top-[436px] z-20" delay={2.2} wait={0.2}>
          <HistoryCard compact />
        </Pop>
        <Pop on={step >= 6} className="absolute right-[-4px] top-[536px] z-20" delay={0.6} wait={0.5}>
          <OrderCard compact />
        </Pop>
      </div>

      <span className="absolute right-4 top-[-30px] rounded-full border border-line bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted sm:right-6">
        Example
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** A floating card that pops in when its moment comes, and bobs gently. */
function Pop({
  on,
  className,
  delay,
  wait = 0,
  children,
}: {
  on: boolean;
  className: string;
  delay: number;
  wait?: number;
  children: ReactNode;
}) {
  return (
    <div aria-hidden className={className}>
      <div className="float" style={{ animationDelay: `-${delay}s` }}>
        <div
          className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
            on ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-95 opacity-0'
          }`}
          style={{ transitionDelay: on ? `${wait}s` : '0s' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Something inside the window that fades up when its step comes. */
function Show({ on, children, className = '', wait = 0 }: { on: boolean; children: ReactNode; className?: string; wait?: number }) {
  return (
    <div
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
        on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      } ${className}`}
      style={{ transitionDelay: on ? `${wait}s` : '0s' }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The inbox window (tablet and desktop)                               */
/* ------------------------------------------------------------------ */

function InboxWindow({ step }: { step: number }) {
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-[24px] border border-white bg-white/95 shadow-[0_50px_100px_-40px_rgb(30_22_110/0.55),0_0_0_6px_rgb(255_255_255/0.55)]"
    >
      {/* top bar */}
      <div className="flex h-12 items-center gap-3 border-b border-line bg-white px-4">
        <KTile className="h-7 w-7" />
        <span className="text-[13px] font-bold text-ink">Inbox</span>
        <span className="ml-3 hidden h-7 w-[220px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3 text-[11px] text-muted lg:flex">
          <Search className="h-3 w-3" /> Search chats and comments
        </span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-1 text-[11px] font-semibold text-ok">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#1f9d55]" /> Available
        </span>
        <Face name="Nusrat" tone={3} size={26} />
      </div>

      <div className="flex h-[452px] lg:h-[470px]">
        <ChatList step={step} />
        <ChatPanel step={step} className="min-w-0 flex-1 border-r border-line" />
        <CustomerPanel step={step} />
      </div>
    </div>
  );
}

type Row = { name: string; tone: number; channel: Channel; text: string; time: string; who?: string; wait?: string; unread?: number; done?: boolean };

const NEW_ROWS: Row[] = [
  { name: 'Tania Akter', tone: 0, channel: 'messenger', text: 'Apu, ei kurti ta L size e ache?', time: 'now', unread: 1, wait: 'New' },
  { name: 'Sadia Islam', tone: 5, channel: 'ad-comment', text: 'Price koto? Inbox please', time: 'now', unread: 1, wait: 'New' },
];
const OLD_ROWS: Row[] = [
  { name: 'Rahim Uddin', tone: 1, channel: 'instagram', text: 'Delivery kobe pabo?', time: '9:14', who: 'Rakib', wait: '4 min' },
  { name: 'Nadia Akter', tone: 2, channel: 'messenger', text: 'Away: We will reply at 10 am.', time: '8:02', wait: 'Away reply sent' },
  { name: 'Karim Hossain', tone: 4, channel: 'fb-comment', text: 'Shop: Thank you, bhai!', time: 'Yest.', done: true },
  { name: 'Mitu Rahman', tone: 3, channel: 'messenger', text: 'Shop: Parcel ta aj pathano hoyeche.', time: 'Yest.', done: true },
];
const ROW_H = 66;

function ChatList({ step }: { step: number }) {
  const arrived = step >= 1;
  return (
    <div className="flex w-[244px] shrink-0 flex-col border-r border-line bg-[#fbfbff] lg:w-[268px]">
      <div className="flex gap-1 px-3 pb-2 pt-3 text-[10.5px] font-semibold">
        <span className="rounded-full bg-brand px-2.5 py-1 text-white">
          New <span className="tabular-nums">{arrived ? 2 : 0}</span>
        </span>
        <span className="rounded-full px-2.5 py-1 text-body">Mine {step >= 2 ? 1 : 0}</span>
        <span className="rounded-full px-2.5 py-1 text-body">Done</span>
        <span className="rounded-full px-2.5 py-1 text-body">All</span>
      </div>
      <div className="flex gap-1 px-3 pb-2 text-[9.5px] font-medium text-muted">
        <span className="rounded-md border border-line bg-white px-1.5 py-0.5">Channel: All</span>
        <span className="rounded-md border border-line bg-white px-1.5 py-0.5">Label: Any</span>
      </div>

      {/* The new rows wait above the visible list and slide everything down when they arrive (transform only). */}
      <div className="relative flex-1 overflow-hidden">
        <div
          className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateY(${arrived ? 0 : -ROW_H * NEW_ROWS.length}px)` }}
        >
          {NEW_ROWS.map((r, i) => (
            <ListRow key={r.name} row={r} selected={i === 0} assigned={i === 0 && step >= 2 ? 'Nusrat' : undefined} fresh />
          ))}
          {OLD_ROWS.map((r) => (
            <ListRow key={r.name} row={r} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ListRow({ row, selected = false, assigned, fresh = false }: { row: Row; selected?: boolean; assigned?: string; fresh?: boolean }) {
  const who = assigned ?? row.who;
  return (
    <div
      className={`relative flex gap-2.5 border-b border-line/70 px-3 py-2.5 ${selected ? 'bg-brand-50' : ''}`}
      style={{ height: ROW_H }}
    >
      {selected && <span className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-brand" />}
      <Face name={row.name} tone={row.tone} size={30} channel={row.channel} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className={`truncate text-[11.5px] ${row.done ? 'font-semibold text-body' : 'font-bold text-ink'}`}>{row.name}</span>
          <span className="ml-auto shrink-0 text-[9.5px] text-muted">{row.time}</span>
        </div>
        <p className={`mt-0.5 truncate text-[10.5px] ${fresh ? 'font-semibold text-ink' : 'text-muted'}`}>{row.text}</p>
        <div className="mt-1 flex items-center gap-1.5 text-[9px] font-semibold">
          {row.done ? (
            <span className="rounded-full bg-ok-soft px-1.5 py-[1px] text-ok">Done</span>
          ) : row.wait ? (
            <span className={`rounded-full px-1.5 py-[1px] ${fresh ? 'bg-gold-soft text-gold-ink' : 'bg-brand-50 text-muted'}`}>{row.wait}</span>
          ) : null}
          {who && <span className="ml-auto text-brand">{who}</span>}
          {row.unread && !who && (
            <span className="ml-auto grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] text-white">{row.unread}</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The open chat (used on its own on phones)                           */
/* ------------------------------------------------------------------ */

function ChatPanel({ step, className = '', compact = false }: { step: number; className?: string; compact?: boolean }) {
  return (
    <div aria-hidden className={`flex flex-col overflow-hidden ${className}`}>
      <div className={`flex items-center gap-2.5 border-b border-line bg-white ${compact ? 'px-4 py-3' : 'px-4 py-2.5'}`}>
        <Face name="Tania Akter" tone={0} size={compact ? 34 : 30} channel="messenger" />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[12.5px] font-bold text-ink">Tania Akter</p>
          <p className="mt-0.5 flex items-center gap-1.5">
            <ChannelTag channel="messenger" />
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#fdf1d8] px-1.5 py-[1px] text-[9.5px] font-semibold text-gold-ink">
              <Tag className="h-2.5 w-2.5" /> New customer
            </span>
          </p>
        </div>
        <span
          className={`ml-auto flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold transition-colors duration-500 ${
            step >= 2 ? 'border-brand-200 bg-brand-50 text-brand' : 'border-line text-muted'
          }`}
        >
          {step >= 2 ? (
            <>
              <Face name="Nusrat" tone={3} size={14} /> Nusrat
            </>
          ) : (
            'Not assigned'
          )}
        </span>
      </div>

      <div className="relative flex-1 bg-[#f7f6fe] px-3.5 pt-3">
        <p className="pb-2 text-center text-[9.5px] font-medium text-muted">Today 10:24 PM</p>
        <div className="flex flex-col gap-2">
          <Show on={step >= 1}>
            <Bubble>Apu, ei kurti ta L size e ache?</Bubble>
          </Show>
          <Show on={step >= 2}>
            <p className="flex items-center justify-center gap-1.5 text-[9.5px] font-medium text-muted">
              <span className="h-px w-6 bg-line" /> Given to Nusrat by your rules <span className="h-px w-6 bg-line" />
            </p>
          </Show>
          <Show on={step >= 3}>
            <Bubble shop note="Saved reply · Nusrat">
              Ji apu, L size ache. Dam <span lang="bn">৳</span>1,150, Dhakar moddhe delivery <span lang="bn">৳</span>70.
            </Bubble>
          </Show>
          <Show on={step >= 4}>
            <Bubble>
              Ok nibo. Number <span className="rounded bg-brand-100 px-1 font-semibold text-brand-deep">01712-345678</span>
            </Bubble>
          </Show>
          <Show on={step >= 5}>
            <Bubble shop note={step >= 6 ? 'AI made the order' : 'Nusrat'} ai={step >= 6}>
              ✅ Tania Akter, 01712-345678, House 8, Road 3, Dhanmondi. Kurti L ×1, COD <span lang="bn">৳</span>1,220
            </Bubble>
          </Show>
        </div>

        {/* typing dots while the customer writes */}
        <div
          className={`absolute bottom-3 left-3.5 flex items-center gap-1 rounded-full bg-white px-3 py-2 shadow-[var(--shadow-soft)] transition-opacity duration-300 ${
            step === 0 || step === 3 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" />
          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted [animation-delay:0.15s]" />
          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted [animation-delay:0.3s]" />
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-line bg-white px-3 py-2.5">
        <span className="flex h-8 flex-1 items-center gap-1.5 rounded-full bg-canvas px-3 text-[10.5px] text-muted">
          <Bookmark className="h-3 w-3 text-brand" /> Type a reply, or / for saved replies
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
          <Send className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

function Bubble({ children, shop = false, note, ai = false }: { children: ReactNode; shop?: boolean; note?: string; ai?: boolean }) {
  return (
    <div className={`flex flex-col ${shop ? 'items-end' : 'items-start'}`}>
      <p
        className={`max-w-[86%] px-3 py-2 text-[11.5px] leading-snug ${
          shop ? 'rounded-[14px] rounded-br-[5px] bg-brand text-white' : 'rounded-[14px] rounded-bl-[5px] bg-white text-ink shadow-[0_1px_2px_rgb(10_14_31/0.06)]'
        }`}
      >
        {children}
      </p>
      {note && (
        <span className={`mt-1 flex items-center gap-1 text-[9px] font-semibold ${ai ? 'text-brand' : 'text-muted'}`}>
          {ai ? <Sparkles className="h-2.5 w-2.5" /> : <CheckCheck className="h-2.5 w-2.5" />}
          {note}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The customer panel (wide screens)                                   */
/* ------------------------------------------------------------------ */

function CustomerPanel({ step }: { step: number }) {
  const hasPhone = step >= 4;
  const ordered = step >= 6;
  return (
    <div className="hidden w-[228px] shrink-0 flex-col gap-3 bg-white p-4 lg:flex">
      <div className="flex flex-col items-center text-center">
        <Face name="Tania Akter" tone={0} size={44} />
        <p className="mt-2 text-[12.5px] font-bold text-ink">Tania Akter</p>
        <p className="text-[10px] text-muted">Messenger · your Page</p>
        <p
          className={`mt-1.5 rounded-full px-2 py-0.5 text-[10.5px] font-semibold tabular-nums transition-colors duration-500 ${
            hasPhone ? 'bg-brand-50 text-brand-deep' : 'bg-canvas text-muted'
          }`}
        >
          {hasPhone ? '01712-345678' : 'No phone yet'}
        </p>
      </div>

      <div className="rounded-xl border border-line p-2.5">
        <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-ink">
          <Truck className="h-3 w-3 text-brand" /> Delivery history
        </p>
        <p className={`mt-1 text-[10px] transition-colors duration-500 ${hasPhone ? 'font-semibold text-ok' : 'text-muted'}`}>
          {hasPhone ? '9 of 10 parcels delivered' : 'Shows when she sends a number'}
        </p>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-wide text-muted">Labels</p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          <span className="rounded-full bg-[#fdf1d8] px-2 py-0.5 text-[10px] font-semibold text-gold-ink">New customer</span>
          <span className="flex items-center gap-0.5 rounded-full border border-dashed border-line px-1.5 py-0.5 text-[10px] text-muted">
            <Plus className="h-2.5 w-2.5" /> Label
          </span>
        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-wide text-muted">Notes</p>
        <p className="mt-1.5 flex gap-1.5 rounded-lg bg-[#fffaf0] p-2 text-[10px] leading-snug text-body">
          <StickyNote className="mt-px h-3 w-3 shrink-0 text-gold-ink" /> Wants it before Friday (Nusrat)
        </p>
      </div>

      <div className="mt-auto">
        {ordered ? (
          <p className="flex items-center justify-center gap-1.5 rounded-full bg-ok-soft py-2 text-[11px] font-bold text-ok">
            <Check className="h-3.5 w-3.5" strokeWidth={3} /> Order 1042 in AutoMate
          </p>
        ) : (
          <p className="flex items-center justify-center gap-1.5 rounded-full bg-brand py-2 text-[11px] font-bold text-white">
            <Plus className="h-3.5 w-3.5" strokeWidth={3} /> Create order
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Floating cards                                                      */
/* ------------------------------------------------------------------ */

function CommentCard() {
  return (
    <div className="mini w-[236px] p-3">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
        <ChannelDot channel="ad-comment" size={16} /> Comment on your ad
      </p>
      <div className="mt-2 flex gap-2">
        <Face name="Sadia" tone={5} size={26} />
        <p className="rounded-xl rounded-tl-[4px] bg-canvas px-2.5 py-1.5 text-[11.5px] font-medium text-ink">Price koto? Inbox please</p>
      </div>
      <div className="mt-2.5 flex gap-1 text-[10px] font-semibold">
        <span className="flex items-center gap-1 rounded-full border border-line px-2 py-1 text-ink">
          <Reply className="h-3 w-3" /> Reply
        </span>
        <span className="flex items-center gap-1 rounded-full bg-brand px-2 py-1 text-white">
          <Send className="h-3 w-3" /> Reply privately
        </span>
        <span className="flex items-center gap-1 rounded-full border border-line px-2 py-1 text-muted">
          <EyeOff className="h-3 w-3" /> Hide
        </span>
      </div>
    </div>
  );
}

function AssignCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mini ${compact ? 'w-[186px] p-2.5' : 'w-[222px] p-3'}`}>
      <p className="text-[10.5px] font-semibold text-muted">Given out by your rules</p>
      <div className="mt-2 flex items-center gap-2">
        <Face name="Nusrat" tone={3} size={compact ? 28 : 32} />
        <div className="min-w-0 leading-tight">
          <p className="text-[12px] font-bold text-ink">Nusrat</p>
          <p className="flex items-center gap-1 text-[10px] font-semibold text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1f9d55]" /> Available
          </p>
        </div>
        <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-ok-soft text-ok">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      </div>
      {!compact && (
        <div className="mt-2 flex items-center gap-2 border-t border-line pt-2 opacity-70">
          <Face name="Rakib" tone={1} size={22} />
          <p className="text-[10.5px] font-semibold text-body">Rakib</p>
          <span className="ml-auto rounded-full bg-canvas px-1.5 py-[1px] text-[9.5px] font-semibold text-muted">Away</span>
        </div>
      )}
    </div>
  );
}

function HistoryCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mini ${compact ? 'w-[206px] p-3' : 'w-[238px] p-3.5'}`}>
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
        <Truck className="h-3.5 w-3.5 text-brand" /> Delivery history · 01712-345678
      </p>
      <div className="mt-2 flex items-center gap-3">
        <Ring pct={90} size={compact ? 50 : 56} />
        <p className="text-[11px] leading-snug text-body">
          <span className="block text-[13px] font-bold text-ink">9 of 10</span>
          parcels delivered
        </p>
      </div>
      {!compact && (
        <div className="mt-2.5 space-y-2">
          <CourierBar name="Steadfast" done={4} total={4} />
          <CourierBar name="Pathao" done={3} total={4} />
          <CourierBar name="RedX" done={2} total={2} />
        </div>
      )}
    </div>
  );
}

function OrderCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mini border-ok/30 ${compact ? 'w-[214px] p-3' : 'w-[248px] p-3.5'}`}>
      <div className="flex items-center gap-2.5">
        <AutoMateIcon className="h-8 w-8 shrink-0" />
        <div className="min-w-0 leading-tight">
          <p className="text-[12px] font-bold text-ink">Order made in AutoMate</p>
          <p className="text-[10.5px] text-muted">Order 1042 · Kurti L ×1</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg bg-canvas px-2.5 py-1.5 text-[10.5px]">
        <span className="flex items-center gap-1 whitespace-nowrap font-semibold text-brand">
          <Sparkles className="h-3 w-3" /> {compact ? 'Made by AI' : 'From your ✅ reply'}
        </span>
        <span className="whitespace-nowrap font-bold text-ink">
          COD <span lang="bn">৳</span>1,220
        </span>
      </div>
    </div>
  );
}

function Ring({ pct, size }: { pct: number; size: number }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#e7f6ec" strokeWidth="3.5" />
        <circle cx="18" cy="18" r={r} fill="none" stroke="#1f9d55" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${(pct / 100) * c} ${c}`} />
      </svg>
      <span className="text-[12px] font-bold text-ink">{pct}%</span>
    </span>
  );
}
