import { Guide, H, H3, Ol, P, Ul } from "@/components/Guide";
import { ChevLink } from "@/components/ui";
import { contactHref, getOffer } from "@/data/offers";
import { calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = guidePages.form;
const description =
  "Your website form says “sent”, but no email arrives. Test it in ten minutes, find where the messages went and fix the usual causes, step by step.";
export const metadata = pageMeta({ title: "Contact Form Not Sending Email? Fix It | CapitalSites", description, path: page.path });

export default function FormGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="A form can show “Thanks, we got your message” and still send nothing. Here's how to find out, in the order that solves it fastest."
      related={[guidePages.enquiries, guidePages.checklist, calculatorPages.missed, servicePages.repair]}
      closing={{
        title: "Still not arriving?",
        text: "We fix one agreed problem on your website, and you pay only after it works.",
        primary: { href: contactHref("fix"), label: getOffer("fix").cta },
      }}
    >
      <H>Test it like a customer</H>
      <Ol
        items={[
          "Use your phone on mobile data, not the office Wi-Fi.",
          "Open your site from a search result, the way a customer would.",
          "Fill in the form with a different email address from the one it sends to. Put the date and time in the message.",
          "Note exactly what the page shows after you press send.",
          "Wait ten minutes. Check the inbox, then spam, then any “Promotions” or “Other” tab.",
        ]}
      />
      <P>Do this once a month. It takes two minutes, and it&apos;s the only way to know.</P>

      <H>What the result tells you</H>
      <H3>The page showed an error, or nothing happened</H3>
      <P>
        The problem is on the website. A plugin update, a missing script or a failed spam check is stopping the form before
        it sends. Try a second browser. If it fails there too, undo the most recent change to the site if you can.
      </P>
      <H3>The page said thanks, but there&apos;s no email anywhere</H3>
      <P>The form worked and the email failed. This is the common case. Go through the causes below.</P>
      <H3>The message was in spam</H3>
      <P>
        Mark it as not spam, and add the sending address to your contacts. That helps you today, but the cause is usually the
        sending setup described below.
      </P>

      <H>Check these, in this order</H>
      <H3>1. Where does it send?</H3>
      <P>
        Open the form&apos;s settings and read the recipient address letter by letter. Old staff addresses, typos and
        mailboxes that are full are easy to miss and quick to fix.
      </P>
      <H3>2. Does the form keep a copy?</H3>
      <P>
        Many form tools store entries as well as emailing them. Look for “Entries” or “Submissions”. You may find months of
        messages there. Reply to the recent ones today.
      </P>
      <H3>3. Who does it send as?</H3>
      <P>
        Some forms put the visitor&apos;s address in the “From” field. Your website isn&apos;t allowed to send mail on behalf
        of their Gmail or Outlook account, so it can be rejected. “From” should be an address on your own domain. The
        visitor&apos;s address belongs in “Reply-to”.
      </P>
      <H3>4. How does it send?</H3>
      <P>
        WordPress sites often send through the web server&apos;s basic mail function. Some hosts limit it or turn it off, and
        mail sent that way is more likely to be treated as spam. The usual fix is to send through a real mailbox or a mail
        service with a login. This is called SMTP.
      </P>
      <H3>5. Is your domain set up to send?</H3>
      <P>
        Three records, called SPF, DKIM and DMARC, tell other mail systems that a message really comes from you. Your email
        provider&apos;s help pages list the exact values. Change them carefully, because a mistake can affect all of your
        email and not only the form.
      </P>

      <H>While it&apos;s broken</H>
      <Ul
        items={[
          "Put your phone number and email address next to the form, as links people can tap.",
          "Don't leave a broken form up. A plain email link is better than a form that loses messages.",
          "Look through stored entries and spam for the last 30 days. Apologize briefly, and answer.",
        ]}
      />

      <H>When to get help</H>
      <P>
        Get help if you don&apos;t have the website login, if the domain records make you nervous or if the form breaks again
        after a fix. Whoever you hire should send a test message through the form and show you that it arrived.
      </P>
      <p className="mt-6">
        <ChevLink href={servicePages.repair.path}>How our website repair works</ChevLink>
      </p>
    </Guide>
  );
}
