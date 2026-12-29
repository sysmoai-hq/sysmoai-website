import { Link } from 'wouter';
import { ButtonLink, ClosingCta, Eyebrow, H2, PageHero, Section } from '@/components/site/ui';
import { OFFERS } from '@/data/offers';

/** The two approved prices come from `commercial` in src/data/offers.ts. Nothing else has a figure. */
export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Engagements"
        title="Priced to the scope, agreed in writing."
        lead="A standard Build Sprint and an on-site team training session have a set price. Everything else we quote after we understand your workflows, systems and risks. You see the full price, scope and exclusions before you commit."
      >
        <ButtonLink href="/contact" variant="light">
          Request a scoped proposal
        </ButtonLink>
      </PageHero>

      <Section tone="white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/20 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
                <th className="py-4 pr-6 font-medium">Engagement</th>
                <th className="py-4 pr-6 font-medium">How it is priced</th>
                <th className="py-4 font-medium">Timeline</th>
              </tr>
            </thead>
            <tbody>
              {OFFERS.map((o) => (
                <tr key={o.slug} className="border-b border-ink/10 align-top">
                  <td className="py-6 pr-6">
                    <Link href={`/services/${o.slug}`} className="font-display text-lg font-semibold hover:text-brand">
                      {o.name}
                    </Link>
                  </td>
                  <td className="py-6 pr-6 text-[15px] leading-relaxed text-ink-soft">{o.commercial}</td>
                  <td className="py-6 text-[15px] leading-relaxed text-ink-soft">{o.timeline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <Eyebrow>In every proposal</Eyebrow>
        <H2>No surprises later.</H2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Scope and exclusions', 'Exactly what is and is not included.'],
            ['Acceptance test', 'How we both know the work is done.'],
            ['Running costs', 'Your software, API and hosting costs, listed separately from our fee.'],
            ['Terms', 'Payment schedule, support window, cancellation and data export.'],
          ].map(([t, b]) => (
            <div key={t} className="rounded-2xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <ClosingCta title="Request a scoped proposal." />
    </>
  );
}
