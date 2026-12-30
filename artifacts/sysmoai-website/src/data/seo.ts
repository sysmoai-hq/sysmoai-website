/** Build-time SEO (static HTML + sitemap). Titles live in seoRuntime.ts. */
import { blogPosts } from './blogPosts';
import { SERVICE_PAGES } from './offers';
import { priceFor } from './prices';
import { runtimeSeoConfig, SITE_URL, OG_IMAGE, blogTitle } from './seoRuntime';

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
// The only prices in the structured data are the two in prices.ts, on their own service pages.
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

const WEBSITE_SCHEMA: SeoSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SYSmoAI',
  url: `${SITE_URL}/`,
  publisher: { '@type': 'ProfessionalService', name: 'SYSmoAI', url: SITE_URL },
};

function breadcrumbs(items: [name: string, path: string][]): SeoSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

const staticRoutes: Record<string, RouteSeo> = Object.fromEntries(
  Object.entries(runtimeSeoConfig).map(([path, seo]) => {
    const offer = SERVICE_PAGES.find((o) => path === `/services/${o.slug}`);
    const schemas: SeoSchema[] = [ORG_SCHEMA];
    const price = offer && priceFor(offer.slug);
    if (path === '/') schemas.push(WEBSITE_SCHEMA);
    if (offer) {
      schemas.push(
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: offer.name,
          description: offer.summary,
          url: seo.canonical,
          provider: { '@type': 'ProfessionalService', name: 'SYSmoAI', url: SITE_URL },
          areaServed: 'Worldwide',
          ...(price && {
            offers: {
              '@type': 'Offer',
              price: price.amount,
              priceCurrency: price.currency,
              description: price.covers,
              url: seo.canonical,
              areaServed: { '@type': 'Country', name: 'Bangladesh' },
            },
          }),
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
        breadcrumbs([['Home', '/'], ['Services', '/services'], [offer.name, `/services/${offer.slug}`]]),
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
        title: blogTitle(post.title),
        description: trimDescription(post.metaDescription),
        canonical: `${SITE_URL}${path}`,
        ogType: 'article',
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.headline,
            datePublished: post.publishDate,
            author: { '@type': 'Person', name: post.author, url: `${SITE_URL}/about` },
            keywords: post.metaKeywords.join(', '),
            dateModified: post.publishDate,
            image: OG_IMAGE,
            description: trimDescription(post.metaDescription),
            publisher: { '@type': 'Organization', name: 'SYSmoAI', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` } },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          ...(post.faq.length
            ? [{
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: post.faq.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              }]
            : []),
          breadcrumbs([['Home', '/'], ['Guides', '/blog'], [post.title, path]]),
        ],
      },
    ];
  }),
);

export const seoConfig: Record<string, RouteSeo> = { ...staticRoutes, ...blogRoutes };
