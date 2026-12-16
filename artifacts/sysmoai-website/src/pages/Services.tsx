import { ClosingCta, Eyebrow, H2, PageHero, Section, TextLink } from '@/components/site/ui';
import { CAPABILITIES, OFFERS, SOLUTIONS } from '@/data/offers';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From the first question to a system that runs every day."
        lead="Start where you are. An engagement can begin with an assessment, or go straight to a build when the scope is already clear."
      />
      <Section tone="white">
        <div className="space-y-6">
          {OFFERS.map((o) => (
            <article key={o.slug} className="grid gap-8 rounded-2xl border border-ink/10 bg-paper p-8 md:grid-cols-[1fr_1fr] md:p-10">
              <div>
                <span className="font-mono text-sm text-brand">{o.number}</span>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em]">{o.name}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{o.summary}</p>
                <div className="mt-7">
                  <TextLink href={`/services/${o.slug}`}>See scope and deliverables</TextLink>
                </div>
              </div>
              <div className="border-t border-ink/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">What you get</p>
                <ul className="mt-4 space-y-3">
                  {o.outcomes.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-brand" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <Eyebrow>Areas of work</Eyebrow>
        <H2 className="max-w-2xl">Where these services usually apply.</H2>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="border-t border-ink/15 pt-5">
              <h3 className="font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <Eyebrow>By tool or use case</Eyebrow>
        <H2 className="max-w-2xl">Looking for a specific platform or use case?</H2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.slug} className="rounded-2xl border border-ink/10 bg-paper p-8">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{s.short}</p>
              <div className="mt-6">
                <TextLink href={`/services/${s.slug}`}>See scope and deliverables</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
