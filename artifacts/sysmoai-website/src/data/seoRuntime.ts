import { blogPostsMeta } from './blogMeta';
import { SERVICE_PAGES } from './offers';

export const SITE_URL = 'https://sysmoai.com';
export const OG_IMAGE = `${SITE_URL}/opengraph.jpg`;
export const SITE_NAME = 'SYSmoAI';
export const TWITTER_HANDLE = '@sysmoai';

export interface RuntimeSeo {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
}

function page(path: string, title: string, description: string): RuntimeSeo {
  return { title, description, canonical: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}` };
}

const pages: [path: string, title: string, description: string][] = [
  ['/', 'SYSmoAI | AI Systems Studio — Assessment, Build, Operations',
    'SYSmoAI assesses, designs, builds and runs AI workflows and systems: tested against a written standard, owned by you, with people in control.'],
  ['/services', 'AI Services | SYSmoAI',
    'AI workflow assessment, build sprints, custom AI systems and agents, managed AI operations, and executive and team AI training.'],
  ['/approach', 'Our Approach to AI Delivery | SYSmoAI',
    'Written acceptance tests, human approval, data handling agreed up front, evaluation on real examples and full ownership transfer.'],
  ['/pricing', 'Engagements and Pricing | SYSmoAI',
    'How SYSmoAI engagements are priced: fixed scope, exclusions, acceptance test, running costs and terms, agreed in writing.'],
  ['/about', 'About | SYSmoAI, Led by Emon Hossain',
    'A founder-led AI systems studio in Dhaka, open to remote work with teams worldwide.'],
  ['/contact', 'Book a Discovery Call | SYSmoAI',
    'Tell us the workflow or problem. We reply on business days with questions or times for a 30-minute discovery call.'],
  ['/faq', 'Frequently Asked Questions | SYSmoAI',
    'How SYSmoAI works: engagements, pricing, ownership, data handling, timelines and working across time zones.'],
  ['/blog', 'Notes Archive | SYSmoAI',
    'Earlier articles from SYSmoAI on practical uses of AI.'],
  ['/privacy-policy', 'Privacy Policy | SYSmoAI', 'How SYSmoAI handles personal data.'],
  ['/terms-of-service', 'Terms of Service | SYSmoAI', 'Terms for using sysmoai.com and SYSmoAI services.'],
  ['/refund-policy', 'Refund Policy | SYSmoAI', 'SYSmoAI refund policy.'],
];

export const runtimeSeoConfig: Record<string, RuntimeSeo> = Object.fromEntries([
  ...pages.map(([p, t, d]) => [p, page(p, t, d)] as const),
  ...SERVICE_PAGES.map((o) => {
    const path = `/services/${o.slug}`;
    return [path, page(path, `${o.name} | SYSmoAI`, o.short)] as const;
  }),
]);

/** SEO for a known route, or undefined when the path is not a page of this site. */
export function findRuntimeSeo(location: string): RuntimeSeo | undefined {
  const path = location.split('?')[0].replace(/\/$/, '') || '/';
  const known = runtimeSeoConfig[path];
  if (known) return known;
  if (path.startsWith('/blog/')) {
    const post = blogPostsMeta.find((p) => `/blog/${p.slug}` === path);
    if (post) {
      return {
        ...page(path, `${post.title} | SYSmoAI`, post.metaDescription),
        ogType: 'article',
      };
    }
  }
  return undefined;
}

