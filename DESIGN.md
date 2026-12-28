# Design

A product page for contractors. A visitor should understand the offer in ten seconds on a phone and book a free call.

## Rules

- **One idea per screen.** A big short headline, at most one sentence, one large picture, and room around it.
- **Phone first.** Check 390 px before 1440 px.
- **Pictures are drawn in code** from made-up details and labelled as examples. No stock photos, invented crews, robots or generated people. The only photograph is Noah's own.
- **Say it once.** What we haven't done yet has one answer, in the questions on How it works.
- **Never claim AI for work done by fixed rules.** Each job on Services says which it is.
- **Red (`#C8102E`) means the work that needs a person, or the button to press.** The last screen is the only red ground. The menu button is black.
- Grounds alternate between white, `#F5F5F7`, one black screen and one red one. No gradients.
- Type: Poppins 700 for headlines, tightly set; Inter for the rest. Classes `h-hero`, `h-page`, `h-sec`, `h-tile`, `lead` in `globals.css`.
- Corners: 28 px on panels and tiles, full on buttons.
- Nothing moves by itself.
- WCAG 2.2 AA: visible focus, 44 px targets, text at least 4.5:1.

## Pieces

`PageTop`, `Screen`, `CallScreen`, `CallButtons`, `Pill`, `ChevLink` in `src/components/ui.tsx`; the home pictures in `Story.tsx`; the Services pictures in `ServicePictures.tsx`; `Steps.tsx`.
