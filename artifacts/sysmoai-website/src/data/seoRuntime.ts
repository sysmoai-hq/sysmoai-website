import { blogPostsMeta } from './blogMeta';
import { SERVICE_PAGES } from './offers';
import { BUILD_SPRINT_PRICE, TEAM_TRAINING_PRICE } from './prices';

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
  ['/', 'SYSmoAI | AI Automation, Agents & Systems Studio',
    'SYSmoAI assesses, designs, builds and runs AI workflows and systems: tested against a written standard, owned by you, with people in control.'],
  ['/services', 'AI Automation & AI Agent Services | SYSmoAI',
    'AI workflow assessment, build sprints, custom AI systems and agents, managed AI operations, and executive and team AI training, each with a written scope.'],
  ['/approach', 'Our Approach to AI Delivery | SYSmoAI',
    'Written acceptance tests, human approval, data handling agreed up front, evaluation on real examples and full ownership transfer.'],
  ['/pricing', 'AI Training & Automation Prices in Bangladesh | SYSmoAI',
    `${TEAM_TRAINING_PRICE} for on-site AI training in Dhaka, ${BUILD_SPRINT_PRICE} for one automated workflow. Everything else is quoted in writing with scope and exclusions.`],
  ['/about', 'About | SYSmoAI, Led by Emon Hossain',
    'A founder-led AI systems studio in Dhaka, open to remote work with teams worldwide.'],
  ['/contact', 'Book a Discovery Call | SYSmoAI',
    'Tell us the workflow or problem. We reply on business days with questions or times for a 30-minute discovery call.'],
  ['/faq', 'Frequently Asked Questions | SYSmoAI',
    'How SYSmoAI works: engagements, pricing, ownership, data handling, timelines and working across time zones.'],
  ['/blog', 'AI Guides for Business Teams | SYSmoAI',
    'Practical guides from SYSmoAI on AI readiness, acceptable use policies, RAG assistants, agent evaluation, WhatsApp automation and choosing automation tools.'],
  ['/privacy-policy', 'Privacy Policy | SYSmoAI', 'How SYSmoAI collects, uses, stores and protects personal data from website visitors, enquiries and client engagements.'],
  ['/terms-of-service', 'Terms of Service | SYSmoAI', 'The terms that apply when you use sysmoai.com and when you engage SYSmoAI for assessments, builds, operations or training.'],
  ['/refund-policy', 'Refund Policy | SYSmoAI', 'The SYSmoAI refund policy for assessments, build sprints, managed AI operations and training engagements, and how to ask for a refund.'],
];

/** Search titles and descriptions for service pages, where the offer's own name or short line is too brief. */
const SERVICE_SEO: Record<string, [title: string, description: string]> = {
  'ai-workflow-assessment': ['AI Workflow & Readiness Assessment | SYSmoAI',
    'A fixed-scope AI readiness assessment of your costliest workflows: options compared, risks noted, and a written decision on where AI should and should not go.'],
  'build-sprint': ['AI Workflow Automation in Bangladesh, Fixed Price | SYSmoAI',
    `One repeated task automated in your own tools for ${BUILD_SPRINT_PRICE}: agreed in writing, tested on five real examples, handed over in about 10 working days.`],
  'ai-systems-and-agents': ['Custom AI Systems & Agents | SYSmoAI',
    'Custom AI systems and agents for multi-step operations: retrieval over your documents, integrations, evaluation, logging and human approval where it matters.'],
  'managed-ai-operations': ['Managed AI Services & Monitoring | SYSmoAI',
    'Managed AI operations: monitoring, fixes and monthly improvements for the AI workflows you run, with a capped scope, written reports and a named owner.'],
  'executive-ai-training': ['Corporate AI Training in Dhaka, Bangladesh | SYSmoAI',
    `Corporate AI training at your office in Dhaka: ${TEAM_TRAINING_PRICE} for a half-day session, up to 15 people. Your team finishes three of its own tasks.`],
  'n8n-automation': ['n8n Automation Consultant & Workflow Builds | SYSmoAI', ''],
  'ai-agent-development': ['AI Agent Development Services | SYSmoAI', ''],
  'rag-knowledge-assistant': ['RAG Knowledge Assistant for Business | SYSmoAI', ''],
  'whatsapp-business-automation': ['WhatsApp Business API Automation | SYSmoAI', ''],
  'ai-document-processing': ['AI Document & Invoice Processing | SYSmoAI', ''],
  'ai-lead-qualification': ['AI Lead Qualification Service | SYSmoAI', ''],
  'make-zapier-automation': ['Make.com & Zapier Automation | SYSmoAI', ''],
};

/** Blog title tag: drop the brand suffix when it would push the title past 60 characters. */
export function blogTitle(title: string): string {
  const full = `${title} | ${SITE_NAME}`;
  return full.length <= 60 ? full : title;
}

export const runtimeSeoConfig: Record<string, RuntimeSeo> = Object.fromEntries([
  ...pages.map(([p, t, d]) => [p, page(p, t, d)] as const),
  ...SERVICE_PAGES.map((o) => {
    const path = `/services/${o.slug}`;
    const [t, d] = SERVICE_SEO[o.slug] ?? [`${o.name} | SYSmoAI`, ''];
    return [path, page(path, t, d || o.short)] as const;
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
        ...page(path, blogTitle(post.title), post.metaDescription),
        ogType: 'article',
      };
    }
  }
  return undefined;
}

