import { Mail, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import KSymbol from '@/components/ui/KSymbol';
import PillLink from '@/components/ui/PillLink';
import { EMAIL, PHONE_HREF, PHONE_LABEL, SIGN_IN_URL, SIGN_UP_URL, WHATSAPP_URL } from '@/lib/links';

const SETUP = ['Create your AutoMate account', 'Connect your Facebook Page and Instagram', 'Add your team and set your rules'];

/** The dark closing band, with KomoBox's purple horizon: start now, or talk to the team. */
export default function GetStarted() {
  return (
    <section id="get-started" aria-labelledby="cta-title" className="px-2 pt-24 sm:px-4 sm:pt-32">
      <div className="reveal relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-night px-5 py-14 sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* the purple horizon from KomoBox's cover, a little indigo from the top, a big faint K */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_118%,rgb(127_114_255/0.55)_0%,rgb(75_66_235/0.32)_40%,transparent_75%),radial-gradient(50%_60%_at_0%_0%,rgb(56_39_200/0.32),transparent_70%)]"
        />
        <KSymbol className="pointer-events-none absolute -right-14 -top-20 h-[380px] w-[380px] text-white/[0.04] sm:h-[460px] sm:w-[460px]" />

        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold text-white/85">
              <span aria-hidden className="h-2 w-2 rounded-full bg-gold" />
              Part of AutoMate
            </p>
            <h2 id="cta-title" className="h-section mt-5 text-white">
              Every chat answered. <br className="hidden sm:block" />
              Every order caught.
            </h2>
            <p className="mt-4 max-w-[480px] text-base leading-relaxed text-white/75 sm:text-lg">
              Bring your Messenger, Instagram and comments into one inbox, share them with your team, and turn more chats
              into orders.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <PillLink href={SIGN_UP_URL} variant="light" size="lg" className="justify-between">
                Create your account
              </PillLink>
              <PillLink href={SIGN_IN_URL} variant="outline-dark" size="lg" dot={false} className="justify-center">
                Sign in
              </PillLink>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white/65">Ready in a few minutes</h3>
              <ol className="mt-4 grid gap-3">
                {SETUP.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-[15px] font-medium text-white">
                    <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[12px] font-bold text-white">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t border-white/10 pt-7">
              <h3 className="text-sm font-semibold text-white/65">Talk to our team in Dhaka</h3>
              <ul className="mt-4 grid gap-2.5">
                <Contact href={WHATSAPP_URL} external icon={<MessageCircle className="h-4 w-4" />} label="WhatsApp" value="Chat with us" />
                <Contact href={PHONE_HREF} icon={<Phone className="h-4 w-4" />} label="Call" value={PHONE_LABEL} />
                <Contact href={`mailto:${EMAIL}`} icon={<Mail className="h-4 w-4" />} label="Email" value={EMAIL} />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-brand-light"
      >
        <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/30 text-brand-200">
          {icon}
        </span>
        <span className="text-sm text-white/65">{label}</span>
        <span className="ml-auto truncate text-[15px] font-semibold text-white">{value}</span>
      </a>
    </li>
  );
}
