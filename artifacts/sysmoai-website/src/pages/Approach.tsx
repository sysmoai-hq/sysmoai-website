import { ClosingCta, Eyebrow, H2, PageHero, Section } from '@/components/site/ui';
import { PRINCIPLES, PROCESS } from '@/data/offers';

const SAFEGUARDS = [
  ['Permissions', 'Systems get the narrowest access that does the job. Sensitive actions require a person.'],
  ['Data handling', 'What leaves your systems, which providers process it and how long it is kept are agreed in writing before build.'],
  ['Evaluation', 'We test with examples from your real work, including the awkward ones, and keep the record.'],
  ['Logging', 'Important actions are recorded so that anyone can review what happened and why.'],
  ['Failure paths', 'When a model or integration fails, work falls back to a person — visibly, not silently.'],
  ['Exit', 'Accounts are yours from day one. You can end the engagement without losing your system.'],
];

export default function Approach() {
  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="Engineering discipline, applied to AI."
        lead="Models are the easy part. What makes a system dependable is the definition of done, the test cases, the controls and the handover."
      />
      <Section tone="white">
        <Eyebrow>Stages</Eyebrow>
        <H2>From first call to steady operation.</H2>
        <ol className="mt-12 border-t border-ink/10">
          {PROCESS.map((s) => (
            <li key={s.n} className="grid gap-3 border-b border-ink/10 py-7 md:grid-cols-[80px_260px_1fr]">
              <span className="font-mono text-sm text-brand">{s.n}</span>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="text-[16px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <Eyebrow>Safeguards</Eyebrow>
        <H2 className="max-w-2xl">Built in from the start, not added after an incident.</H2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAFEGUARDS.map(([t, b]) => (
            <div key={t} className="rounded-2xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="night">
        <Eyebrow light>Principles</Eyebrow>
        <H2 light>What you can hold us to.</H2>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="border-t border-white/15 pt-5">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
