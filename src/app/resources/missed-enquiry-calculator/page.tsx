import CalculatorPage from "@/components/calculators/CalculatorPage";
import MissedEnquiriesCalculator from "@/components/calculators/MissedEnquiriesCalculator";
import { assessmentPage, calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = calculatorPages.missed;
const description =
  "Estimate what missed calls, unread messages and late replies cost your business each month, using your own numbers. Nothing you type is saved or sent.";
export const metadata = pageMeta({ title: "Missed Enquiry Calculator | CapitalSites", description, path: page.path });

export default function MissedEnquiryPage() {
  return (
    <CalculatorPage
      page={page}
      title="What do missed enquiries cost?"
      lead="Some calls go to voicemail, and some messages are never opened. Estimate what that's worth with your own numbers, not someone else's averages."
      description={description}
      tool={<MissedEnquiriesCalculator />}
      formula={[
        "Enquiries a month, times the share you miss, gives missed enquiries.",
        "Times the share of answered enquiries that become jobs, gives the jobs you might have had.",
        "Times the price of an average job, times the share left after direct costs, gives the possible loss.",
        "If you enter an improvement, we take that share of the loss and subtract what the change costs.",
      ]}
      limits={[
        "How serious each missed enquiry was. Some were spam, shopping around or too far away.",
        "Whether you had room for the work. If you're booked solid, the loss may be close to zero.",
        "Whether the customer came back later and you got the job anyway.",
        "How much of it overlaps with your admin cost. Don't add the two calculators together.",
      ]}
      next={[
        { title: "Count for two weeks.", text: "Write down each call, text, form and message, and when you answered. Then replace your guesses with real numbers." },
        { title: "Check your form today.", text: "If enquiries through your website have gone quiet, test the form before anything else." },
        { title: "Write one first reply.", text: "A two-line answer the same day costs nothing and covers most of the gap." },
      ]}
      related={[guidePages.enquiries, guidePages.form, calculatorPages.admin, servicePages.repair]}
      closing={{
        title: "Where do they get lost?",
        text: "Answer nine questions and see up to three places to look first.",
        primary: { href: assessmentPage.path, label: "Take the free assessment" },
      }}
    />
  );
}
