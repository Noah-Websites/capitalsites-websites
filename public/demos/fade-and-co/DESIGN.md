---
name: Fade & Co.
description: A barbershop window sign and price board. Bottle green and gold leaf, condensed signage type.
colors:
  bottle-green: "#173A2C"
  bottle-green-raised: "#1F4A39"
  gold-leaf: "#D8B65A"
  gold-leaf-hover: "#E6C76D"
  gold-focus: "#C9A042"
  tile: "#EEF0EC"
  tile-shade: "#E3E7E2"
  ink: "#121614"
  board-frame: "#2B2F2D"
  muted: "#4A524D"
  sage-light: "#C3CEC8"
  rule: "#C9CFC9"
  field-border: "#9FB3A8"
  field: "#FFFFFF"
typography:
  sign:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(4.25rem, 17vw, 10.5rem)"
    fontWeight: 900
    lineHeight: 0.82
  section-heading:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.95
  board-item:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 4vw, 2rem)"
    fontWeight: 700
  wordmark:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
  lede:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.6
  small:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
  caption:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
rounded:
  none: "0"
---

# Design System: Fade & Co. (demonstration)

## Direction contract
- **Thesis:** a neighbourhood barbershop sells a chair, a price and a time. Show all three before the visitor scrolls.
- **Own world:** the shop's window lettering in gold leaf on bottle-green paint, and the letterboard price list on the wall. Not a generic dark "premium" template.
- **First viewport:** the sign (FADE & CO. in gold), one line on what the shop does, today's hours computed live, and two actions: Book a chair, Call the shop. The shop photo sits beside the sign, never behind text.
- **Form:** green band (sign) → tile-white page → black price board framed like a letterboard → work photos → hours table with today highlighted → green booking band.
- **Finish:** square corners, dashed board rules, gold used only for the sign, prices and primary actions.

## Rules
- Gold (#D8B65A) is the only accent. It is never body text on tile.
- Every price lives on the board; each row links to the booking form with the service preselected.
- No testimonials, review counts, "years open" or client numbers: the business is fictional.
- Photos are licensed Unsplash stock, captioned "illustrative" where they stand in for the shop itself.
