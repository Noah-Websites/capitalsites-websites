---
name: Maison Noir
description: A monochrome editorial store. Didone headlines, garment hang-tag details, a working bag with checkout turned off.
colors:
  white: "#FFFFFF"
  black: "#000000"
  stone: "#6B655E"
  line: "#D9D6D1"
  mist: "#F3F2F0"
  disabled-text: "#3D3934"
typography:
  display:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(3rem, 7vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.95
  section-heading:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(2.2rem, 5vw, 3.6rem)"
    fontWeight: 400
  bag-heading:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "2rem"
  pull-quote:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(1.5rem, 3vw, 2.1rem)"
    fontStyle: italic
  product-name:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "1.35rem"
  wordmark:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(1.35rem, 3.5vw, 1.9rem)"
    letterSpacing: "0.14em"
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  caption:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
  faq:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "1.2rem"
  glyph:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
rounded:
  none: "0"
---

# Design System: Maison Noir (demonstration)

## Direction contract
- **Thesis:** a small label sells cut and cloth; the photography and the product names carry it, the interface stays silent.
- **Own world:** the fashion lookbook and the hang tag: a thin black rule, the garment name in a Didone, fabric and price in a plain grotesque.
- **First viewport:** a Didone headline naming the season, one sentence on the studio and the free hemming, Shop the winter edit and Book a fitting, beside a full-height editorial photo.
- **Form:** sticky header with a real Bag button → hero → six-piece product grid with size choice and add to bag → lookbook → Centretown studio details and shipping/returns FAQ.
- **Finish:** pure black on pure white, square corners, no accent colour, no shadows. The bag opens as a modal dialog; checkout is visibly disabled with an explanation.

## Rules
- No reviews, ratings, "best seller" badges or customer counts.
- Policies are labelled illustrative.
- Product photos are licensed editorial stock; product names describe what is visible in each photo.

## Round 2 (Dec 14): identity
- **Woven-label wordmark:** the name sits on a black label with a dashed white stitch line inside, like a garment label. It is centred in the desktop header and left-aligned on phones; the footer uses the same label.
- **Hang tags:** each product's details sit on a chamfered mist-grey tag with an eyelet at the top and a style number (`No. 01` to `No. 06`, a CSS counter). The approved black-and-white direction, type and layout are unchanged.
