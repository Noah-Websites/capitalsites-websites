---
name: Ember Kitchen
description: A lit paper menu card in a dark, wood-smoked dining room. Menu serif, one ember accent.
colors:
  charcoal-walnut: "#231A15"
  charcoal-raised: "#2E231C"
  bone: "#F1E7DA"
  ash: "#B7A898"
  ember: "#F08A3C"
  ember-hover: "#F6A061"
  menu-paper: "#F6F0E6"
  menu-ink: "#2A1E17"
  menu-rust: "#8A3A12"
  menu-faded: "#6B5A4C"
  menu-rule: "#DED4C6"
  smoke-rule: "#4A3A30"
  shadow: "#000000"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.04
  section-heading:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.25rem)"
    fontWeight: 400
  wordmark:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.5rem"
  menu-section:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.35rem"
  dish:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.15rem"
  lede:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.25rem"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.65
  small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
  caption:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
rounded:
  none: "0"
---

# Design System: Ember Kitchen (demonstration)

## Direction contract
- **Thesis:** a restaurant site exists to answer "what are they cooking, are they open tonight, can I get a table".
- **Own world:** the printed weekly menu card on a dark table, lit by the hearth. The card is the one bright object on the page.
- **First viewport:** headline about cooking over hardwood in the North End, tonight's status computed live, Reserve a table and See this week's menu, set into the dark left side of a full-bleed hearth photo; a gradient keeps the text on near-solid charcoal (Dec 14 critique: a side-by-side hero repeated Fade's composition, and the old pizza photo read as a pizzeria).
- **Form:** dark room → paper menu card with prices (raw bar, oven, grill, dessert) beside two dish photos → the room and its practical facts → reservation form with hours and location.
- **Finish:** square corners, one long soft shadow under the menu card only, ember orange reserved for actions and today's hours.

## Rules
- Ember (#F08A3C) is used only for actions, focus and today's row. Never decorative washes or glows.
- Nova Scotia ingredients are plausible and generic; no supplier names that imply real relationships.
- No team section: stock headshots presented as staff would be fabrication.
- No reviews or awards.

## Round 2 (Dec 14): header phone
- The phone number is now in the header: `(902) 555-0163` at the end of the nav on desktop, and a short "Call" link beside the wordmark on phones (44px tall). Both are `tel:` links in the ember colour. Nothing else changed.
