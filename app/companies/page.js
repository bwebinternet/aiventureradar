import { companies, roundsFor, categories } from '../../lib/data';
import { money } from '../../lib/format';

export const metadata = { title: 'AI companies', description: 'AI startups and their funding history, grouped by category.' };

export default function Companies() {
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Directory</div>
      <h1 style={{ fontSize: 'clamp(36px,5vw,56px)', margin: '12px 0 28px' }}>AI companies</h1>
      {categories.map(cat => (
        <section key={cat} style={{ marginBottom: 40 }}>
          <div className="sec-h"><h2>{cat}</h2></div>
          <div className="chips">{companies.filter(c => c.category === cat).map(c => {
            const total = roundsFor(c.slug).reduce((s, r) => s + (r.amount_usd || 0), 0);
            return <a key={c.slug} className="chip" href={`/companies/${c.slug}/`}>{c.name} <span className="soft mono">{money(total)}</span></a>;
          })}</div>
        </section>
      ))}
    </div></main>
  );
}
