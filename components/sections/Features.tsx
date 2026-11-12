import { Inbox, MessagesSquare, ShoppingBag, Tags, Truck, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import SectionHead from '@/components/ui/SectionHead';
import { CommentVisual, HistoryVisual, ListVisual, OrderVisual, ToolsVisual } from '@/components/visuals/FeatureVisuals';

/** Feature cards, each with a little live screen: three across, then two wide. */
export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto max-w-[1200px] px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHead
        id="features-title"
        title="One inbox that does the busy work"
        text="No more jumping between Page inbox, Instagram and comment threads, or asking who answered whom. Everything is here, next to your orders."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        <Card
          className="lg:col-span-2"
          icon={Inbox}
          title="Every chat in one list"
          text="Messenger and Instagram chats side by side. Filter by channel, label or unread, and see what is new at a glance."
        >
          <ListVisual />
        </Card>
        <Card
          className="lg:col-span-2"
          icon={MessagesSquare}
          title="Comments, even on your ads"
          text="Comments on your Facebook and Instagram posts and ads land here too. Reply in public, reply privately, or hide one."
          d={0.08}
        >
          <CommentVisual />
        </Card>
        <Card
          className="md:col-span-2 lg:col-span-2"
          icon={Truck}
          title="See who really takes delivery"
          text="When a customer sends a phone number, see their delivery record across Steadfast, Pathao and RedX, right in the chat."
          d={0.16}
        >
          <HistoryVisual />
        </Card>
        <Card
          className="lg:col-span-3"
          icon={ShoppingBag}
          title="From chat to order in one tap"
          text="Make the AutoMate order from the chat in one tap. On Messenger you can also type your confirmation with ✅ and the phone number, and AI writes the order for you."
        >
          <OrderVisual />
        </Card>
        <Card
          className="lg:col-span-3"
          icon={Tags}
          title="Labels, saved replies and notes"
          text="Tag chats like “Paid advance” or “Follow up”, answer the same questions with one saved reply, and leave notes the whole team can see."
          d={0.08}
        >
          <ToolsVisual />
        </Card>
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  text,
  children,
  className = '',
  d = 0,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  children: ReactNode;
  className?: string;
  d?: number;
}) {
  return (
    <article className={`card reveal flex min-w-0 flex-col p-3 ${className}`} style={{ ['--d' as string]: `${d}s` }}>
      <div className="flex items-start gap-4 px-3 pb-4 pt-3 sm:px-4 sm:pt-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-[19px] font-bold leading-snug tracking-tight text-ink">{title}</h3>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">{text}</p>
        </div>
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>
      <div className="mt-auto">{children}</div>
    </article>
  );
}
