import { Link } from 'wouter';
import { ArrowUpRight, Check } from 'lucide-react';
import { ButtonLink, ClosingCta, Container, Eyebrow, H2, Lead, Section, TextLink } from '@/components/site/ui';
import { CAPABILITIES, OFFERS, PRINCIPLES, PROCESS } from '@/data/offers';

/** Illustrative only — it shows how we work, not a client system or result. */
function ApprovalFlow() {
  const rows = [
    { k: 'Intake', v: 'Enquiry received and classified' },
    { k: 'Context', v: 'Records and policy retrieved, sources shown' },
    { k: 'Draft', v: 'Reply and next action prepared' },
    { k: 'Approval', v: 'A person reviews, edits or rejects', hold: true },
    { k: 'Log', v: 'Decision and outcome recorded' },
  ];
  return (
    <figure className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur">
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
        <span>Example workflow</span>
        <span>Human in control</span>
      </figcaption>
      <ol className="space-y-2">
        {rows.map((r) => (
          <li
            key={r.k}
            className={
              r.hold
                ? 'flex items-center gap-4 rounded-xl border border-blue-400/50 bg-blue-500/10 px-4 py-3.5'
                : 'flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3.5'
            }
          >
            <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-blue-300">{r.k}</span>
            <span className="text-sm text-slate-200">{r.v}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-night pb-24 pt-36 text-white md:pb-32 md:pt-48">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Eyebrow light>AI systems studio</Eyebrow>
            <h1 className="font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[68px]">
              AI systems that hold up in real operations.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 md:text-xl">
              SYSmoAI assesses, designs, builds and runs AI workflows for companies that want a working system —
              tested against a written standard, owned by you, with people in control.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact" variant="light">
                Book a discovery call
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost-light">
                Explore services
              </ButtonLink>
            </div>
          </div>
          <ApprovalFlow />
        </Container>
      </section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <H2>Most AI projects stall between the demo and the daily work.</H2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {[
              ['The demo works once', 'Real inputs are messy. Without test cases from your own work, nobody knows when it fails.'],
              ['No one owns it', 'A tool is added, but the process, the hand-offs and the accountability stay the same.'],
              ['No definition of done', 'Without a written acceptance test, a project can neither finish nor be judged.'],
            ].map(([t, b]) => (
              <div key={t} className="bg-white p-7">
                <h3 className="font-display text-lg font-semibold">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <H2 className="max-w-2xl">Five ways to work with us, from first question to daily operation.</H2>
          </div>
          <TextLink href="/services">All services</TextLink>
        </div>
        <ul className="mt-14 border-t border-ink/10">
          {OFFERS.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/services/${o.slug}`}
                className="group grid gap-3 border-b border-ink/10 py-8 transition-colors hover:bg-white md:grid-cols-[80px_1fr_1.2fr_40px] md:items-center md:px-4"
              >
                <span className="font-mono text-sm text-ink-soft">{o.number}</span>
                <span className="font-display text-2xl font-semibold tracking-[-0.02em]">{o.name}</span>
                <span className="text-[15px] leading-relaxed text-ink-soft">{o.short}</span>
                <ArrowUpRight
                  className="h-6 w-6 justify-self-end text-ink-soft transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <Eyebrow>Where AI earns its place</Eyebrow>
        <H2 className="max-w-2xl">The work we can improve.</H2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="rounded-2xl border border-ink/10 bg-paper p-7">
              <h3 className="font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="night">
        <Eyebrow light>Our standard</Eyebrow>
        <H2 light className="max-w-2xl">What you can hold us to.</H2>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="border-t border-white/15 pt-6">
              <Check className="h-5 w-5 text-blue-300" aria-hidden />
              <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <Eyebrow>How an engagement runs</Eyebrow>
        <H2 className="max-w-2xl">Clear stages. You can stop after any one of them.</H2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
          {PROCESS.map((s) => (
            <li key={s.n} className="bg-white p-8">
              <span className="font-mono text-sm text-brand">{s.n}</span>
              <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-[280px_1fr]">
          <img
            src="/founder.jpg"
            alt="Emon Hossain, founder of SYSmoAI"
            width={280}
            height={340}
            loading="lazy"
            className="aspect-[4/5] w-full max-w-[280px] rounded-2xl object-cover"
          />
          <div>
            <Eyebrow>Founder-led</Eyebrow>
            <H2>You work with the person doing the work.</H2>
            <Lead>
              SYSmoAI is led by Emon Hossain, who builds AI systems and automation workflows and stays involved from
              the first call to handover. Small by design: no account managers between you and the builder.
            </Lead>
            <div className="mt-8">
              <TextLink href="/about">About the studio</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
