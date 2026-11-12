'use client';

import { Bookmark, Check, EyeOff, Heart, Reply, Search, Send, Sparkles, StickyNote, ThumbsUp, Truck } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { AutoMateIcon, ChannelDot, CourierBar, Face, type Channel } from '@/components/ui/Bits';
import { useOnScreen, useSteps } from '@/lib/hooks';

/*
 * The little live screens inside the feature cards. Each one is a short loop
 * that only runs while it is on screen; with reduced motion it shows its
 * finished state. All names and amounts are examples.
 */

function useLoop(durations: number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  const step = useSteps(durations, on);
  return { ref, step, on };
}

function Well({ innerRef, on, children, className = '' }: { innerRef: React.RefObject<HTMLDivElement | null>; on: boolean; children: ReactNode; className?: string }) {
  return (
    <div ref={innerRef} aria-hidden data-paused={on ? 'false' : 'true'} className={`well p-4 sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

const fade = (on: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
    on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
  }`;

/* ---------------- 1. Every chat in one list ---------------- */

type Row = { name: string; tone: number; channel: Channel; text: string; time: string };
const INCOMING: Row = { name: 'Jannat Ara', tone: 5, channel: 'instagram', text: 'Eta ki blue colour e paoa jabe?', time: 'now' };
const ROWS: Row[] = [
  { name: 'Tania Akter', tone: 0, channel: 'messenger', text: 'Apu, ei kurti ta L size e ache?', time: '2m' },
  { name: 'Sadia Islam', tone: 3, channel: 'ad-comment', text: 'Price koto? Inbox please', time: '5m' },
  { name: 'Rahim Uddin', tone: 1, channel: 'fb-comment', text: 'Delivery charge koto?', time: '9m' },
];
const ROW_H = 54;
const FILTERS = ['All', 'Messenger', 'Instagram', 'Comments'];

export function ListVisual() {
  const { ref, step, on } = useLoop([1400, 2600, 1800]);
  const arrived = step >= 1;
  return (
    <Well innerRef={ref} on={on} className="h-[236px]">
      <div className="mini overflow-hidden">
        <div className="flex gap-1 border-b border-line px-2.5 py-2 text-[10px] font-semibold">
          {FILTERS.map((f, i) => (
            <span key={f} className={`rounded-full px-2 py-0.5 ${i === 0 ? 'bg-brand text-white' : 'text-body'}`}>
              {f}
            </span>
          ))}
          <Search className="ml-auto h-3.5 w-3.5 self-center text-muted" />
        </div>
        <div className="relative h-[162px] overflow-hidden">
          <div
            className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${arrived ? 0 : -ROW_H}px)` }}
          >
            {[INCOMING, ...ROWS].map((r, i) => (
              <div
                key={r.name}
                className={`flex items-center gap-2.5 border-b border-line/70 px-3 ${i === 0 ? 'bg-brand-50/70' : ''}`}
                style={{ height: ROW_H }}
              >
                <Face name={r.name} tone={r.tone} size={28} channel={r.channel} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center text-[11px] font-bold text-ink">
                    {r.name}
                    <span className="ml-auto text-[9.5px] font-medium text-muted">{r.time}</span>
                  </p>
                  <p className="truncate text-[10.5px] text-muted">{r.text}</p>
                </div>
                {i === 0 && <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Well>
  );
}

/* ---------------- 2. Comments, even on ads ---------------- */

export function CommentVisual() {
  const { ref, step, on } = useLoop([1500, 1700, 3200]);
  return (
    <Well innerRef={ref} on={on} className="h-[236px]">
      <div className="mini p-3">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 shrink-0 rounded-lg bg-[linear-gradient(135deg,#ffd6e7,#c9c2ff_60%,#8c84ff)]" />
          <div className="min-w-0 leading-tight">
            <p className="text-[11px] font-bold text-ink">Your ad · Eid collection</p>
            <p className="flex items-center gap-1 text-[9.5px] text-muted">
              Sponsored · <ThumbsUp className="h-2.5 w-2.5" /> <Heart className="h-2.5 w-2.5" />
            </p>
          </div>
          <ChannelDot channel="ad-comment" size={18} className="ml-auto" />
        </div>
        <div className="mt-2.5 flex gap-2">
          <Face name="Sadia" tone={3} size={24} />
          <div className="min-w-0">
            <p className="rounded-xl rounded-tl-[4px] bg-canvas px-2.5 py-1.5 text-[11px] font-medium text-ink">Price koto? Inbox please</p>
            <div className="mt-1.5 flex flex-wrap gap-1 text-[9.5px] font-semibold">
              <span className="flex items-center gap-1 rounded-full border border-line px-1.5 py-0.5 text-ink">
                <Reply className="h-2.5 w-2.5" /> Reply
              </span>
              <span
                className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors duration-300 ${
                  step >= 1 ? 'bg-brand text-white' : 'border border-line text-ink'
                }`}
              >
                <Send className="h-2.5 w-2.5" /> Reply privately
              </span>
              <span className="flex items-center gap-1 rounded-full border border-line px-1.5 py-0.5 text-muted">
                <EyeOff className="h-2.5 w-2.5" /> Hide
              </span>
            </div>
          </div>
        </div>
        <div className={`ml-8 mt-2 flex gap-2 ${fade(step >= 2)}`}>
          <p className="flex items-center gap-1.5 rounded-xl bg-ok-soft px-2.5 py-1.5 text-[10.5px] font-semibold text-ok">
            <Check className="h-3 w-3" strokeWidth={3} /> Price sent to Sadia&apos;s inbox. A chat is open.
          </p>
        </div>
      </div>
    </Well>
  );
}

/* ---------------- 3. Delivery history ---------------- */

export function HistoryVisual() {
  const { ref, step, on } = useLoop([1300, 1400, 3600]);
  const shown = step >= 2;
  return (
    <Well innerRef={ref} on={on} className="h-[236px]">
      <div className="flex flex-col gap-2">
        <p className="self-start rounded-[12px] rounded-bl-[4px] bg-white px-3 py-1.5 text-[11px] text-ink shadow-[var(--shadow-soft)]">
          Ok nibo. Number <span className="rounded bg-brand-100 px-1 font-semibold text-brand-deep">01712-345678</span>
        </p>
        <div className="mini relative overflow-hidden p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
            <Truck className="h-3.5 w-3.5 text-brand" /> Delivery history
            <span className={`ml-auto text-[10px] font-semibold ${shown ? 'text-ok' : 'text-muted'}`}>
              {shown ? '9 of 10 delivered' : step === 1 ? 'Checking…' : 'Waiting for a number'}
            </span>
          </p>
          {step === 1 && (
            <span className="sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgb(140_132_255/0.22),transparent)]" />
          )}
          <div className="mt-2.5 space-y-2">
            <CourierBar name="Steadfast" done={4} total={4} on={shown} />
            <CourierBar name="Pathao" done={3} total={4} on={shown} />
            <CourierBar name="RedX" done={2} total={2} on={shown} />
          </div>
        </div>
      </div>
    </Well>
  );
}

/* ---------------- 4. Chat to order ---------------- */

const FIELDS = [
  ['Name', 'Tania Akter'],
  ['Phone', '01712-345678'],
  ['Address', 'House 8, Road 3, Dhanmondi'],
  ['Product', 'Kurti · L × 1'],
  ['COD', '৳1,220'],
];

export function OrderVisual() {
  const { ref, step, on } = useLoop([1300, 1300, 1800, 3400]);
  return (
    <Well innerRef={ref} on={on} className="sm:flex sm:h-[248px] sm:items-center">
      <div className="grid w-full items-center gap-3 sm:grid-cols-[1fr_auto_1.15fr]">
        <div className="flex flex-col gap-1.5">
          <p className="self-start rounded-[12px] rounded-bl-[4px] bg-white px-3 py-1.5 text-[11px] text-ink shadow-[var(--shadow-soft)]">
            Ok confirm. Friday er moddhe dien.
          </p>
          <p className="self-end rounded-[12px] rounded-br-[4px] bg-brand px-3 py-1.5 text-[11px] leading-snug text-white">
            ✅ Tania Akter, 01712-345678, House 8, Road 3, Dhanmondi. Kurti L ×1, COD 1,220
          </p>
          <p className={`self-end text-[10px] font-semibold text-brand transition-opacity duration-300 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
            <Sparkles className="mr-1 inline h-3 w-3" />
            AI is reading your ✅ reply
          </p>
        </div>

        <svg aria-hidden className="mx-auto hidden h-6 w-10 sm:block" viewBox="0 0 40 24" fill="none">
          <path className="dash-flow" d="M2 12 H 34" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" />
          <path d="M30 6 L 37 12 L 30 18" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="mini p-3">
          <div className="flex items-center gap-2">
            <AutoMateIcon className="h-6 w-6" />
            <p className="text-[11.5px] font-bold text-ink">New order</p>
            <span
              className={`ml-auto flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold transition-colors duration-300 ${
                step >= 3 ? 'bg-ok-soft text-ok' : 'bg-canvas text-muted'
              }`}
            >
              {step >= 3 ? (
                <>
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} /> Saved · 1042
                </>
              ) : (
                'Draft'
              )}
            </span>
          </div>
          <dl className="mt-2 space-y-1">
            {FIELDS.map(([k, v], i) => (
              <div key={k} className="flex items-center gap-2 text-[10.5px]">
                <dt className="w-[50px] shrink-0 text-muted">{k}</dt>
                <dd className="relative min-w-0 flex-1">
                  <span className="absolute inset-y-[3px] left-0 right-6 rounded-full bg-brand-50" />
                  <span
                    className="relative block truncate font-semibold text-ink transition-opacity duration-300"
                    style={{ opacity: step >= 2 ? 1 : 0, transitionDelay: step >= 2 ? `${i * 0.12}s` : '0s' }}
                  >
                    {k === 'COD' ? <span lang="bn">{v}</span> : v}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Well>
  );
}

/* ---------------- 5. Labels, saved replies, notes ---------------- */

const REPLIES = [
  ['/price', 'Dam and delivery charge'],
  ['/size', 'Size chart for kurti'],
  ['/advance', 'How to pay the advance'],
];
const LABELS = [
  { name: 'Paid advance', cls: 'bg-gold-soft text-gold-ink' },
  { name: 'Follow up', cls: 'bg-brand-50 text-brand' },
  { name: 'Return', cls: 'bg-warn-soft text-warn' },
  { name: 'New customer', cls: 'bg-ok-soft text-ok' },
];

export function ToolsVisual() {
  const { ref, step, on } = useLoop([1600, 1600, 1600]);
  return (
    <Well innerRef={ref} on={on} className="sm:flex sm:h-[248px] sm:items-center">
      <div className="grid w-full gap-3 sm:grid-cols-[1.2fr_1fr]">
        <div className="mini p-2.5">
          <p className="px-1 text-[10px] font-bold uppercase tracking-wide text-muted">Saved replies</p>
          <ul className="mt-1.5 space-y-0.5">
            {REPLIES.map(([k, v], i) => (
              <li
                key={k}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] transition-colors duration-300 ${
                  step === i ? 'bg-brand text-white' : 'text-ink'
                }`}
              >
                <span className={`font-mono text-[10.5px] font-semibold ${step === i ? 'text-white' : 'text-brand'}`}>{k}</span>
                <span className={`truncate ${step === i ? 'text-white/85' : 'text-muted'}`}>{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-1.5 rounded-full bg-canvas px-2.5 py-1.5 text-[10.5px] text-muted">
            <Bookmark className="h-3 w-3 text-brand" />
            <span className="font-mono font-semibold text-ink">{REPLIES[step % REPLIES.length][0]}</span>
            <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
              <Send className="h-2.5 w-2.5" />
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="mini p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted">Labels</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {LABELS.map((l) => (
                <span key={l.name} className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${l.cls}`}>
                  {l.name}
                </span>
              ))}
            </div>
          </div>
          <div className="mini p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted">Note for the team</p>
            <p className="mt-1.5 flex gap-1.5 text-[10.5px] leading-snug text-body">
              <StickyNote className="mt-px h-3 w-3 shrink-0 text-gold-ink" /> Paid ৳200 advance on bKash. Ship Friday. (Nusrat)
            </p>
          </div>
        </div>
      </div>
    </Well>
  );
}
