import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHero, Section } from '@/components/site/ui';
import { OFFERS } from '@/data/offers';
import { WA_NUMBER } from '@/lib/whatsapp';
import { EMAIL } from '@/lib/config';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  company: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(20, 'A few sentences help us prepare (at least 20 characters)'),
});

type FormData = z.infer<typeof schema>;

function compose(d: FormData) {
  return [
    `Name: ${d.name}`,
    d.company ? `Company: ${d.company}` : null,
    d.service ? `Interest: ${d.service}` : null,
    '',
    d.message,
  ]
    .filter((l): l is string => l !== null)
    .join('\n');
}

/**
 * There is no server behind the form: it opens the visitor's own email client
 * (or WhatsApp) with the message filled in, and nothing is stored by the site.
 */
export default function Contact() {
  const [sent, setSent] = useState<'email' | 'whatsapp' | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const byEmail = handleSubmit((d) => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(compose(d))}`;
    setSent('email');
  });
  const byWhatsApp = handleSubmit((d) => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(compose(d))}`, '_blank', 'noopener,noreferrer');
    setSent('whatsapp');
  });

  const field = 'mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';
  const error = 'mt-2 text-sm text-red-600';

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with the workflow."
        lead="Tell us what happens today, which tools are involved, where it breaks and what you want instead. We reply on business days."
      />
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={byEmail} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input {...register('name')} autoComplete="name" className={field} />
                {errors.name && <span className={error}>{errors.name.message}</span>}
              </label>
              <label className="block text-sm font-medium">
                Company
                <input {...register('company')} autoComplete="organization" className={field} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              What are you interested in?
              <select {...register('service')} className={field}>
                <option value="">Not sure yet</option>
                {OFFERS.map((o) => (
                  <option key={o.slug} value={o.name}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              The workflow or problem
              <textarea {...register('message')} rows={6} className={field} />
              {errors.message && <span className={error}>{errors.message.message}</span>}
            </label>
            <p className="text-sm leading-relaxed text-ink-soft">
              Please do not include passwords, keys or sensitive personal data. This form opens your own email or
              WhatsApp with the message filled in — you send it; the website stores nothing.
            </p>
            <div className="flex flex-wrap gap-4">
              <button type="submit" className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white hover:bg-brand">
                Continue by email
              </button>
              <button type="button" onClick={byWhatsApp} className="rounded-full border border-ink/15 px-7 py-3.5 text-[15px] font-medium hover:border-ink/40">
                Continue on WhatsApp
              </button>
            </div>
            {sent && (
              <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-ink">
                {sent === 'email'
                  ? `Your email app should now be open. If it is not, write to ${EMAIL}.`
                  : 'WhatsApp should now be open in a new tab. Press send there to reach us.'}
              </p>
            )}
          </form>

          <aside className="space-y-8 rounded-2xl border border-ink/10 bg-paper p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Email</p>
              <a href={`mailto:${EMAIL}`} className="mt-2 block text-lg font-medium hover:text-brand">
                {EMAIL}
              </a>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Location</p>
              <p className="mt-2 text-lg">Dhaka, Bangladesh (UTC+6)</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">What happens next</p>
              <ol className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-soft">
                <li>1. We read your message and reply with questions or times.</li>
                <li>2. A 30-minute discovery call.</li>
                <li>3. If it is a fit, a written scope and proposal.</li>
              </ol>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
