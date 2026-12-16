import { Guide, H, H3, Ol, Out, P, Ul } from "@/components/Guide";
import { ChevLink } from "@/components/ui";
import { contactHref, getOffer } from "@/data/offers";
import { guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = guidePages.booking;
const description =
  "Set up a Google Calendar booking page for visits and appointments: the steps, the settings that matter, how to test it and when it isn't the right tool.";
export const metadata = pageMeta({ title: "Google Calendar Booking Page: Setup Guide | CapitalSites", description, path: page.path });

const CREATE = "https://support.google.com/calendar/answer/10729749?hl=en";

export default function BookingGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="Google Calendar can show customers your free times and let them book one. Here's how to set it up so it works for visits, not only video calls."
      related={[servicePages.booking, guidePages.enquiries, solutionPages.automotive, solutionPages.contractors]}
      closing={{
        title: "Prefer to have it done?",
        text: "We set up booking in your own Google account, with your hours, travel time and notice period.",
        primary: { href: contactHref("booking"), label: getOffer("booking").cta },
      }}
    >
      <H>What you need</H>
      <Ul
        items={[
          "A Google account. A free one includes one booking page.",
          "A computer. You can't create the booking page in the phone app, though bookings show up there afterwards.",
          "A calendar that's true. If your real jobs aren't in it, customers will book over them.",
        ]}
      />
      <P>
        Google calls this an “appointment schedule”. Some features, including automatic email reminders, need a paid plan.
        Google&apos;s <Out href={CREATE}>help page</Out> has the current details, and the menus may change after this guide was
        written.
      </P>

      <H>Create it</H>
      <Ol
        items={[
          "On a computer, open Google Calendar.",
          "At the top left, choose Create, then Appointment schedule.",
          "Name it the way a customer would say it: “Estimate visit” or “Tire changeover”, not “Consult slot”.",
          "Set the appointment length and the hours you want to offer.",
          "Choose Next, fill in the booking page details, then save.",
        ]}
      />

      <H>The settings that matter for visits</H>
      <H3>Time between appointments</H3>
      <P>
        Add enough for the longest normal drive, not the average one. Being twenty minutes early costs less than being twenty
        minutes late all afternoon.
      </P>
      <H3>Notice and how far ahead</H3>
      <P>
        The scheduling window sets how soon and how far ahead people can book. Google starts with four hours&apos; notice. For
        site visits, a full day is safer. Two to four weeks ahead is usually plenty.
      </P>
      <H3>A daily limit</H3>
      <P>Cap the number of bookings per day so that visits can&apos;t push out the paid work.</P>
      <H3>Conflicts</H3>
      <P>Turn on the option to check your calendars for availability, so that a dentist appointment blocks the slot too.</P>
      <H3>Questions on the form</H3>
      <P>
        The form asks for a name and an email address. Add a phone number, the address of the visit and one line about the
        job. Stop there.
      </P>
      <H3>Where it happens</H3>
      <P>Say in the description whether you go to them or they come to you, and what they should have ready.</P>

      <H>Test it before anyone else does</H>
      <Ol
        items={[
          "Open the booking link in a private window on your phone.",
          "Book a time, using a different email address.",
          "Check that it lands in your calendar, and that the confirmation makes sense to someone who doesn't know you.",
          "Try to book the same slot again. It should be gone.",
          "Cancel it from the confirmation email, and check that the time opens up again.",
        ]}
      />
      <P>Then put the link on your website, in your first reply to new enquiries and in your voicemail greeting or text reply.</P>

      <H>When it&apos;s the wrong tool</H>
      <Ul
        items={[
          "You send several people to different places and need to plan routes.",
          "You need several kinds of appointment with different lengths, on a free account.",
          "Most of your work repeats weekly for the same customers.",
        ]}
      />
      <P>In those cases, look at software made for field service or for your kind of shop.</P>
      <p className="mt-6">
        <ChevLink href={servicePages.booking.path}>What we set up, and what it costs</ChevLink>
      </p>
    </Guide>
  );
}
