import IndustryPage from "@/components/IndustryPage";
import { calculatorPages, guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = solutionPages.cleaning;

export const metadata = pageMeta({
  title: "Websites & Booking for Cleaning Companies | CapitalSites",
  description:
    "For cleaning companies in Ottawa, London and across Canada: quote with fewer messages, let customers book a first visit and keep door codes safe.",
  path: page.path,
});

export default function CleaningPage() {
  return (
    <IndustryPage
      c={{
        page,
        title: "Less messaging. More cleaning.",
        lead: "Most cleaning quotes need the same six answers. Ask for them once, and you can spend the evening on something else.",
        problemsTitle: "Where the time goes.",
        problems: [
          {
            title: "Every quote starts with “how much?”",
            text: "You ask about the size. They reply the next day. You ask about pets. It takes five messages to reach a number, and some people stop answering at three.",
            today: "Save one reply that asks everything at once: bedrooms, bathrooms, pets, how often, and the date they'd like to start.",
            link: { href: guidePages.enquiries.path, label: "See a first reply you can copy" },
          },
          {
            title: "A first clean takes far longer than the quote.",
            text: "“Regular clean” can mean a tidy condo or a house nobody has touched since spring. You find out at the door.",
            today: "Quote the first clean on its own, and ask for three photos: the kitchen, the main bathroom and the worst room.",
          },
          {
            title: "Door codes and keys are buried in text messages.",
            text: "When someone calls in sick, the person covering can't find the alarm code, or the note about the dog.",
            today: "Move access details out of chat and into one protected place. Share each home only with the person cleaning it, and remove details when a customer leaves.",
          },
          {
            title: "Customers forget which day you're coming.",
            text: "You arrive, and the door is locked. The time is gone and so is the fee, unless you want an argument.",
            today: "Send a short message the day before, and put your cancellation terms in the first quote rather than the first dispute.",
          },
        ],
        askTitle: "What your quote form should ask.",
        askLead: "These answers let you give most homes a price range without a visit.",
        ask: [
          "Home or business, and roughly how big",
          "Bedrooms and bathrooms, or the number of rooms",
          "One time, weekly, every two weeks or monthly",
          "Pets, and anything fragile or off limits",
          "When it was last cleaned properly",
          "Town or postal area (never the door code)",
        ],
        offersTitle: "What we can set up.",
        offersLead: "Website services are available now, and Online Booking setups start December 23. The last one is still being tested.",
        offers: [
          { slug: "plan", use: "A site with your services, your area and a quote form that asks the right questions." },
          { slug: "booking", use: "Customers book a walk-through or a first visit. Repeating cleans still go into your own calendar." },
          { slug: "fix", use: "A quote form that doesn't arrive, or a button that leads nowhere." },
          { slug: "estimate-requests", use: "Every quote request in one list you own, with a reminder when one hasn't been answered." },
        ],
        example: {
          title: "See a request come in.",
          text: "Maple Home Services is a fictional business. The steps are the same for a cleaning company: a request, a visit and a quote. We don’t have a cleaning website example yet.",
          links: [{ href: "/demo", label: "Try the operations demo" }, { href: "/portfolio", label: "See our concept websites" }],
        },
        sample: [
          { label: "The home", value: "Two-storey townhouse, three bedrooms, two bathrooms" },
          { label: "How often", value: "Every two weeks, after a first deep clean" },
          { label: "Pets", value: "One dog that sheds and is friendly" },
          { label: "Last cleaned properly", value: "About two months ago" },
          { label: "Where", value: "North London, near Masonville" },
          { label: "Preferred start", value: "A weekday morning next month" },
        ],
        faqs: [
          {
            q: "Should I put prices on my website?",
            a: "A starting price or a range helps people decide whether to ask. Say what it includes and what changes it. If you'd rather not show one, explain how you quote.",
          },
          {
            q: "Can customers book their weekly clean online?",
            a: "We don't recommend it with the booking page we set up. It's made for single visits. Use it for walk-throughs and first cleans, then add the regular visits to your calendar yourself.",
          },
          {
            q: "I'm booked up. Why would I change anything?",
            a: (
              <>
                You may not need more customers. You may need fewer hours of admin for the ones you have. The admin cost
                calculator will show you whether it&apos;s worth looking at.
              </>
            ),
          },
        ],
        related: [servicePages.websites, servicePages.booking, calculatorPages.admin, guidePages.enquiries],
        closing: {
          title: "How many messages per quote?",
          text: "Tell us how you quote and schedule today. We'll suggest the one change that would save you the most time.",
        },
      }}
    />
  );
}
