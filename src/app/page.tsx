import Steps from "@/components/Steps";
import { Approve, ExampleLabel, NotePhone, QuoteList } from "@/components/Story";
import { CallButtons, CallScreen, ChevLink, Screen } from "@/components/ui";
import { AUTOMATION_PRICE, AUTOMATION_PRICE_NOTE } from "@/data/offers";
import { servicesPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Automation for Canadian Contractors | CapitalSites",
  description: "Custom AI and automation software for Canadian contractors, designed around how your office works. One example: extra work spotted on site becomes a quote.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-snow">
        <div className="wrap pt-12 text-center md:pt-14">
          <h1 className="h-hero mx-auto max-w-[1040px]">Extra work spotted on site becomes a quote.</h1>
          <p className="lead mx-auto mt-5 max-w-[720px]">We build custom AI and automation software for contractors, designed around how your office works.</p>
          <div className="mt-7">
            <CallButtons center />
          </div>
          <figure className="mt-3 md:mt-4">
            <ExampleLabel>One example of what we can build, with made-up details.</ExampleLabel>
            <div className="mt-4">
              <NotePhone />
            </div>
          </figure>
        </div>
      </section>

      <Screen id="list" title="It lands on your quote list." lead="With the technician's own words beside it.">
        <figure>
          <QuoteList />
          <ExampleLabel />
        </figure>
      </Screen>

      <Screen id="approve" tone="black" title="You approve it." lead="Nothing gets quoted until a person says yes.">
        <figure>
          <Approve />
          <ExampleLabel>Example with made-up details. Try the buttons.</ExampleLabel>
        </figure>
      </Screen>

      <Screen id="custom" title={<><span className="block">That&apos;s one example.</span> <span className="block">Yours is built for you.</span></>} lead="It isn't a product off the shelf. We start with the office job that slows you down.">
        <p className="-mt-6 md:-mt-12">
          <ChevLink href={servicesPage.path}>See other jobs we can take on</ChevLink>
        </p>
      </Screen>

      <section className="bg-snow" id="price" aria-labelledby="price-title">
        <div className="wrap py-28 text-center md:py-44">
          <h2 id="price-title" className="h-hero mx-auto max-w-[1000px]">
            {AUTOMATION_PRICE}
          </h2>
          <p className="lead mx-auto mt-6 max-w-[560px]">{AUTOMATION_PRICE_NOTE}</p>
        </div>
      </section>

      <Screen id="steps" title="Three steps.">
        <Steps />
      </Screen>

      <CallScreen />
    </>
  );
}
