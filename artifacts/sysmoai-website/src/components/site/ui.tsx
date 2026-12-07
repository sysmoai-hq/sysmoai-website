import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Layout + typography primitives for the 2026-12 premium design. */

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-6 md:px-10', className)}>{children}</div>;
}

export function Section({
  id,
  tone = 'paper',
  className,
  children,
}: {
  id?: string;
  tone?: 'paper' | 'white' | 'night';
  className?: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === 'night' ? 'bg-night text-white' : tone === 'white' ? 'bg-white text-ink' : 'bg-paper text-ink';
  return (
    <section id={id} className={cn('py-20 md:py-28', toneClass, className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={cn(
        'mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]',
        light ? 'text-blue-300' : 'text-brand',
      )}
    >
      <span className={cn('h-px w-6', light ? 'bg-blue-300/60' : 'bg-brand/60')} aria-hidden />
      {children}
    </p>
  );
}

export function H2({ children, light = false, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <h2
      className={cn(
        'font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-[44px]',
        light ? 'text-white' : 'text-ink',
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, light = false, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed', light ? 'text-slate-300' : 'text-ink-soft', className)}>
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'ghost-light';
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = 'primary', external, className }: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2';
  const styles = {
    primary: 'bg-ink text-white hover:bg-brand',
    secondary: 'border border-ink/15 bg-white text-ink hover:border-ink/40',
    light: 'bg-white text-ink hover:bg-blue-50',
    'ghost-light': 'border border-white/20 text-white hover:border-white/60',
  }[variant];
  const content = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </>
  );
  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={cn(base, styles, className)} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline',
        light ? 'text-white' : 'text-ink',
      )}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/** Page hero used by inner pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-night pb-20 pt-36 text-white md:pb-24 md:pt-44">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{lead}</p>}
        {children && <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div>}
      </Container>
    </section>
  );
}

/** Closing call to action used at the end of most pages. */
export function ClosingCta({
  title = 'Tell us what you want to improve.',
  body = 'Start with a 30-minute discovery call. If we are not the right fit, we will say so — and point you to what is.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-night py-24 text-white md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow light>Next step</Eyebrow>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-[56px]">{title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{body}</p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <ButtonLink href="/contact" variant="light">
              Book a discovery call
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
