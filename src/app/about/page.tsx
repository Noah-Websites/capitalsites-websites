import Image from "next/image";
import { CONSULT, ConsultClosing, PageHero, Section } from "@/components/ai";
import { ChevLink, Pill } from "@/components/ui";
import { founder } from "@/data/founder";
import { aboutPage, customAiHub, howWeWork, hvacPage, webHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About CapitalSites | Automation for Contractors, Canada",
  description:
    "CapitalSites is a new Canadian company founded by Noah. It builds custom automation for contractors, starting with HVAC service and maintenance.",
  path: "/about",
});

const principles = [
  { title: "The problem comes first", text: "We ask how the job is done today before we talk about technology. If you don't need us, we say so." },
  { title: "Written scope first", text: "Nothing starts until we've agreed in writing what the work includes and what it costs." },
  { title: "Accounts you own", text: "Systems are set up in your accounts. For websites, your agreement says when the site becomes yours." },
  { title: "No handoffs", text: "The person you speak to is the person who builds it." },
];

const { photo, background, booking } = founder;

export default function AboutPage() {
  return (
    <>
      <PageHero
        trail={[aboutPage]}
        title="We build for the office behind the truck."
        lead="CapitalSites is a new Canadian company that builds custom automation for contractors. HVAC service and maintenance companies are where we're starting."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href={customAiHub.path}>What we can automate</ChevLink>
      </PageHero>

      <Section id="noah" tone="snow" title="Hi, I'm Noah.">
        <div className={photo ? "grid gap-x-12 gap-y-8 md:grid-cols-[240px_1fr] md:items-start lg:gap-x-16 lg:grid-cols-[360px_1fr]" : undefined}>
          {photo && (
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 1023px) 240px, 360px" className="h-auto w-[240px] lg:w-[360px]" />
          )}
          <div>
            <div className={`grid gap-x-16 gap-y-6 text-[19px] leading-[1.55] ${photo || background.length ? "max-w-[680px]" : "lg:grid-cols-2"}`}>
              <p>
                I&apos;m a Canadian developer, and I founded CapitalSites. I plan and build every project myself, so you explain your
                office once, to the person doing the work.
              </p>
              {background.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <p className="text-ink-2">
                CapitalSites began with websites and now builds automation for contractors. The trade knowledge is yours, not mine. So
                expect questions about how your office really works, and expect your own people to make every technical decision.
              </p>
            </div>
            {booking && (
              <div className="mt-10">
                <Pill href={booking.url}>{booking.label}</Pill>
                <p className="mt-4 max-w-[560px] text-[17px] leading-[1.5] text-ink-2">{booking.note} Booking opens Calendly in a new tab.</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section id="principles" title="What you can hold us to.">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="border-t border-line py-7">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{p.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <ChevLink href={howWeWork.path}>How a project works</ChevLink>
        </p>
      </Section>

      <Section id="today" tone="black" title="Where we are today." lead="We'd rather tell you now than have you find out later.">
        <ul className="grid gap-x-12 md:grid-cols-3">
          {[
            { t: "No contractor customers yet", d: "So there are no testimonials or case studies here. We'll show client work once clients give permission." },
            { t: "No product for sale", d: "We have AI prototypes that we test ourselves. None is certified or for sale. What we offer is custom work." },
            { t: "No tested connections yet", d: "We aren't partners of any software company, and we check what's possible before we quote." },
          ].map((x) => (
            <li key={x.t} className="border-t border-white/25 py-6">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{x.t}</h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-night-muted">{x.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[760px] text-[17px] leading-[1.55] text-night-muted">
          The examples, the operations demo and the concept websites on this site are fictional, and they&apos;re labelled that way.
        </p>
      </Section>

      <Section id="more" title="We still look after websites.">
        <p className="max-w-[760px] text-[19px] leading-[1.55]">
          Website repairs and websites are still available at published prices, and everything we&apos;ve already quoted stands. They
          don&apos;t use AI.
        </p>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <ChevLink href={webHub.path}>Website services</ChevLink>
          <ChevLink href={hvacPage.path}>HVAC automation</ChevLink>
        </p>
      </Section>

      <ConsultClosing title="Tell me about your office." text="Which job would you be happy never to do again? The first call is free." />
    </>
  );
}
