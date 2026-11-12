/* eslint-disable @next/next/no-img-element -- small local SVG logos in a static export */
import { Check } from 'lucide-react';
import HandoffVisual from '@/components/visuals/HandoffVisual';

const POINTS = [
  'Easy questions answered day and night, in Bangla and Banglish',
  'Harder ones handed to a person in KomoBox',
  'Take over from the AI in any chat, whenever you want',
];

/** KomoChat (launching soon) answers, and hands chats to the team in KomoBox when a person is needed. */
export default function WithKomoChat() {
  return (
    <section id="komochat" aria-labelledby="komochat-title" className="px-2 pt-24 sm:px-4 sm:pt-32">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] border border-white bg-[linear-gradient(160deg,#ffffff_0%,#f1efff_55%,#e8e5ff_100%)] px-4 py-12 shadow-[var(--shadow-card)] sm:rounded-[40px] sm:px-10 sm:py-16 lg:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(140_132_255/0.3),transparent)]"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-3">
              <img src="/brand/komochat-logo-color-on-light.svg" alt="KomoChat" width={730} height={152} className="h-6 w-auto" />
              <span className="rounded-full bg-[#eeedff] px-2.5 py-0.5 text-[12px] font-semibold text-indigo">Launching soon</span>
            </div>
            <h2 id="komochat-title" className="h-section mt-5 text-ink">
              KomoChat answers. <br className="hidden sm:block" />
              Your team takes over.
            </h2>
            <p className="lede mt-4 max-w-[520px]">
              KomoChat is our AI salesman. It replies to customers while you sleep, and when a customer needs a person, it
              hands the chat to your team in KomoBox, with the whole conversation.
            </p>
            <ul className="mt-6 grid gap-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
                  <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal mx-auto w-full max-w-[520px]" style={{ ['--d' as string]: '0.08s' }}>
            <HandoffVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
