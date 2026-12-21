import { companies, roundsFor, categories } from '../../lib/data';
import { money } from '../../lib/format';

export const metadata = { title: 'AI companies', description: 'AI startups and their funding history, grouped by category.' };

export default function Companies() {
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Directory</div>
      <h1 className="page-title">AI companies</h1>
      {categories.map(cat => (
        <section key={cat} style={{ marginBottom: 36 }}>
          <div className="sec-h"><h2>{cat}</h2></div>
          <ul className="names">{companies.filter(c => c.category === cat).map(c => {
            const total = roundsFor(c.slug).reduce((s, r) => s + (r.amount_usd || 0), 0);
            return <li key={c.slug}><a href={`/companies/${c.slug}/`}>{c.name}</a><span>{money(total)}</span></li>;
          })}</ul>
        </section>
      ))}
    </div></main>
  );
}
