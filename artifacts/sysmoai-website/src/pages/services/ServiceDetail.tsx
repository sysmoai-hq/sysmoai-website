import { Minus } from 'lucide-react';
import { ButtonLink, ClosingCta, Eyebrow, H2, PageHero, Section, TextLink } from '@/components/site/ui';
import { offerBySlug } from '@/data/offers';
import NotFound from '@/pages/not-found';

export default function ServiceDetail({ slug }: { slug: string }) {
  const offer = offerBySlug(slug);
  if (!offer) return <NotFound />;
  // The contact form reads ?service= and preselects the matching engagement.
  const contactHref = offer.enquiry ? `/contact?service=${offer.slug}` : '/contact';

  return (
    <>
      <PageHero eyebrow={`${offer.number} · ${offer.name}`} title={offer.headline} lead={offer.summary}>
        <ButtonLink href={contactHref} variant="light">
          Discuss this engagement
        </ButtonLink>
        <ButtonLink href="/services" variant="ghost-light">
          All services
        </ButtonLink>
      </PageHero>

      <Section tone="white">
        {offer.facts && (
          <div className="mb-16">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">At a glance</h2>
            <dl className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {offer.facts.map((f) => (
                <div key={f.label} className="border-t border-ink/15 pt-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">{f.label}</dt>
                  <dd className="mt-3 font-display text-lg font-semibold leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <div className="grid gap-14 lg:grid-cols-2">
          <ListBlock eyebrow="Who it is for" title="A good fit if you are" items={offer.forWhom} />
          <ListBlock eyebrow="Outcomes" title="What changes" items={offer.outcomes} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Deliverables</Eyebrow>
            <H2>What you receive.</H2>
          </div>
          <ol className="border-t border-ink/10">
            {offer.deliverables.map((d, i) => (
              <li key={d} className="flex gap-6 border-b border-ink/10 py-5">
                <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[17px] leading-relaxed">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="white">
        <Eyebrow>Process</Eyebrow>
        <H2>How it runs.</H2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {offer.process.map((p, i) => (
            <li key={p.step} className="bg-white p-7">
              <span className="font-mono text-sm text-brand">{i + 1}</span>
              <h3 className="mt-5 font-display text-lg font-semibold">{p.step}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.detail}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="border-t border-ink/15 pt-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Timeline</dt>
            <dd className="mt-3 text-[15px] leading-relaxed">{offer.timeline}</dd>
          </div>
          <div className="border-t border-ink/15 pt-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Commercials</dt>
            <dd className="mt-3 text-[15px] leading-relaxed">{offer.commercial}</dd>
          </div>
          <div className="border-t border-ink/15 pt-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Not included</dt>
            <dd className="mt-3 space-y-2">
              {offer.notIncluded.map((n) => (
                <p key={n} className="flex gap-2 text-[15px] leading-relaxed">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-ink-soft" aria-hidden />
                  {n}
                </p>
              ))}
            </dd>
          </div>
        </dl>
      </Section>

      {offer.enquiry && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>How to start</Eyebrow>
              <H2>What to send us.</H2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
                We reply on business days, then arrange a 30-minute discovery call at no charge. You see the scope and
                the price in writing before you decide.
              </p>
              <ButtonLink href={contactHref} className="mt-8">
                Send an enquiry
              </ButtonLink>
            </div>
            <ol className="border-t border-ink/10">
              {offer.enquiry.map((item, i) => (
                <li key={item} className="flex gap-6 border-b border-ink/10 py-5">
                  <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[17px] leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      )}

      <Section tone={offer.enquiry ? 'white' : 'paper'}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <H2>Asked before we start.</H2>
            <div className="mt-8">
              <TextLink href="/approach">How we work</TextLink>
            </div>
          </div>
          <div className="border-t border-ink/10">
            {offer.faq.map((f) => (
              <details key={f.q} className="group border-b border-ink/10 py-5">
                <summary className="cursor-pointer list-none font-display text-lg font-semibold">{f.q}</summary>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}

function ListBlock({ eyebrow, title, items }: { eyebrow: string; title: string; items: string[] }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <ul className="mt-6 space-y-4">
        {items.map((x) => (
          <li key={x} className="flex gap-3 text-[16px] leading-relaxed text-ink-soft">
            <span className="mt-3 h-px w-4 shrink-0 bg-brand" aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
