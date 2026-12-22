import { notFound } from "next/navigation";
import { CONSULT, ConsultClosing, PageHero, ProductRows, Questions, Section, Stage } from "@/components/ai";
import { ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { getProblem, problemPages } from "@/data/custom-ai";
import { calculatorPages, customAiHub, guidePages, problemEntries } from "@/data/pages";
import { getProduct } from "@/data/products";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ problem: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => problemPages.map((p) => ({ problem: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = getProblem((await params).problem);
  return p ? pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/custom-ai/${p.slug}` }) : {};
}

const freeHelp = {
  "capture-every-enquiry": { href: guidePages.enquiries.path, label: "How to stop missing customer enquiries" },
  "reduce-admin-work": { href: calculatorPages.admin.path, label: "Work out what your admin costs" },
  "connect-your-software": { href: calculatorPages.admin.path, label: "Work out what retyping costs" },
};

export default async function ProblemPage({ params }: Props) {
  const p = getProblem((await params).problem);
  if (!p) notFound();
  const entry = problemEntries.find((e) => e.path.endsWith(p.slug))!;
  return (
    <>
      <ServiceSchema name={p.name} description={p.metaDescription} path={entry.path} serviceType="Custom AI implementation" />
      <PageHero trail={[customAiHub, entry]} title={p.title} lead={p.lead}>
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href="#example">See an example</ChevLink>
      </PageHero>

      <Stage title={p.demoTitle} show={[p.scenario]} />

      <Section id="shifts" title="What could change.">
        <table className="w-full text-left border-collapse">
          <thead className="max-md:sr-only">
            <tr className="text-[15px] text-ink-2">
              <th scope="col" className="w-1/2 pb-3 pr-10 font-semibold">Today</th>
              <th scope="col" className="w-1/2 pb-3 font-semibold">With a system built for it</th>
            </tr>
          </thead>
          <tbody className="border-b border-line">
            {p.shifts.map((s) => (
              <tr key={s.today} className="border-t border-line align-top max-md:block max-md:py-5">
                <td className="py-6 pr-10 text-[17px] md:text-[19px] leading-[1.45] text-ink-2 max-md:block max-md:p-0">{s.today}</td>
                <td className="py-6 text-[19px] md:text-[21px] leading-[1.4] font-semibold tracking-[-0.01em] max-md:block max-md:p-0 max-md:mt-1.5">{s.build}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="start" tone="snow" title={p.start.title}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <p className="text-[19px] leading-[1.55]">{p.start.text}</p>
          <div>
            <h3 className="text-[19px] font-semibold tracking-[-0.015em]">When you don&apos;t need us</h3>
            <p className="mt-2 text-[17px] leading-[1.55] text-ink-2">{p.notYet}</p>
            <p className="mt-4">
              <ChevLink href={freeHelp[p.slug].href}>{freeHelp[p.slug].label}</ChevLink>
            </p>
          </div>
        </div>
      </Section>

      <Questions items={p.questions} />

      <Section id="products" tone="snow" title="Related products in our catalogue." lead="These are separate from custom work. Each one shows where it stands today.">
        <ProductRows items={p.products.map((id) => getProduct(id)!)} />
      </Section>

      <ConsultClosing title="Is this the one?" text="Describe how it works today. We'll tell you what we'd build first, and whether it's worth building at all." />
    </>
  );
}
