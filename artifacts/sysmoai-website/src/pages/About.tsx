import { ClosingCta, Eyebrow, H2, PageHero, Section } from '@/components/site/ui';

/**
 * Facts used here were confirmed by the founder: 3+ years building AI systems;
 * the system started in his own business before peers asked for it (2026-11-25).
 * Legal wording: "studio", never a company registration claim.
 */
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A small studio that builds what it recommends."
        lead="SYSmoAI is an AI systems studio led by its founder in Dhaka, open to remote work with teams worldwide."
      />
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[320px_1fr]">
          <div>
            <img
              src="/founder.jpg"
              alt="Emon Hossain, founder of SYSmoAI"
              width={320}
              height={400}
              className="aspect-[4/5] w-full max-w-[320px] rounded-2xl object-cover"
            />
            <p className="mt-5 font-display text-xl font-semibold">Emon Hossain</p>
            <p className="text-[15px] text-ink-soft">Founder · AI systems and automation</p>
          </div>
          <div className="max-w-2xl space-y-6 text-[17px] leading-relaxed text-ink-soft">
            <H2 className="mb-8">It started with a problem of our own.</H2>
            <p>
              Emon was running a business by hand: orders, follow-ups, content and clients, spread across tools that did
              not connect. Adding more apps did not help, because the problem was not a missing app. It was a missing
              system.
            </p>
            <p>
              So he built one for his own work, and kept refining it. When peers saw it take over repeat work, they
              started asking for the same. Over more than three years of building AI systems and automation workflows,
              that became SYSmoAI.
            </p>
            <p>
              The lesson still shapes the studio: understand the work first, build the smallest system that solves it,
              prove it against a written test, and leave the client able to run it.
            </p>
          </div>
        </div>
      </Section>
      <Section>
        <Eyebrow>Working with us</Eyebrow>
        <H2>What to expect.</H2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ['Direct access', 'You speak with the person designing and building your system.'],
            ['Remote-first', 'Based in Dhaka (UTC+6), with working sessions arranged around your time zone.'],
            ['Written everything', 'Proposals, decisions, tests and handover are documented, so nothing depends on memory.'],
          ].map(([t, b]) => (
            <div key={t} className="rounded-2xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
