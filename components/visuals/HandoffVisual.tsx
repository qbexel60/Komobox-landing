'use client';

/* eslint-disable @next/next/no-img-element -- small local SVG logos in a static export */
import { ArrowDown, Check } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { Face, KTile } from '@/components/ui/Bits';
import { useOnScreen, useSteps } from '@/lib/hooks';

/*
 * KomoChat answers an easy question, then hands a harder one to the team in
 * KomoBox (example chat). Steps:
 *   0 customer asks the price · 1 KomoChat answers · 2 customer asks for a custom size
 *   3 KomoChat hands the chat to the team · 4 Nusrat takes it and answers
 */
export default function HandoffVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  const step = useSteps([1300, 1500, 1500, 1900, 4200], on);

  return (
    <div ref={ref} aria-hidden data-paused={on ? 'false' : 'true'} className="card relative overflow-hidden p-4 sm:p-5">
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        <Face name="Mim" tone={5} size={32} channel="messenger" />
        <div className="leading-tight">
          <p className="text-[13px] font-bold text-ink">Mim Chowdhury</p>
          <p className="text-[10.5px] text-muted">Messenger · 11:48 PM</p>
        </div>
        <span
          className={`ml-auto rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors duration-500 ${
            step >= 4 ? 'bg-brand-50 text-brand' : 'bg-[#eeedff] text-indigo'
          }`}
        >
          {step >= 4 ? 'With Nusrat' : 'KomoChat is replying'}
        </span>
      </div>

      <div className="flex min-h-[318px] flex-col gap-2.5 pt-3.5">
        <Line on={step >= 0}>
          <Bubble>Ei dress ta dam koto?</Bubble>
        </Line>
        <Line on={step >= 1}>
          <Bubble ai>
            <span lang="bn">৳</span>1,450 apu. Dhakar moddhe delivery <span lang="bn">৳</span>70, baire <span lang="bn">৳</span>130.
          </Bubble>
        </Line>
        <Line on={step >= 2}>
          <Bubble>Custom size e banano jabe? Amar measurement alada.</Bubble>
        </Line>
        <Line on={step >= 3}>
          <div className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-full border border-brand-200 bg-brand-50 py-1.5 pl-1.5 pr-3 text-[11px] font-semibold text-brand-deep">
            <img src="/brand/komochat-app-icon.svg" alt="" width={20} height={20} className="h-5 w-5 rounded-md" />
            Needs a person: handed to your team
            <ArrowDown className="h-3 w-3" />
            <KTile className="h-5 w-5" />
          </div>
        </Line>
        <Line on={step >= 4}>
          <Bubble staff>Ji apu, custom size hobe. Apnar measurement ta pathan, ami dekhe janachhi.</Bubble>
        </Line>
      </div>

      <p
        className={`mt-1 flex items-center justify-end gap-1.5 text-[10.5px] font-semibold text-ok transition-opacity duration-500 ${
          step >= 4 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Check className="h-3 w-3" strokeWidth={3} /> Whole chat kept, nothing to ask again
      </p>
    </div>
  );
}

function Line({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
        on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

function Bubble({ children, ai = false, staff = false }: { children: ReactNode; ai?: boolean; staff?: boolean }) {
  const shop = ai || staff;
  return (
    <div className={`flex items-end gap-2 ${shop ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[82%] flex-col ${shop ? 'items-end' : 'items-start'}`}>
        <p
          className={`px-3 py-2 text-[12px] leading-snug ${
            ai
              ? 'rounded-[14px] rounded-br-[5px] border border-brand-200 bg-[#eeedff] text-ink'
              : staff
                ? 'rounded-[14px] rounded-br-[5px] bg-brand text-white'
                : 'rounded-[14px] rounded-bl-[5px] bg-canvas text-ink'
          }`}
        >
          {children}
        </p>
        {shop && <span className="mt-1 text-[9.5px] font-semibold text-muted">{ai ? 'KomoChat (AI)' : 'Nusrat'}</span>}
      </div>
      {ai && <img src="/brand/komochat-app-icon.svg" alt="" width={22} height={22} className="mb-4 h-[22px] w-[22px] shrink-0 rounded-md" />}
      {staff && <Face name="Nusrat" tone={3} size={22} className="mb-4" />}
    </div>
  );
}
