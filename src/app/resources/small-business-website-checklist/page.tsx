import { Guide, H, Ol, P, Ul } from "@/components/Guide";
import { ChevLink } from "@/components/ui";
import { calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = guidePages.checklist;
const description =
  "Fifteen checks you can do on your own phone in about 15 minutes: contact, speed, trust and search basics, plus what to fix first if several of them fail.";
export const metadata = pageMeta({ title: "Small Business Website Checklist: 15 Checks | CapitalSites", description, path: page.path });

export default function ChecklistGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="Take out your phone, turn off the Wi-Fi and pretend you've never heard of your business."
      related={[guidePages.form, guidePages.enquiries, servicePages.repair, servicePages.websites]}
      closing={{
        title: "Want someone else to look?",
        text: "Ask for the free assessment. A person looks at your website and emails you what they found.",
        primary: { href: "/assessment#request", label: "Ask for an assessment" },
      }}
    >
      <H>Can they reach you?</H>
      <Ol
        items={[
          "Tap the phone number. It should start a call to the right line.",
          "Send the contact form. The message should arrive within a few minutes, and not in spam.",
          "Press every button on the home page. Each one should lead somewhere useful.",
          "Count the taps from the home page to contacting you. One is ideal, and more than two is too many.",
        ]}
      />

      <H>Do they know what you do?</H>
      <Ol
        items={[
          "Read only the first screen. It should say what you do and where.",
          "Look for the three jobs you most want. Each should be named in the words a customer would use.",
          "Check your hours, prices and service area. Are they true this month?",
          "Find something you no longer offer. Remove it.",
        ]}
      />

      <H>Would you trust it?</H>
      <Ol
        items={[
          "Look for a photo of your real work or your real team. Stock photos don't count.",
          "Look at the address bar. If the browser says “Not secure”, fix that first.",
          "Compare your name, phone number and hours with your Google Business Profile. They should match.",
          "Check the year in the footer and the date of the last post. An old date makes people wonder if you're still open.",
        ]}
      />

      <H>Can it be found?</H>
      <Ol
        items={[
          "Search for your business name. Your site and your Google listing should both appear.",
          "Read the title and the short text under it in the results. Would you click on it?",
          "Time how long the home page takes on mobile data. If you're tapping your foot, so are your customers.",
        ]}
      />

      <H>What to fix first</H>
      <P>Go in this order, whatever else you found:</P>
      <Ul
        items={[
          "Anything that stops a message or a call from reaching you",
          "Anything untrue: wrong hours, old prices, services you dropped",
          "Anything that makes the site look unsafe",
          "The first screen, so it says what you do and where",
          "Speed, and then everything else",
        ]}
      />
      <P>
        One or two problems usually mean a repair. If half the list failed and you can&apos;t change the site yourself, compare
        the cost of patching it with the cost of replacing it.
      </P>
      <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        <ChevLink href={servicePages.repair.path}>Fix one thing</ChevLink>
        <ChevLink href={calculatorPages.missed.path}>Work out what missed enquiries cost</ChevLink>
      </p>
    </Guide>
  );
}
