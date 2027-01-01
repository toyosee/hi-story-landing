import { renderToString } from 'react-dom/server';
import { FAQS, OWNER } from './content';
import { ComingSoon } from './pages/ComingSoon';
import { Landing } from './pages/Landing';
import { NotFound } from './pages/NotFound';

/** The finished markup for each page, and the FAQ in the form search engines read. */
export const pages = {
  'index.html': { path: '/', html: renderToString(<Landing />) },
  'coming-soon.html': { path: '/coming-soon', html: renderToString(<ComingSoon />) },
  '404.html': { path: null, html: renderToString(<NotFound />) },
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: OWNER.name, url: OWNER.url },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};
