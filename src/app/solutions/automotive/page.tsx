import IndustryPage from "@/components/IndustryPage";
import { calculatorPages, guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = solutionPages.automotive;

export const metadata = pageMeta({
  title: "Websites & Booking for Auto Shops & Detailers | CapitalSites",
  description:
    "For auto repair shops, tire shops and detailers: fewer calls while you're under a car, better details before a car arrives, and drop-offs booked online.",
  path: page.path,
});

export default function AutomotivePage() {
  return (
    <IndustryPage
      c={{
        page,
        title: "Let the phone ring less.",
        lead: "Hours, prices, “is my car ready?” Your website and calendar can answer the simple calls while you work on the car in front of you.",
        problemsTitle: "What slows a small shop down.",
        problems: [
          {
            title: "The phone rings while you're under a car.",
            text: "You stop, wipe your hands and answer a question about opening hours. Or you don't stop, and the next caller books somewhere else.",
            today: "Write down every call for two days and what it was about. Put the three most common answers at the top of your website and your voicemail.",
            link: { href: guidePages.enquiries.path, label: "Catch the calls you can't take" },
          },
          {
            title: "Cars arrive without the details you need.",
            text: "“It makes a noise” isn't enough to order a part or plan a bay. You spend the first half hour finding out what the job is.",
            today: "Ask for year, make, model and mileage, what it does and when it does it, before you confirm the drop-off.",
          },
          {
            title: "Tire season arrives all at once.",
            text: "The first cold week brings a month of calls, and everyone wants Saturday.",
            today: "Contact last year's customers a few weeks before the rush and offer them weekday times first. You need a list for that, so start one now.",
            link: { href: guidePages.booking.path, label: "Set up a booking page for changeovers" },
          },
          {
            title: "Detailing quotes depend on photos nobody sends.",
            text: "Dog hair and spilled coffee change the price. Without photos you either guess low or scare people away.",
            today: "List your packages with what's included and what costs extra. Ask for four photos: front seats, back seats, trunk and the outside.",
          },
        ],
        askTitle: "What your booking form should ask.",
        askLead: "Ask for what you'd want to know before the car is in the bay.",
        ask: [
          "Year, make, model and rough mileage",
          "What's wrong, or which service they want",
          "Warning lights, noises, and when they happen",
          "Whether the car can be driven",
          "Drop off, or wait for it",
          "How they'd like to approve extra work: call, text or email",
        ],
        offersTitle: "What we can set up.",
        offersLead: "Website services are available now. Online Booking setups start December 23.",
        offers: [
          { slug: "booking", use: "Drop-offs, changeovers or detailing slots, booked into your own Google Calendar." },
          { slug: "plan", use: "A site that answers the common calls: services, hours, location and what to bring." },
          { slug: "fix", use: "A phone link, booking button or contact form that has stopped working." },
        ],
        example: {
          title: "What a site like yours could do.",
          text: "We don’t have an automotive example yet. Fade & Co. is a fictional barbershop, but it solves the same problem: prices that lead straight to a booking request.",
          links: [{ href: "/demos/fade-and-co/index.html", label: "Open the Fade & Co. concept" }, { href: "/portfolio", label: "See all concept websites" }],
        },
        sample: [
          { label: "The car", value: "2017 Honda CR-V, about 140,000 km" },
          { label: "The problem", value: "Grinding from the front when braking, worse when cold" },
          { label: "Warning lights", value: "None" },
          { label: "Can it be driven?", value: "Yes, short distances" },
          { label: "Drop off or wait", value: "Drop off before 8 a.m." },
          { label: "Approving extra work", value: "Call first" },
        ],
        faqs: [
          {
            q: "Can customers book different services with different lengths?",
            a: "A free Google account includes one booking page, so it suits one kind of appointment, such as drop-offs. If you need several lengths or several bays, shop software is probably a better fit, and we'll tell you so.",
          },
          {
            q: "Can you connect it to our shop management software?",
            a: "We can't promise that. Tell us which one you use. We only quote for connections we've tested.",
          },
          {
            q: "Should we show repair prices online?",
            a: "Show the ones that don't change much, such as an oil change, a seasonal tire changeover or a detailing package. For diagnosis and repairs, explain how you estimate and that you ask before doing extra work.",
          },
        ],
        related: [servicePages.booking, servicePages.websites, calculatorPages.missed, guidePages.booking],
        closing: {
          title: "What do people call about?",
          text: "Tell us about your shop and the calls you'd like to stop getting. We'll suggest where to start.",
        },
      }}
    />
  );
}
