# Ironhill: design notes

**Direction: machine decal on survey paper.** An excavation contractor should look solid and practical, not like a lifestyle brand. The identity borrows from equipment decals (wide, heavy type) and from site survey work (stake flags, contour lines, a ring map).

- **Type:** Archivo variable (SIL OFL), one self-hosted WOFF2. Display uses the width axis at 125% and weight 800 (`.x`); body text is the normal width at 400–700.
- **Colour:** steel `#1f2a30` (structure, header rule, dark bands), concrete `#ecece9` (page), white panels, survey-stake orange `#f2621f` only for the primary action, stake flags and step numbers. Dark text on orange (contrast 4.57:1, passes AA); error text uses `#a83a0b`.
- **Motifs:** orange stake flags as list markers; a faint contour-line pattern behind "How a job runs"; a schematic ring map of the service area (30 and 60 km) instead of an embedded map, so no third-party requests and no fake address.
- **Layout:** services as a ruled spec sheet (name, description, machines), not cards. Work photos in a 3-column grid with captions. Quote section is a two-column aside and a panel with a progress bar.
- **Header:** sticky at the top with Call and Get a quote always visible. Nothing is fixed to the bottom of the screen, because the hosting badge sits in the bottom-right corner on the free plan; the footer has extra bottom padding for the same reason.
- **Mobile:** below 900px the nav drops to a second row, the buttons shorten to "Call" and "Quote". Tap targets are at least 44px.
- **Accessibility:** skip link, labelled landmarks, radio groups for the job type, errors announced with `role="alert"` and focus moved to the field, focus moved to each step heading, reduced-motion respected.

## After the independent critique (Dec 14)
- Nav label "Our work" became "Examples", because the photos are illustrative, not Ironhill jobs.
- Gallery photos replaced with ones that read as Ontario-style site work (road trench, rock cut, loading a truck, a treed lot); 2 columns on phones.
- Form errors now appear under the field they belong to (linked with `aria-describedby`), with a thicker dark-red border and a "!" marker; the page scrolls the field clear of the sticky header. A hidden `role="alert"` region still announces the message.
- Map ring labels moved into the caption; hero photo caption moved to the bottom-left, away from the hosting badge.
