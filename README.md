# KomoBox landing page (light style)

A new one-page site for KomoBox, the team inbox inside AutoMate for online shops in Bangladesh. Third page of the
family with the new AutoMate page (`../brand-new-automate-landing-page`) and the new KomoChat page
(`../brand-new-komoChat-landing-page`): same stack, top bar, pill buttons, cards, shader cloud and motion rules. Style
from Riad's six references (`references/`, kept local and out of git); all code, copy and pictures are our own.

- Next.js 16 (App Router, static export to `out/`), TypeScript, Tailwind 4, `motion` for the small animations.
- Font: Plus Jakarta Sans (Qbexel). Hind Siliguri only for Bangla text and the taka sign.
- Colours: KomoBox's logo colours, Komo purple `#5B4BFF`, light purple `#8C84FF`, Night `#060B1E`, Ink `#0A0E1F`;
  Qbexel indigo `#3827C8` and gold `#FDC448` as small accents, never on buttons. Tokens live in `app/globals.css`.
  KomoChat uses the same purple, so KomoBox gets its own feel from its K app tile (Night with the purple glow from
  below), the purple horizon behind the hero and in the closing band, and the inbox pictures.
- Logos: the new lowercase KomoBox logo, favicon set, manifest and link-preview picture from
  `logos/New-Logos/KomoBox-New-Logo-Lowercase`; the lowercase AutoMate, KomoChat, KomoVoice and Eastrak logos and app
  icons from the same folder for the "Lives inside AutoMate" and "KomoChat answers" parts. The K is also drawn inline
  (`components/ui/KSymbol.tsx`).
- Copy says only what KomoBox does today (checked against `Platforms/komobox/docs`): Messenger and Instagram chats,
  comments on Facebook and Instagram posts and ads (reply, reply privately, hide), rules for who gets what, away
  status, business hours and away message, labels, saved replies, notes, team stats, roles, delivery history across
  Steadfast, Pathao and RedX from a phone number, one-tap orders in AutoMate and the ✅ reply read by AI (Messenger
  chats). Status words are the same on all five product pages: AutoMate `Live`, KomoBox `Live in AutoMate`,
  KomoVoice `Early access`, KomoChat `Launching soon`, Eastrak `Early access`; the phone app and WhatsApp are "coming" and
  "later". Contact email: business@qbexel.com. No prices, invented
  numbers, reviews or customer logos. Names, chats and amounts in the pictures are examples and are labelled so.
- Buttons: "Create your account" → `https://automate.qbexel.com/sign-up`, "Sign in" → `/sign-in` (`lib/links.ts`).

## Run

```bash
npm install
npm run dev        # http://localhost:3080 (live reload)
npm run build      # writes the static site to out/
npm start          # serves out/ on http://localhost:3080
```

`npm run lint` and `npm run typecheck` must stay clean. `NEXT_PUBLIC_SITE_URL` overrides the site address (default: the live https://getkomobox.qbexel.com) at build time
so link previews get absolute image URLs.

## Where things are

| Section | File |
| --- | --- |
| Top bar (same as the AutoMate and KomoChat pages) | `components/sections/Nav.tsx` |
| Hero: the inbox story (list, chat, customer panel, floating cards) | `components/sections/Hero.tsx`, `components/visuals/HeroStage.tsx`, `HeroSmoke.tsx` |
| Channels strip | `components/sections/Channels.tsx` |
| Three steps with dotted lines | `components/sections/Steps.tsx` |
| Feature cards with live screens | `components/sections/Features.tsx`, `components/visuals/FeatureVisuals.tsx` |
| Team: rules, away, stats, roles | `components/sections/Team.tsx`, `components/visuals/TeamVisual.tsx` |
| KomoChat hand-off | `components/sections/WithKomoChat.tsx`, `components/visuals/HandoffVisual.tsx` |
| Lives inside AutoMate (orbit) | `components/sections/InsideAutoMate.tsx` |
| FAQ, dark closing band, footer | `components/sections/FAQ.tsx`, `GetStarted.tsx`, `Footer.tsx` |
| Small shared UI pieces (faces, channel marks, K tile, courier bars) | `components/ui/Bits.tsx` |

## Motion

- Only `transform` and `opacity` move (the courier bars grow with `scaleX`). The hero inbox leans back in 3D and settles
  flat as you scroll (tablet and wider).
- The lavender cloud is the KomoChat page's small WebGL shader: quarter resolution, about 30 fps, pauses off screen and
  in background tabs, one still frame for reduced motion, a CSS gradient if WebGL is missing.
- Every loop rests while its section is off screen (`data-paused`), and stops for visitors who ask for reduced motion;
  they see the finished picture.
- Phones: the hero shows the chat on its own with the cards gathered below it.

## Links between the five product sites

The five sites (getautomate, getkomobox, komochat, komovoice, eastrak `.qbexel.com`) live in one list in
`lib/links.ts` (`PRODUCT_SITES`, `THIS_PRODUCT`). The family cards ("Visit KomoBox →", whole card clickable,
`components/ui/VisitLink.tsx`), the grid button beside the logo (wide screens, `ProductMenu.tsx`), the "Qbexel
products" part of the phone menu and the footer's Products row (`ProductSites.tsx`) all read it. This page is marked
"You are here" and never linked. Same tab, plain links. The same list sets the link-preview address.
