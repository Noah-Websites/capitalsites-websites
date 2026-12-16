import IndustryPage from "@/components/IndustryPage";
import { calculatorPages, guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = solutionPages.contractors;

export const metadata = pageMeta({
  title: "Contractor Enquiries, Quotes & Booking | CapitalSites",
  description:
    "For contractors in Ottawa, London and across Canada: catch requests while you're on a job, follow up on quotes and book visits with less back-and-forth.",
  path: page.path,
});

export default function ContractorsPage() {
  return (
    <IndustryPage
      c={{
        page,
        title: "Keep the jobs you already earned.",
        lead: "You can't answer the phone with a saw in your hand. These fixes are for contractors who lose work between the first call and the signed quote.",
        problemsTitle: "Where contractors lose work.",
        problems: [
          {
            title: "Requests arrive while you're on a job.",
            text: "A voicemail, two texts and a form at noon. By the time you're back in the truck, one of them has been forgotten.",
            today: "Change your voicemail greeting: ask for the address, the job and a good time to call, and say you return calls at the end of the day.",
            link: { href: guidePages.enquiries.path, label: "Set up one list for every request" },
          },
          {
            title: "You drive out for jobs that were never a fit.",
            text: "An hour each way, and it turns out they wanted a ballpark figure for a project two years from now.",
            today: "Before you book a visit, ask for photos, the address and when they want the work done. Three questions save a wasted afternoon.",
          },
          {
            title: "Quotes go quiet.",
            text: "You measured, priced and sent it. Then nothing. Often the customer hasn't said no. They haven't got around to saying yes.",
            today: "Check in two or three days after sending, and once more after a week. Then ask plainly whether to close the file.",
            link: { href: guidePages.quotes.path, label: "Copy our follow-up messages" },
          },
          {
            title: "Your website doesn't show what you do now.",
            text: "It still lists work you stopped taking, and the photos are from the first year.",
            today: "Pick your three most profitable kinds of job. Make sure each one has a photo, a short description and the towns you cover.",
            link: { href: guidePages.checklist.path, label: "Run the 15-minute website check" },
          },
        ],
        askTitle: "What your quote form should ask.",
        askLead: "Enough to decide whether to visit, and no more. Every extra box costs you some requests.",
        ask: [
          "What needs to be done, in their own words",
          "The address, or at least the town",
          "A few photos, or a way to send them",
          "When they'd like it done",
          "Whether they own the property",
          "The best way to reach them",
        ],
        offersTitle: "What we can set up.",
        offersLead: "Website services are available now, and Online Booking setups start December 23. The last two are still being tested.",
        offers: [
          { slug: "fix", use: "Your quote form, phone link or another single thing that's broken." },
          { slug: "plan", use: "A site with your jobs, your service area and a quote request that reaches your email." },
          { slug: "booking", use: "Customers choose a time for a site visit, with room for the drive in between." },
          { slug: "estimate-requests", use: "Every estimate request in one list you own, with an email alert to you." },
          { slug: "quote-follow-up", use: "A list of the quotes you've sent, with reminders to you on day 3 and day 7." },
        ],
        example: {
          title: "See a contractor’s site.",
          text: "Ironhill is a fictional excavation company. Its concept site shows its work, its service area and a three-step quote request. Or try our operations demo and send a request yourself.",
          links: [{ href: "/demos/ironhill/index.html", label: "Open the Ironhill concept" }, { href: "/demo", label: "Try the operations demo" }],
        },
        sample: [
          { label: "The job", value: "Replace a rotted back deck, about 12 by 16 feet" },
          { label: "Where", value: "A detached house in Kanata" },
          { label: "Photos", value: "Three: the deck, the steps and the side gate" },
          { label: "When", value: "Before the end of May" },
          { label: "Owner", value: "Yes" },
          { label: "Best way to reach them", value: "Text, after 5 p.m." },
        ],
        faqs: [
          {
            q: "I get my work from referrals. Why does the website matter?",
            a: "People who are given your name often look you up before they call. They want to see that you're real, that you do their kind of job and that you work in their area.",
          },
          {
            q: "Will this work with the job software I already use?",
            a: "Maybe. Tell us which one it is. We only quote for connections we've tested, and if yours isn't one of them, we'll say so.",
          },
          {
            q: "I work alone. Is this too much?",
            a: "Start with one thing. For most one-person businesses that's a single list of requests and a working quote form, and you can do the list yourself tonight.",
          },
        ],
        related: [servicePages.repair, servicePages.booking, calculatorPages.missed, guidePages.quotes],
        closing: {
          title: "Where do you lose jobs?",
          text: "Tell us how requests reach you today and what happens to them. We'll suggest where to start.",
        },
      }}
    />
  );
}
