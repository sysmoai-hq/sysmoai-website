import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { SYSmoAILogo } from '@/components/SYSmoAILogo';
import { SYSmoAIWordmark } from '@/components/SYSmoAIWordmark';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/pricing', label: 'Engagements' },
  { href: '/about', label: 'About' },
];

/**
 * Pages that open with a dark hero: the header starts transparent with light
 * text there, and turns solid once the visitor scrolls.
 */
function hasDarkHero(path: string) {
  return (
    path === '/' ||
    path === '/services' ||
    path.startsWith('/services/') ||
    path === '/approach' ||
    path === '/pricing' ||
    path === '/about' ||
    path === '/faq' ||
    path === '/blog' ||
    path === '/contact'
  );
}

export function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const overDark = hasDarkHero(location) && !scrolled && !open;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        overDark ? 'bg-transparent' : 'border-b border-ink/10 bg-white/90 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center gap-2.5" aria-label="SYSmoAI home">
          <SYSmoAILogo size={30} variant={overDark ? 'brand-dark' : 'brand-light'} />
          <SYSmoAIWordmark darkMode={overDark} size={19} />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = location === item.href || location.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-[15px] transition-colors',
                  overDark ? 'text-slate-300 hover:text-white' : 'text-ink-soft hover:text-ink',
                  active && (overDark ? 'text-white' : 'text-ink'),
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={cn(
              'rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors',
              overDark ? 'bg-white text-ink hover:bg-blue-50' : 'bg-ink text-white hover:bg-brand',
            )}
          >
            Book a call
          </Link>
        </nav>

        <button
          type="button"
          className={cn('md:hidden', overDark ? 'text-white' : 'text-ink')}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-white px-6 pb-8 pt-4 md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="block border-b border-ink/5 py-4 text-lg text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="mt-6 block rounded-full bg-ink py-3.5 text-center font-medium text-white">
            Book a discovery call
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
