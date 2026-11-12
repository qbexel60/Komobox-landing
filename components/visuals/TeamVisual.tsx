'use client';

import { Clock3, Hand, Timer } from 'lucide-react';
import { useRef } from 'react';
import { Face, type Channel } from '@/components/ui/Bits';
import { useOnScreen, useSteps } from '@/lib/hooks';

/*
 * The team stats panel (example data). In a short loop the waiting chats are
 * taken one by one by people who are available.
 */

const WAITING: { name: string; tone: number; channel: Channel; wait: string; taker: string; takerTone: number }[] = [
  { name: 'Rahim Uddin', tone: 1, channel: 'instagram', wait: '12 min', taker: 'Sumi', takerTone: 4 },
  { name: 'Jannat Ara', tone: 5, channel: 'messenger', wait: '6 min', taker: 'Nusrat', takerTone: 3 },
  { name: 'Karim Hossain', tone: 2, channel: 'fb-comment', wait: '2 min', taker: 'Sumi', takerTone: 4 },
];

const PEOPLE = [
  { name: 'Nusrat', tone: 3, on: true, chats: 42, median: '3 min' },
  { name: 'Sumi', tone: 4, on: true, chats: 27, median: '4 min' },
  { name: 'Rakib', tone: 1, on: false, chats: 31, median: '6 min' },
];

const BARS = [22, 38, 30, 54, 62, 48, 70, 84, 66, 52];

export default function TeamVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  const step = useSteps([1800, 1600, 1600, 3000], on);
  const taken = step; // 0..3 chats taken
  const waiting = WAITING.length - taken;

  return (
    <div ref={ref} aria-hidden data-paused={on ? 'false' : 'true'} className="card relative overflow-hidden p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-[15px] font-bold text-ink">Team stats</h3>
        <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
          Example
        </span>
        <div className="ml-auto flex gap-1 text-[11px] font-semibold">
          <span className="rounded-full bg-brand px-2.5 py-1 text-white">Today</span>
          <span className="rounded-full px-2.5 py-1 text-body">7 days</span>
          <span className="hidden rounded-full px-2.5 py-1 text-body min-[400px]:inline">30 days</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        <Tile icon={<Hand className="h-3.5 w-3.5" />} label="Waiting now" value={String(waiting)} sub={waiting ? `longest ${WAITING[taken].wait}` : 'all answered'} warm={waiting > 0} />
        <Tile icon={<Timer className="h-3.5 w-3.5" />} label="Median reply" value="4 min" sub="whole team" />
        <Tile icon={<Clock3 className="h-3.5 w-3.5" />} label="In 5 min" value="62%" sub="of first replies" />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-line p-3">
          <p className="text-[11px] font-bold text-ink">Waiting for a reply</p>
          <ul className="mt-2 space-y-1.5">
            {WAITING.map((w, i) => {
              const done = i < taken;
              return (
                <li key={w.name} className="flex items-center gap-2 rounded-xl bg-canvas px-2 py-1.5">
                  <Face name={w.name} tone={w.tone} size={24} channel={w.channel} />
                  <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold text-ink">{w.name}</span>
                  <span className="relative h-5 w-[88px] shrink-0 text-right text-[10.5px] font-semibold">
                    <span
                      className={`absolute inset-0 flex items-center justify-end text-warn transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                        done ? '-translate-y-2 opacity-0' : 'opacity-100'
                      }`}
                    >
                      {w.wait}
                    </span>
                    <span
                      className={`absolute inset-0 flex items-center justify-end gap-1 text-ok transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                        done ? 'opacity-100' : 'translate-y-2 opacity-0'
                      }`}
                    >
                      <Face name={w.taker} tone={w.takerTone} size={16} /> {w.taker}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border border-line p-3">
          <p className="flex items-center text-[11px] font-bold text-ink">
            Replies by hour <span className="ml-auto font-medium text-muted">Today</span>
          </p>
          <div className="mt-3 flex h-[64px] items-end gap-1.5">
            {BARS.map((h, i) => (
              <span key={i} className={`flex-1 rounded-t-[4px] ${i === BARS.length - 3 ? 'bg-brand' : 'bg-brand-200'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[9.5px] text-muted">
            <span>10 am</span>
            <span>2 pm</span>
            <span>7 pm</span>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 bg-canvas px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-muted sm:gap-x-8">
          <span>Person</span>
          <span className="text-right">Chats</span>
          <span className="w-[54px] text-right">Median</span>
        </div>
        {PEOPLE.map((p) => (
          <div key={p.name} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-t border-line px-3 py-2 sm:gap-x-8">
            <span className="flex items-center gap-2">
              <Face name={p.name} tone={p.tone} size={24} />
              <span className="text-[12px] font-semibold text-ink">{p.name}</span>
              <span
                className={`rounded-full px-1.5 py-[1px] text-[9.5px] font-semibold ${p.on ? 'bg-ok-soft text-ok' : 'bg-canvas text-muted'}`}
              >
                {p.on ? 'Available' : 'Away'}
              </span>
            </span>
            <span className="text-right text-[12px] font-semibold tabular-nums text-ink">{p.chats}</span>
            <span className="w-[54px] text-right text-[12px] tabular-nums text-body">{p.median}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tile({ icon, label, value, sub, warm = false }: { icon: React.ReactNode; label: string; value: string; sub: string; warm?: boolean }) {
  return (
    <div className={`rounded-2xl border p-2.5 sm:p-3 ${warm ? 'border-[#f6dcc2] bg-warn-soft/60' : 'border-line bg-white'}`}>
      <p className={`flex items-center gap-1 text-[10px] font-semibold sm:text-[11px] ${warm ? 'text-warn' : 'text-muted'}`}>
        {icon}
        <span className="truncate">{label}</span>
      </p>
      <p className="mt-1 text-[20px] font-bold tabular-nums tracking-tight text-ink sm:text-[24px]">{value}</p>
      <p className="truncate text-[10px] text-muted">{sub}</p>
    </div>
  );
}
