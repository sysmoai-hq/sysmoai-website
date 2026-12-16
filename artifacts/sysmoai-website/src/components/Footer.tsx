import { Link } from 'wouter';
import { SYSmoAILogo } from '@/components/SYSmoAILogo';
import { SYSmoAIWordmark } from '@/components/SYSmoAIWordmark';
import { OFFERS } from '@/data/offers';
import { EMAIL } from '@/lib/config';

const COMPANY = [
  { href: '/approach', label: 'Approach' },
  { href: '/pricing', label: 'Engagements' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
  { href: '/blog', label: 'Guides' },
];

const LEGAL = [
  { href: '/privacy-policy', label: 'Privacy' },
  { href: '/terms-of-service', label: 'Terms' },
  { href: '/refund-policy', label: 'Refunds' },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-night text-slate-400">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="SYSmoAI home">
              <SYSmoAILogo size={28} variant="brand-dark" />
              <SYSmoAIWordmark darkMode size={18} />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
              An AI systems studio. We design, build and run AI workflows for companies that want them done properly.
            </p>
            <p className="mt-6 text-[15px]">
              <a href={`mailto:${EMAIL}`} className="text-white hover:underline">
                {EMAIL}
              </a>
            </p>
            <p className="mt-2 text-sm">Dhaka, Bangladesh · Open to teams worldwide</p>
          </div>

          <FooterCol title="Services" items={OFFERS.map((o) => ({ href: `/services/${o.slug}`, label: o.name }))} />
          <FooterCol title="Studio" items={COMPANY} />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {year} SYSmoAI. Systems in Motion.</p>
          <ul className="flex gap-6">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">{title}</p>
      <ul className="space-y-3 text-[15px]">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;
