'use client';

import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { WHATSAPP_URL } from '@/lib/links';

/** Straight answers about what KomoBox does today. */
const FAQS = [
  {
    q: 'What is KomoBox?',
    a: 'KomoBox is the team inbox inside AutoMate, for online shops in Bangladesh. Your Facebook Messenger and Instagram chats, and the comments on your Facebook and Instagram posts and ads, come into one inbox your whole team can work from.',
  },
  {
    q: 'Do I need a separate account?',
    a: 'No. KomoBox is part of AutoMate. Create your AutoMate account (or sign in), then connect your Facebook Page and Instagram account in a few clicks.',
  },
  {
    q: 'Which chats and comments come in?',
    a: 'Messenger chats on your Facebook Page, Instagram direct messages, and comments on your Facebook and Instagram posts and ads. You can reply to a comment in public, reply privately, or hide it. WhatsApp is planned for later.',
  },
  {
    q: 'Can my whole team use it?',
    a: 'Yes. Add your staff in AutoMate and give each person a role; they see and do only what their role allows. Chats are handed out by your rules, staff can set themselves to Away, and you can set business hours with an away message.',
  },
  {
    q: 'How does the delivery history work?',
    a: "When a customer sends a phone number in the chat, KomoBox shows how many of their earlier parcels were delivered, so you know before you ship.",
  },
  {
    q: 'How does a chat become an order?',
    a: 'Make the order in AutoMate from the chat in one tap. In Messenger chats you can also type your confirmation with ✅ and the customer’s phone number, and AI reads it and makes the order for you.',
  },
  {
    q: 'What is KomoChat?',
    a: 'KomoChat is our AI salesman, launching soon. It answers customers in Bangla and Banglish, day and night, and hands the chat to your team in KomoBox when a person is needed.',
  },
  {
    q: 'Can I use KomoBox on my phone?',
    a: "Yes. KomoBox works in your phone's browser today, no computer needed. It is coming to the AutoMate phone app too.",
  },
];

export default function FAQ() {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[1200px] px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="h-section text-ink">
            Questions, answered
          </h2>
          <p className="lede mt-4">
            Straight answers about what KomoBox does today. Anything else? Ask our team on{' '}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline decoration-brand-300 underline-offset-4 hover:decoration-brand"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>

        <ul className="reveal flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="card overflow-hidden rounded-[20px]">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-[20px] px-5 py-5 text-left text-base font-bold text-ink sm:px-6 sm:text-lg"
                  >
                    {item.q}
                    <span
                      aria-hidden
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,border-color,color] duration-300 ${
                        isOpen ? 'rotate-45 border-brand bg-brand text-white' : 'border-line bg-white text-ink'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${i}`}
                  role="region"
                  aria-labelledby={`${id}-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="px-5 pb-6 text-[15px] leading-relaxed text-body sm:px-6 sm:text-base">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
