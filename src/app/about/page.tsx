import { CONSULT, ConsultClosing, PageHero, Section } from "@/components/ai";
import { ChevLink, Pill } from "@/components/ui";
import { aboutPage, customAiHub, howWeWork, productsHub, webHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About CapitalSites | Canadian AI and Automation Company",
  description:
    "CapitalSites is a Canadian AI technology and automation company founded by Noah. Custom AI, AI products in development, and web services, Canada-wide.",
  path: "/about",
});

const principles = [
  { title: "Written scope first", text: "Nothing starts until we've agreed in writing what the work includes and what it costs." },
  { title: "Accounts you own", text: "AI and operations systems are set up in your accounts, such as your Google account or your job software. For websites, your agreement says when the site becomes yours." },
  { title: "No handoffs", text: "The person you speak to is the person who builds it." },
  { title: "Honest status", text: "If something is still in development, we say so. We don't take payment for a service that isn't ready." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        trail={[aboutPage]}
        title="Useful AI, built carefully, for Canadian businesses."
        lead="CapitalSites is a Canadian AI technology and automation company. We take on the repetitive work between a customer's first message and a finished job."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href={customAiHub.path}>See what we build</ChevLink>
      </PageHero>

      <Section id="noah" tone="snow" title="Hi, I'm Noah.">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 text-[19px] leading-[1.55]">
          <p>
            I&apos;m a Canadian developer, and I founded CapitalSites to help businesses with the digital side of the work:
            the enquiries, the estimates that follow, the paperwork and the tools in between.
          </p>
          <p className="text-ink-2">
            CapitalSites began with websites. Our focus now is custom AI and automation, because that&apos;s where the
            repetitive work is. I plan and build every project myself, and we still fix, build and look after websites.
          </p>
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
          <ChevLink href={howWeWork.path}>How a custom AI project works</ChevLink>
        </p>
      </Section>

      <Section id="today" tone="black" title="Where we are today." lead="We're a new company, and we'd rather tell you that than dress it up.">
        <ul className="grid gap-x-12 md:grid-cols-3">
          {[
            { t: "Custom AI", d: "Open for consultations. Each project is scoped and quoted on its own.", href: customAiHub.path, l: "Custom AI Solutions" },
            { t: "AI products", d: "Eight in the catalogue. Each page shows its current status.", href: productsHub.path, l: "Product status" },
            { t: "Web services", d: "Website repairs and websites are available now, at published prices.", href: webHub.path, l: "Web Solutions" },
          ].map((x) => (
            <li key={x.t} className="border-t border-white/25 py-6">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{x.t}</h3>
              <p className="mt-2 mb-4 text-[17px] leading-[1.5] text-night-muted">{x.d}</p>
              <ChevLink href={x.href}>{x.l}</ChevLink>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[760px] text-[17px] leading-[1.55] text-night-muted">
          We have no customer stories to show yet. The examples, the operations demo and the concept websites on this site are
          fictional, and they&apos;re labelled that way. We&apos;ll show client work once clients give permission.
        </p>
      </Section>

      <Section id="ai-use" title="Which of our services use AI?">
        <p className="max-w-[760px] text-[19px] leading-[1.55]">
          Custom AI projects and the AI products do. The products are still being built. In a custom project, we agree in
          writing what the AI may read and who approves its work, and no customer information goes to an AI service without
          your authorization.
        </p>
        <p className="mt-5 max-w-[760px] text-[17px] leading-[1.55] text-ink-2">
          Estimate Request Setup, Quote Follow-up, Online Booking, Digital Care and the connections we set up between your
          tools don&apos;t use AI.
        </p>
      </Section>

      <ConsultClosing title="Start with a conversation." text="Tell us what takes too much of your time. We'll tell you what we'd do about it." secondary={{ href: "/pricing", label: "See website pricing" }} />
    </>
  );
}
