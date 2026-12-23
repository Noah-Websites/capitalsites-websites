import { Guide, H, H3, Message, Ol, P, Ul } from "@/components/Guide";
import { ChevLink } from "@/components/ui";
import { CONSULT } from "@/components/ai";
import { calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = guidePages.enquiries;
const description =
  "A simple routine for small service businesses: one list for every call, text, email and form, one first reply you can copy, and a five-minute daily check.";
export const metadata = pageMeta({ title: "How to Stop Missing Customer Enquiries | CapitalSites", description, path: page.path });

export default function EnquiriesGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="You don't need new software to stop losing requests. You need one list, one reply and one time of day to look."
      related={[guidePages.quotes, guidePages.form, calculatorPages.missed, guidePages.booking]}
      closing={{
        title: "Still typing every request twice?",
        text: "If requests arrive by email and somebody retypes them, tell us how. The first call is free, and the answer may be a setting you already have.",
        primary: CONSULT,
      }}
    >
      <H>Write down every door</H>
      <P>List every way a customer can reach you. Most businesses have more than they think:</P>
      <Ul
        items={[
          "Phone calls and voicemail",
          "Text messages",
          "Email, including old addresses",
          "The form on your website",
          "Messages on Facebook, Instagram and your Google listing",
          "People who stop you on a job or call a family member",
        ]}
      />
      <P>
        Close the ones you never check. A Facebook page with no reply looks worse than a page that says “please call or
        text”.
      </P>

      <H>Keep one list</H>
      <P>
        Pick one place: a shared spreadsheet, a notebook by the phone or the job software you already pay for. Every new
        request goes in on the day it arrives, whichever way it came. Six columns are enough:
      </P>
      <Ol items={["Date", "Name and contact", "What they need", "Town", "Next step", "Who does it, and by when"]} />
      <P>The last two matter most. A request with no next step is the one you&apos;ll forget.</P>

      <H>Send one short first reply</H>
      <P>
        You don&apos;t need the answer yet. You need the customer to know that a real person has it. Save this on your phone as
        a text shortcut:
      </P>
      <Message title="First reply">
        Hi [name], thanks for getting in touch. I can help with that. Could you send me the address, a couple of photos and
        when you&apos;d like it done? I&apos;ll get back to you by [day]. [Your name], [business]
      </Message>
      <P>Then keep the promise about the day. If you can&apos;t, send one line to say so.</P>

      <H3>And when you can&apos;t take the call</H3>
      <Message title="Voicemail greeting">
        You&apos;ve reached [name] at [business]. I&apos;m on a job. Leave your name, the address and what you need, or text
        this number. I return calls at the end of the day.
      </Message>

      <H>Look once a day</H>
      <P>Choose a time you&apos;ll keep, such as the end of lunch or before you drive home. It takes five minutes:</P>
      <Ol
        items={[
          "Check every door on your list, spam included.",
          "Add anything new.",
          "Send the first reply to anyone who hasn't had one.",
          "Look at the “by when” column and do what's due.",
        ]}
      />

      <H>When a list isn&apos;t enough</H>
      <P>
        A hand-kept list works well for one or two people. You&apos;ll outgrow it when several people answer, when you forget
        to add requests or when you can&apos;t tell who replied. Then software is worth a look, and you&apos;ll know exactly
        what you need it to do.
      </P>
      <p className="mt-6">
        <ChevLink href={servicePages.booking.path}>If booking is the slow part, see online booking</ChevLink>
      </p>
    </Guide>
  );
}
