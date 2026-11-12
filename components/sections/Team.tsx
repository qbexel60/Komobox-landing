import { BarChart3, Clock3, ShieldCheck, Shuffle, type LucideIcon } from 'lucide-react';
import TeamVisual from '@/components/visuals/TeamVisual';

const POINTS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Shuffle,
    title: 'Rules for who gets what',
    text: 'New chats are handed out by your rules, so every chat has one clear owner. Take a chat yourself or hand it to someone else.',
  },
  {
    icon: Clock3,
    title: 'Away status and business hours',
    text: 'Staff switch to Away and stop getting new chats. Outside your hours, customers get your away message and the chat waits for the morning.',
  },
  {
    icon: BarChart3,
    title: 'Team stats',
    text: 'See how fast your team answers, who handled what, and which chats are still waiting for a reply.',
  },
  {
    icon: ShieldCheck,
    title: 'Each role sees its part',
    text: 'Every person sees and does only what their role in AutoMate allows.',
  },
];

/** Built for a team: assignment, away and hours, stats, roles. */
export default function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="mx-auto max-w-[1200px] px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="reveal order-2 min-w-0 lg:order-1">
          <TeamVisual />
        </div>

        <div className="order-1 lg:order-2">
          <div className="reveal">
            <h2 id="team-title" className="h-section text-ink">
              Made for a team, <br className="hidden sm:block" />
              not one busy phone
            </h2>
            <p className="lede mt-4">
              When five people share one Page inbox, chats get missed and customers get two answers. KomoBox gives every
              chat an owner and shows you who is keeping up.
            </p>
          </div>
          <ul className="mt-8 grid gap-5">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="reveal flex gap-4" style={{ ['--d' as string]: `${i * 0.06}s` }}>
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-brand shadow-[var(--shadow-soft)] ring-1 ring-brand-100">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h3 className="text-[17px] font-bold tracking-tight text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-body">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
