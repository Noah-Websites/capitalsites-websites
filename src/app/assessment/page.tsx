import Assessment from "@/components/Assessment";
import { DarkHero, Related } from "@/components/marketing";
import { ChevLink } from "@/components/ui";
import { assessmentPage, calculatorPages, guidePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Business Technology Assessment | CapitalSites",
  description:
    "Answer nine questions about your website, enquiries and admin, and see up to three things to fix first. Free for small businesses, and no email is needed.",
  path: assessmentPage.path,
});

export default function AssessmentPage() {
  return (
    <>
      <DarkHero
        trail={[assessmentPage]}
        title="Free website & business technology assessment."
        roomy
        lead="Find out what to fix first. Answer nine questions for suggestions on the spot, with no email needed. Or ask a person to review it."
      >
        {/* Same-page links: plain anchors. */}
        <a href="#check" className="pill pill-red" data-cta="primary">
          Start the questions
        </a>
        <ChevLink href="#request">Ask us to take a look</ChevLink>
      </DarkHero>
      <Assessment />
      <Related title="Or look it up yourself." pages={[calculatorPages.admin, calculatorPages.missed, guidePages.checklist]} />
    </>
  );
}
