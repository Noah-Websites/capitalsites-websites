import { ServiceSchema } from "@/components/marketing";
import ServicePicture from "@/components/ServicePictures";
import { CallButtons, CallScreen, PageTop, Screen } from "@/components/ui";
import { services } from "@/data/automation";
import { servicesPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const description = "Six office jobs we can automate for contractors: quote lists, job notes, emailed requests, supplier bills, warranty dates and maintenance visits.";
export const metadata = pageMeta({ title: "Office Automation Services for Contractors | CapitalSites", description, path: servicesPage.path });

export default function ServicesPage() {
  return (
    <>
      <ServiceSchema name="Office automation for contractors" description={description} path={servicesPage.path} serviceType="Contractor workflow automation" />
      <PageTop title="Office work, off your plate." lead="Custom software, designed around how you work. Some jobs need AI. Some only need fixed rules.">
        <CallButtons center />
      </PageTop>

      <section className="bg-white" aria-label="Six office jobs">
        <p className="wrap pb-6 text-center text-[15px] text-ink-2">Six examples of what we can build, with made-up details.</p>
        <ul className="mx-auto grid max-w-[1400px] gap-3 px-3 pb-3 md:grid-cols-2 md:gap-5 md:px-5 md:pb-5">
          {services.map((s) => (
            <li key={s.id} id={s.id} className="flex flex-col rounded-[28px] bg-snow px-6 pt-12 pb-8 text-center md:px-12 md:pt-16 md:pb-14">
              <h2 className="h-tile mx-auto max-w-[440px]">{s.title}</h2>
              <p className="mx-auto mt-4 max-w-[380px] text-[19px] leading-[1.45] text-ink-2">{s.text}</p>
              <div className="mx-auto mt-10 flex w-full max-w-[440px] flex-1 flex-col justify-center">
                <ServicePicture id={s.id} />
              </div>
              <p className="mt-8 text-[17px] font-semibold">{s.person}</p>
              <p className="mt-1 text-[15px] text-ink-2">{s.how}.</p>
            </li>
          ))}
        </ul>
      </section>

      <Screen id="stays" tone="black" title="Safety, final prices and payments stay with you." />
      <CallScreen title="Yours isn't here? Ask." />
    </>
  );
}
