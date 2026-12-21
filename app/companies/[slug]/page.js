import { companies, companyMap, roundsFor, SITE } from '../../../lib/data';
import { money, date, country } from '../../../lib/format';

export const dynamicParams = false;
export const generateStaticParams = () => companies.map(c => ({ slug: c.slug }));

export async function generateMetadata({ params }) {
  const c = companyMap[(await params).slug];
  const rs = roundsFor(c.slug);
  const total = rs.reduce((s, r) => s + (r.amount_usd || 0), 0);
  return {
    title: `${c.name} funding: ${money(total)} raised`,
    description: `${c.name} (${c.category}) has raised ${money(total)} across ${rs.length} round${rs.length === 1 ? '' : 's'}. Investors, dates and sources.`,
    alternates: { canonical: `/companies/${c.slug}/` },
  };
}

export default async function Company({ params }) {
  const c = companyMap[(await params).slug];
  const rs = roundsFor(c.slug);
  const total = rs.reduce((s, r) => s + (r.amount_usd || 0), 0);
  const inv = [...new Map(rs.flatMap(r => r.investorObjs).map(i => [i.slug, i])).values()];
  const ld = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name, url: c.website,
    description: c.description, address: c.country ? { '@type': 'PostalAddress', addressCountry: c.country } : undefined,
    funder: inv.map(i => ({ '@type': 'Organization', name: i.name, url: `${SITE.url}/investors/${i.slug}/` })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="w">
        <section className="prof">
          <div>
            <div className="kicker">{c.category}</div>
            <h1>{c.name}</h1>
            <p className="lead">{c.description}</p>
          </div>
          <dl className="facts">
            <div><dt>Total raised</dt><dd className="mono">{money(total)}</dd></div>
            <div><dt>Rounds</dt><dd>{rs.length}</dd></div>
            <div><dt>Latest round</dt><dd>{rs[0] ? `${rs[0].round}, ${date(rs[0].date)}` : '–'}</dd></div>
            <div><dt>Country</dt><dd>{country(c.country)}</dd></div>
            {c.website && <div><dt>Website</dt><dd><a href={c.website} rel="nofollow noopener">{c.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></div>}
          </dl>
        </section>
      </div>
      <section className="sec"><div className="w" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 48 }}>
        <div>
          <div className="sec-h"><h2>Funding history</h2></div>
          <ol className="tl">{rs.map(r => (
            <li key={r.id}>
              <div className="d">{date(r.date)}</div>
              <h3>{r.round} · <span className="mono">{money(r.amount_usd)}</span></h3>
              <p>{r.summary}</p>
              <div className="src">Source: {r.sources.map((s, n) => <span key={n}>{n > 0 && ', '}<a href={s.url} rel="nofollow noopener">{s.publisher}</a></span>)}</div>
            </li>
          ))}</ol>
        </div>
        <div>
          <div className="sec-h"><h2>Investors</h2></div>
          <div className="chips">{inv.map(i => <a key={i.slug} className="chip" href={`/investors/${i.slug}/`}>{i.name}</a>)}</div>
        </div>
      </div></section>
    </main>
  );
}
