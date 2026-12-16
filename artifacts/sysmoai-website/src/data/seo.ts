/** Build-time SEO (static HTML + sitemap). Titles live in seoRuntime.ts. */
import { blogPosts } from './blogPosts';
import { SERVICE_PAGES } from './offers';
import { runtimeSeoConfig, SITE_URL, OG_IMAGE } from './seoRuntime';

import { trimDescription } from './blogMetaRule';

export { SITE_URL, OG_IMAGE };

export interface SeoSchema {
  '@context': string;
  '@type': string | string[];
  [key: string]: unknown;
}

export interface RouteSeo {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  schemas?: SeoSchema[];
}

// No legal-entity type, price range or social profiles: none is verified.
export const ORG_SCHEMA: SeoSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'SYSmoAI',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: OG_IMAGE,
  description: 'AI systems studio: assessment, design, build and operation of AI workflows and systems.',
  email: 'hello@sysmoai.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  founder: { '@type': 'Person', name: 'Emon Hossain', url: `${SITE_URL}/about` },
  areaServed: 'Worldwide',
};

const staticRoutes: Record<string, RouteSeo> = Object.fromEntries(
  Object.entries(runtimeSeoConfig).map(([path, seo]) => {
    const offer = SERVICE_PAGES.find((o) => path === `/services/${o.slug}`);
    const schemas: SeoSchema[] = [ORG_SCHEMA];
    if (offer) {
      schemas.push(
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: offer.name,
          description: offer.summary,
          url: seo.canonical,
          provider: { '@type': 'ProfessionalService', name: 'SYSmoAI', url: SITE_URL },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: offer.faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      );
    }
    return [path, { ...seo, schemas }];
  }),
);

const blogRoutes: Record<string, RouteSeo> = Object.fromEntries(
  blogPosts.map((post) => {
    const path = `/blog/${post.slug}`;
    return [
      path,
      {
        title: `${post.title} | SYSmoAI`,
        description: trimDescription(post.metaDescription),
        canonical: `${SITE_URL}${path}`,
        ogType: 'article',
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.headline,
            datePublished: post.publishDate,
            author: { '@type': 'Person', name: post.author },
            publisher: { '@type': 'Organization', name: 'SYSmoAI', url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
        ],
      },
    ];
  }),
);

export const seoConfig: Record<string, RouteSeo> = { ...staticRoutes, ...blogRoutes };
