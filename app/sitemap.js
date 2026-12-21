import { SITE, companies, investors, weeks, roundsFor } from '../lib/data';

export const dynamic = 'force-static';

export default function sitemap() {
  const u = p => `${SITE.url}${p}`;
  return [
    { url: u('/'), changeFrequency: 'daily', priority: 1 },
    { url: u('/funding/'), changeFrequency: 'daily', priority: 0.9 },
    { url: u('/companies/'), changeFrequency: 'daily', priority: 0.7 },
    { url: u('/investors/'), changeFrequency: 'daily', priority: 0.7 },
    { url: u('/weekly/'), changeFrequency: 'weekly', priority: 0.6 },
    { url: u('/about/'), changeFrequency: 'monthly', priority: 0.3 },
    ...companies.map(c => ({ url: u(`/companies/${c.slug}/`), lastModified: roundsFor(c.slug)[0]?.date, changeFrequency: 'weekly', priority: 0.8 })),
    ...investors.map(i => ({ url: u(`/investors/${i.slug}/`), changeFrequency: 'weekly', priority: 0.6 })),
    ...weeks.map(w => ({ url: u(`/weekly/${w.slug}/`), lastModified: w.end, changeFrequency: 'monthly', priority: 0.5 })),
  ];
}
