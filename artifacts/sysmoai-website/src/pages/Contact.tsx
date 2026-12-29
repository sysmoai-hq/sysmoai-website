import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHero, Section } from '@/components/site/ui';
import { OFFERS } from '@/data/offers';
import { WA_NUMBER } from '@/lib/whatsapp';
import { EMAIL } from '@/lib/config';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter an email address we can reply to'),
  company: z.string().optional(),
  service: z.string().optional(),
  message: z
    .string()
    .min(20, 'A few sentences help us prepare (at least 20 characters)')
    .max(5000, 'Please keep it under 5,000 characters'),
  /** Hidden from people. Only bots fill it. */
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function compose(d: FormData) {
  return [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    d.company ? `Company: ${d.company}` : null,
    d.service ? `Interest: ${d.service}` : null,
    '',
    d.message,
  ]
    .filter((l): l is string => l !== null)
    .join('\n');
}

/**
 * "Send message" posts to /api/enquiry (worker/index.mjs), which emails the
 * studio; the site keeps no copy. If that fails, the page says so and offers
 * the visitor's own email app, WhatsApp, or the text to copy, so an enquiry is
 * never shown as sent when it was not.
 */
export default function Contact() {
  const [sent, setSent] = useState<'sent' | 'failed' | 'email' | 'whatsapp' | null>(null);
  const [sending, setSending] = useState(false);
  const [prepared, setPrepared] = useState('');
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  // A service page can link here as /contact?service=<slug>. Read after mount: the page is prerendered.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const offer = OFFERS.find((o) => o.slug === slug);
    if (offer) setValue('service', offer.name);
  }, [setValue]);

  const showPrepared = (d: FormData, channel: 'failed' | 'email' | 'whatsapp') => {
    setPrepared(compose(d));
    setCopied(null);
    setSent(channel);
  };
  const copyPrepared = async () => {
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };

  const send = handleSubmit(async (d) => {
    setSending(true);
    setSent(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(d),
        signal: AbortSignal.timeout(20000),
      });
      const body = (await res.json()) as { ok?: boolean };
      if (!res.ok || body.ok !== true) throw new Error('not delivered');
      setSent('sent');
      reset();
    } catch {
      showPrepared(d, 'failed');
    } finally {
      setSending(false);
    }
  });
  const byEmail = handleSubmit((d) => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(compose(d))}`;
    showPrepared(d, 'email');
  });
  const byWhatsApp = handleSubmit((d) => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(compose(d))}`, '_blank', 'noopener,noreferrer');
    showPrepared(d, 'whatsapp');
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
          <form onSubmit={send} noValidate className="space-y-6">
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
              Email
              <input {...register('email')} type="email" autoComplete="email" className={field} />
              {errors.email && <span className={error}>{errors.email.message}</span>}
            </label>
            <div className="hidden" aria-hidden="true">
              <label>
                Leave this empty
                <input {...register('website')} tabIndex={-1} autoComplete="off" />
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
              Please do not include passwords, keys or sensitive personal data. We use what you send only to answer
              your enquiry. It reaches our mailbox by email; the website keeps no copy.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white hover:bg-brand disabled:opacity-60"
              >
                {sending ? 'Sending…' : 'Send message'}
              </button>
              <button type="button" onClick={byEmail} className="rounded-full border border-ink/15 px-7 py-3.5 text-[15px] font-medium hover:border-ink/40">
                Use my email app
              </button>
              <button type="button" onClick={byWhatsApp} className="rounded-full border border-ink/15 px-7 py-3.5 text-[15px] font-medium hover:border-ink/40">
                Use WhatsApp
              </button>
            </div>
            {sent === 'sent' && (
              <p role="status" className="rounded-xl bg-blue-50 px-5 py-4 text-sm leading-relaxed text-ink">
                <strong>Your message is sent.</strong> We reply on business days, to the email address you gave.
              </p>
            )}
            {sent && sent !== 'sent' && (
              <div role="status" className="space-y-4 rounded-xl bg-blue-50 px-5 py-4 text-sm leading-relaxed text-ink">
                <p>
                  <strong>{sent === 'failed' ? 'Your message was not sent.' : 'One more step: your message is not sent yet.'}</strong>{' '}
                  {sent === 'failed' && 'The form could not deliver it. Use your email app or WhatsApp with the buttons above.'}
                  {sent === 'email' && 'Your email app should now be open with the text filled in. Press send there.'}
                  {sent === 'whatsapp' && 'WhatsApp should now be open in a new tab. Press send there.'}
                </p>
                <p>
                  {sent === 'failed' ? 'Or copy' : 'Nothing opened? Copy'} the text below and email it to{' '}
                  <a href={`mailto:${EMAIL}`} className="font-medium underline">
                    {EMAIL}
                  </a>
                  .
                </p>
                <textarea
                  readOnly
                  rows={6}
                  value={prepared}
                  aria-label="Your message"
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-lg border border-ink/15 bg-white px-3 py-2 text-[15px]"
                />
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={copyPrepared}
                    className="rounded-full border border-ink/15 bg-white px-5 py-2 font-medium hover:border-ink/40"
                  >
                    Copy message
                  </button>
                  {copied === 'yes' && <span>Copied.</span>}
                  {copied === 'no' && <span>Could not copy. Select the text above and copy it.</span>}
                </div>
              </div>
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
