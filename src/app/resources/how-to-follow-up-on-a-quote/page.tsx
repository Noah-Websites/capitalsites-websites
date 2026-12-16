import { Guide, H, H3, Message, P, Ul } from "@/components/Guide";
import { assessmentPage, calculatorPages, guidePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = guidePages.quotes;
const description =
  "When to check in on a quote, what to write and when to stop. Three short messages to copy, for contractors and other small service businesses.";
export const metadata = pageMeta({ title: "How to Follow Up on a Quote: 3 Messages | CapitalSites", description, path: page.path });

export default function QuotesGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="Silence usually means busy, not no. Three short messages are enough to find out, and none of them has to feel pushy."
      related={[guidePages.enquiries, solutionPages.contractors, calculatorPages.missed, calculatorPages.admin]}
      closing={{
        title: "What else is slipping?",
        text: "Nine questions about your website, enquiries and admin. Up to three suggestions on the spot.",
        primary: { href: assessmentPage.path, label: "Take the free assessment" },
      }}
    >
      <H>Make the quote easy to answer</H>
      <P>Half of following up happens before you send it. Every quote should have:</P>
      <Ul
        items={[
          "One total, with what's included and what isn't",
          "A date it's valid until",
          "When you could start",
          "One clear way to say yes, such as “reply YES to this email”",
          "The day you'll check in, so the follow-up is expected",
        ]}
      />

      <H>Use this timing</H>
      <H3>Two or three days later: check it arrived</H3>
      <P>Ask whether they have questions. Don&apos;t ask whether they&apos;ve decided.</P>
      <Message title="Message 1">
        Hi [name], I sent the quote for [job] on [day]. Did it come through all right? Happy to explain anything in it.
      </Message>
      <H3>About a week later: be useful</H3>
      <P>Give them one fact that helps them decide, such as your real schedule or a smaller first step.</P>
      <Message title="Message 2">
        Hi [name], I&apos;m planning [month] and could start your [job] in the week of [date]. If the full job is too much
        right now, we could do [first part] first. Would either work for you?
      </Message>
      <H3>Two or three weeks later: close the file</H3>
      <P>
        This one often gets the answer, because “no” is now easy to say. Only write it if you mean it, and don&apos;t invent a
        deadline.
      </P>
      <Message title="Message 3">
        Hi [name], I haven&apos;t heard back about [job], so I&apos;ll close the file for now. If you&apos;d like to go ahead
        later, just reply here and I&apos;ll check that the price still holds. Thanks for considering us.
      </Message>

      <H>Know when to stop</H>
      <Ul
        items={[
          "Stop after the third message. A fourth rarely helps.",
          "If they say no, thank them. Ask what decided it, once.",
          "If they ask you not to contact them, don't. Mark it on your list so nobody else does either.",
        ]}
      />

      <H>Keep track with five columns</H>
      <P>
        Use a spreadsheet or a page in a notebook: customer, job and amount, date sent, next check-in, and result. Look at it
        on the same day every week. The “next check-in” column is the whole system.
      </P>
      <P>
        After three months, look at the results column. If most people say you&apos;re too expensive, the problem is the price
        or the kind of customer, and more follow-up won&apos;t fix it.
      </P>
    </Guide>
  );
}
