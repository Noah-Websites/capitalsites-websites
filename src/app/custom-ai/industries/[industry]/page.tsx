import { notFound } from "next/navigation";
import { CONSULT, ConsultClosing, entryRows, GoRows, PageHero, Section, Stage } from "@/components/ai";
import { ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { getIndustry, industries } from "@/data/custom-ai";
import { industryEntries, problemEntries, solutionsHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: Props) {
  const i = getIndustry((await params).industry);
  return i ? pageMeta({ title: i.metaTitle, description: i.metaDescription, path: `/custom-ai/industries/${i.slug}` }) : {};
}

export default async function IndustryAiPage({ params }: Props) {
  const i = getIndustry((await params).industry);
  if (!i) notFound();
  const entry = industryEntries.find((e) => e.path.endsWith(`/${i.slug}`))!;
  return (
    <>
      <ServiceSchema name={`Custom AI for ${i.name.toLowerCase()}`} description={i.metaDescription} path={entry.path} serviceType="Custom AI implementation" />
      <PageHero trail={[solutionsHub, entry]} title={i.title} lead={i.lead}>
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href="#example">See an example</ChevLink>
      </PageHero>

      <Section id="day" tone="snow" title="Where the time goes, and what could help.">
        <ol className="border-b border-line">
          {i.day.map((d) => (
            <li key={d.when} className="border-t border-line py-7 grid gap-x-10 gap-y-2 md:grid-cols-[180px_1fr_1fr]">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{d.when}</h3>
              <p className="text-[17px] leading-[1.5] text-ink-2">{d.what}</p>
              <p className="text-[17px] leading-[1.5] font-medium">{d.help}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Stage title={i.demoTitle} show={[i.scenario]} />

      <Section id="first" title="What to build first.">
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {i.first.map((f) => (
            <li key={f.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{f.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{f.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16 max-w-[760px]">
          <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{i.caution.title}</h3>
          <p className="mt-2 text-[17px] leading-[1.55] text-ink-2">{i.caution.text}</p>
        </div>
      </Section>

      <Section id="more" tone="snow" title="Look closer at one problem.">
        <GoRows items={entryRows(problemEntries)} />
        {i.webPage && (
          <p className="mt-8">
            <ChevLink href={i.webPage.href}>{i.webPage.label}</ChevLink>
          </p>
        )}
      </Section>

      <ConsultClosing title="Which part of the day would you fix?" text="Tell us what you do, how requests reach you and which software you use. We'll suggest a first step." />
    </>
  );
}
