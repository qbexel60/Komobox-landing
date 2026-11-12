import { Check } from 'lucide-react';
import { KTile } from '@/components/ui/Bits';
import PillLink from '@/components/ui/PillLink';
import HeroSmoke from '@/components/visuals/HeroSmoke';
import HeroStage from '@/components/visuals/HeroStage';
import { SIGN_IN_URL, SIGN_UP_URL } from '@/lib/links';

const POINTS = ['Part of AutoMate, one account', 'Connect your Page in a few clicks', 'Made by Qbexel in Dhaka'];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-28 sm:pt-36">
      {/* Soft wash at the top, then the moving lavender cloud behind the inbox (same shader as the KomoChat page) */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[linear-gradient(180deg,#f9f8ff_0%,#f6f5ff_60%,transparent)]" />
      <HeroSmoke className="absolute inset-x-0 top-[420px] h-[680px] [mask-image:linear-gradient(180deg,transparent_0%,#000_24%,#000_70%,transparent_100%)] sm:top-[470px] sm:h-[820px]" />

      {/* KomoBox's horizon: the purple glow rising from below, as in its app icon and cover */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[660px] h-[620px] w-[1500px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(91_75_255/0.3),rgb(140_132_255/0.16)_50%,transparent_100%)] sm:top-[760px]"
      />

      {/* Faint guide lines at the content edges, as on the KomoChat page */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1200px] -translate-x-1/2 xl:block">
        <span className="absolute inset-y-0 left-0 w-px bg-[linear-gradient(180deg,rgb(255_255_255/0.9),#fff_40%,#fff_85%,transparent)]" />
        <span className="absolute inset-y-0 right-0 w-px bg-[linear-gradient(180deg,rgb(255_255_255/0.9),#fff_40%,#fff_85%,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-4 text-center sm:px-6">
        <p className="hero-rise inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] shadow-[var(--shadow-soft)] sm:px-4 sm:text-sm">
          <span aria-hidden className="live-dot h-2 w-2 shrink-0 rounded-full bg-[#1f9d55]" />
          <span className="font-semibold text-ink">Team inbox</span>
          <span aria-hidden className="text-muted">·</span>
          <span className="text-body">Live inside AutoMate</span>
        </p>

        <h1 id="hero-title" className="h-display hero-rise mt-5 max-w-[15ch] text-ink sm:max-w-none" style={{ animationDelay: '0.06s' }}>
          Every chat and comment <br className="hidden sm:block" />
          in one{' '}
          <KTile shine inline className="mx-0.5 h-[1.1em] w-[1.1em] align-[-0.2em] shadow-[0_10px_24px_-6px_rgb(91_75_255/0.55),0_0_0_4px_#fff]" />{' '}
          inbox
        </h1>

        <p className="lede hero-rise mt-5 max-w-[640px] sm:text-lg" style={{ animationDelay: '0.12s' }}>
          KomoBox brings your Messenger and Instagram chats, and the comments on your posts and ads, into one inbox for
          your whole team. See who really takes delivery, and turn a chat into an order in one tap.
        </p>

        <div
          className="hero-rise mt-8 flex w-full flex-col items-center justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row"
          style={{ animationDelay: '0.18s' }}
        >
          <PillLink href={SIGN_UP_URL} size="lg" className="w-full justify-between min-[420px]:w-auto">
            Create your account
          </PillLink>
          <PillLink href={SIGN_IN_URL} size="lg" variant="ghost" dot={false} className="w-full justify-center min-[420px]:w-auto">
            Sign in
          </PillLink>
        </div>

        <ul
          className="hero-rise mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-body sm:text-sm"
          style={{ animationDelay: '0.24s' }}
        >
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <span aria-hidden className="grid h-4 w-4 place-items-center rounded-full bg-brand text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-rise relative z-10 mt-14 sm:mt-16" style={{ animationDelay: '0.3s' }}>
        <HeroStage />
      </div>
    </section>
  );
}
