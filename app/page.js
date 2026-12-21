import RoundCard from '../components/RoundCard';
import { rounds, weeks, companies, investors, SITE } from '../lib/data';
import { money } from '../lib/format';

export default function Home() {
  const last30 = rounds.filter(r => r.date >= new Date(new Date(SITE.updated) - 30 * 864e5).toISOString().slice(0, 10));
  const total = last30.reduce((s, r) => s + (r.amount_usd || 0), 0);
  const week = weeks[0];
  return (
    <main>
      <div className="w">
        <section className="hero">
          <div>
            <div className="kicker">AI funding tracker</div>
            <h1 style={{ marginTop: 14 }}>Who is funding <em>AI</em> right now.</h1>
            <p>Every AI startup round, the investors behind it and what the money is for – collected daily from public announcements and filings.</p>
          </div>
          <div className="stats">
            <div className="stat"><b>{last30.length}</b><span>rounds in the last 30 days</span></div>
            <div className="stat"><b>{money(total)}</b><span>raised in the last 30 days</span></div>
            <div className="stat"><b>{companies.length}</b><span>companies tracked</span></div>
            <div className="stat"><b>{investors.length}</b><span>investors tracked</span></div>
          </div>
        </section>
      </div>
      <section className="sec" style={{ paddingTop: 16 }}><div className="w">
        <div className="sec-h"><h2>Latest rounds</h2><a href="/funding/">All rounds →</a></div>
        <div className="rounds">{rounds.slice(0, 9).map(r => <RoundCard key={r.id} r={r} />)}</div>
      </div></section>
      {week && <section className="sec"><div className="w">
        <div className="sec-h"><h2>This week on the radar</h2><a href="/weekly/">All weekly digests →</a></div>
        <a href={`/weekly/${week.slug}/`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: 30, maxWidth: '24ch' }}>{week.title}</h3>
          <p className="prose" style={{ font: '400 19px/1.6 var(--serif)', color: 'var(--soft)' }}>{week.intro}</p>
        </a>
      </div></section>}
    </main>
  );
}
