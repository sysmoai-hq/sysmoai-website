import { ClosingCta, PageHero, Section } from '@/components/site/ui';
import { BUILD_SPRINT_PRICE, TEAM_TRAINING_PRICE } from '@/data/prices';

const QUESTIONS: [string, string][] = [
  ['What does SYSmoAI do?', 'We assess, design, build and operate AI workflows and systems for organisations, and train the people who use them.'],
  ['Who do you work with?', 'Companies and teams with a real process they want to improve and someone able to own the decision. We work remotely with clients in any time zone.'],
  ['How do we start?', 'With a 30-minute discovery call. From there we either recommend an AI Workflow Assessment or, if the scope is already clear, send a proposal.'],
  ['How much does it cost?', `A standard Build Sprint is ${BUILD_SPRINT_PRICE} and an on-site team training session in Dhaka is ${TEAM_TRAINING_PRICE}. Everything else depends on the scope. You get a written proposal with price, scope and exclusions before you commit.`],
  ['Do you guarantee results?', 'We do not promise revenue, savings or rankings. We agree a written acceptance test for the system we build, and the work is done when it passes.'],
  ['Who owns what you build?', 'You do. Systems are built in your accounts, and credentials, prompts, configurations and documentation are handed over.'],
  ['What happens to our data?', 'Data handling is agreed in writing before build: what leaves your systems, which providers process it, retention and access.'],
  ['Will the AI act on its own?', 'Where something reaches a customer or touches money or contracts, a person approves it first.'],
  ['Which tools and models do you use?', 'Whatever suits your stack, budget and team. We prefer tools you can maintain without us.'],
  ['Where are you based?', 'Dhaka, Bangladesh (UTC+6). We arrange working sessions around your time zone.'],
];

export default function FAQ() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Straight answers." />
      <Section tone="white">
        <div className="mx-auto max-w-3xl border-t border-ink/10">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="border-b border-ink/10 py-6">
              <summary className="cursor-pointer list-none font-display text-xl font-semibold">{q}</summary>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
