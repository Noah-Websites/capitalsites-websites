import Image from "next/image";
import { CALL, ChevLink, MESSAGE, Pill, Screen } from "@/components/ui";
import { founder } from "@/data/founder";
import { aboutPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Noah Potter and CapitalSites | Ontario, Canada",
  description: "Noah Potter runs CapitalSites, a registered Ontario business that builds office automation for contractors in any trade. One person, start to finish.",
  path: aboutPage.path,
});

const { photo, background } = founder;

export default function AboutPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid items-center gap-x-20 gap-y-12 py-20 md:py-32 lg:grid-cols-[1fr_1fr]">
          {photo && (
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority sizes="(max-width: 1023px) 92vw, 540px" className="h-auto w-full max-w-[540px] rounded-[28px] max-lg:order-2 max-lg:mx-auto" />
          )}
          <h1 className="h-hero max-lg:order-1 max-lg:text-center"><span className="block">You deal with me.</span> <span className="block">Start to finish.</span></h1>
        </div>
      </section>
      <section className="bg-snow" aria-label="About Noah">
        <div className="mx-auto max-w-[800px] px-6 py-24 md:py-36">
          <div className="space-y-6 text-[21px] leading-[1.5] tracking-[-0.012em] md:text-[26px] md:leading-[1.45]">
            {background.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="text-ink-2">I plan and build every project myself. You know your trade, so your people make every technical decision.</p>
          </div>
        </div>
      </section>
      <Screen id="call" title="Tell me about your office." lead={CALL.note}>
        <div className="-mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 md:-mt-12">
          <Pill href={CALL.href}>{CALL.label}</Pill>
          <ChevLink href={MESSAGE.href}>{MESSAGE.label}</ChevLink>
        </div>
      </Screen>
    </>
  );
}
