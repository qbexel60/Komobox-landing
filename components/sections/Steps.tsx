import { Check, Clock3, Instagram, MessageCircle, Plus, Shield, Sparkles } from 'lucide-react';
import { AutoMateIcon, Face, KTile } from '@/components/ui/Bits';
import Paused from '@/components/ui/Paused';
import SectionHead from '@/components/ui/SectionHead';

const STEPS = [
  {
    title: 'Connect your Page',
    text: 'From AutoMate, connect your Facebook Page and Instagram account in a few clicks. New chats and comments start coming into KomoBox.',
    art: <ArtConnect />,
  },
  {
    title: 'Bring in your team',
    text: 'Give each person a role, choose who gets which chats, and set your business hours and away message.',
    art: <ArtTeam />,
  },
  {
    title: 'Reply and sell',
    text: 'Answer every chat and comment from one place, check the customer before you ship, and make the order in one tap.',
    art: <ArtSell />,
  },
];

/** "How it works": three steps with small pictures joined by dotted lines. */
export default function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto max-w-[1200px] px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHead
        id="how-title"
        title="Up and running in three steps"
        text="No new app to learn and no new account. KomoBox opens inside AutoMate, next to your orders."
      />

      <Paused as="ol" className="relative mt-14 grid gap-12 sm:mt-16 lg:grid-cols-3 lg:gap-8">
        {/* dotted lines between the pictures (wide screens) */}
        <svg
          aria-hidden
          className="pointer-events-none absolute left-[22%] right-[22%] top-[88px] hidden h-10 lg:block"
          viewBox="0 0 600 40"
          preserveAspectRatio="none"
          fill="none"
        >
          <path className="dash-flow" d="M20 20 C 70 2, 110 38, 160 20" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path className="dash-flow" d="M440 20 C 490 2, 530 38, 580 20" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        {STEPS.map((s, i) => (
          <li key={s.title} className="reveal relative flex flex-col items-center text-center" style={{ ['--d' as string]: `${i * 0.1}s` }}>
            <div className="relative grid h-[196px] w-full max-w-[300px] place-items-center">
              <span
                aria-hidden
                className="absolute inset-x-6 inset-y-2 rounded-full bg-[radial-gradient(closest-side,rgb(140_132_255/0.26),rgb(140_132_255/0.07)_60%,transparent)]"
              />
              {s.art}
            </div>
            <span className="mt-5 grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{s.title}</h3>
            <p className="mt-2 max-w-[340px] text-[15px] leading-relaxed text-body">{s.text}</p>
            {i < STEPS.length - 1 && (
              <svg aria-hidden className="mt-8 h-10 w-4 lg:hidden" viewBox="0 0 16 40" fill="none">
                <path className="dash-flow" d="M8 2 V 38" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </li>
        ))}
      </Paused>
    </section>
  );
}

/* ---------------- Small pictures (example data) ---------------- */

/** Messenger and Instagram feeding into the K. */
function ArtConnect() {
  return (
    <div aria-hidden className="relative h-[170px] w-[250px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 250 170" fill="none">
        <path className="dash-flow" d="M58 40 C 100 40, 100 85, 125 85" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" />
        <path className="dash-flow" d="M58 130 C 100 130, 100 85, 125 85" stroke="#8c84ff" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="float absolute left-2 top-[20px] flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-[11px] font-semibold text-ink shadow-[var(--shadow-float)]">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#1f8bff,#7b4dff)] text-white">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        Facebook Page
      </span>
      <span className="float absolute bottom-[20px] left-2 flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-[11px] font-semibold text-ink shadow-[var(--shadow-float)] [animation-delay:-2.5s]">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#ff9a3c,#e1306c_55%,#9b36d6)] text-white">
          <Instagram className="h-3.5 w-3.5" />
        </span>
        Instagram
      </span>
      <div className="mini absolute right-1 top-1/2 w-[118px] -translate-y-1/2 p-3 text-left">
        <KTile className="h-9 w-9" />
        <p className="mt-2 text-[12px] font-bold text-ink">KomoBox</p>
        <p className="mt-1 flex items-center gap-1 text-[10.5px] font-semibold text-ok">
          <Check className="h-3 w-3" strokeWidth={3} /> 2 connected
        </p>
      </div>
    </div>
  );
}

/** A small team with roles and a rule. */
function ArtTeam() {
  const people = [
    { name: 'Nusrat', tone: 3, role: 'Sales', on: true },
    { name: 'Rakib', tone: 1, role: 'Sales', on: false },
    { name: 'Owner', tone: 2, role: 'Owner', on: true },
  ];
  return (
    <div aria-hidden className="relative h-[170px] w-[250px] text-left">
      <div className="mini absolute left-0 top-1 w-[164px] p-2.5">
        {people.map((p) => (
          <div key={p.name} className="flex items-center gap-2 py-1">
            <Face name={p.name} tone={p.tone} size={22} />
            <span className="text-[11px] font-semibold text-ink">{p.name}</span>
            <span className="ml-auto rounded-full bg-brand-50 px-1.5 py-[1px] text-[9.5px] font-semibold text-brand">{p.role}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${p.on ? 'bg-[#1f9d55]' : 'bg-[#c4c3d6]'}`} />
          </div>
        ))}
        <p className="mt-1 flex items-center gap-1 border-t border-line pt-1.5 text-[10px] font-semibold text-brand">
          <Plus className="h-3 w-3" /> Add staff
        </p>
      </div>
      <div className="mini float absolute right-0 top-[104px] w-[150px] p-2.5 [animation-delay:-2s]">
        <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-ink">
          <Clock3 className="h-3 w-3 text-brand" /> Open 10 am – 10 pm
        </p>
        <p className="mt-1 text-[10px] leading-snug text-muted">Away message after hours</p>
      </div>
      <span className="mini absolute right-2 top-2 flex items-center gap-1 px-2 py-1 text-[10px] font-semibold text-body">
        <Shield className="h-3 w-3 text-indigo" /> Roles
      </span>
    </div>
  );
}

/** A chat turning into an order. */
function ArtSell() {
  return (
    <div aria-hidden className="relative h-[170px] w-[250px] text-left">
      <div className="absolute left-0 top-3 flex w-[172px] flex-col gap-1.5">
        <p className="self-start rounded-[12px] rounded-bl-[4px] bg-white px-2.5 py-1.5 text-[10.5px] text-ink shadow-[var(--shadow-soft)]">
          Ok nibo. 01712-345678
        </p>
        <p className="self-end rounded-[12px] rounded-br-[4px] bg-brand px-2.5 py-1.5 text-[10.5px] text-white">✅ Kurti L ×1, COD 1,220</p>
      </div>
      <div className="mini float absolute bottom-1 right-0 w-[168px] p-2.5 [animation-delay:-3s]">
        <div className="flex items-center gap-2">
          <AutoMateIcon className="h-7 w-7" />
          <span className="text-[11.5px] font-bold leading-tight text-ink">
            Order 1042
            <span className="block text-[10px] font-medium text-muted">in AutoMate</span>
          </span>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-brand">
          <Sparkles className="h-3 w-3" /> Made from the chat
        </p>
      </div>
    </div>
  );
}
