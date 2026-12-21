import RoundItem from '../components/RoundItem';
import { rounds, weeks, companies, investors, SITE } from '../lib/data';
import { money, date } from '../lib/format';
import { headline, kicker } from '../lib/headline';

export default function Home() {
  const since = new Date(new Date(SITE.updated) - 30 * 864e5).toISOString().slice(0, 10);
  const last30 = rounds.filter(r => r.date >= since);
  const total = last30.reduce((s, r) => s + (r.amount_usd || 0), 0);
  // Lead story: the largest round of the last 7 days, otherwise the newest
  const since7 = new Date(new Date(SITE.updated) - 7 * 864e5).toISOString().slice(0, 10);
  const recent = rounds.filter(r => r.date >= since7);
  const top = [...(recent.length ? recent : rounds)].sort((a, b) => (b.amount_usd || 0) - (a.amount_usd || 0))[0];
  const rest = rounds.filter(r => r !== top).slice(0, 9);
  const week = weeks[0];
  return (
    <main>
      <div className="w">
        {top && <section className="front">
          <div className="lead-story">
            <div className="kicker">{kicker('Largest round this week', top.companyObj?.category)}</div>
            <h1><a href={`/companies/${top.company}/`}>{headline(top)}</a></h1>
            <p className="deck">{top.summary}</p>
            <div className="meta">
              {top.leadObjs.length > 0 && <>Led by {top.leadObjs.map((i, n) => <span key={i.slug}>{n > 0 && ', '}<a href={`/investors/${i.slug}/`}>{i.name}</a></span>)}. </>}
              {date(top.date)}
            </div>
          </div>
          <aside className="side">
            <h2>The last 30 days</h2>
            <dl className="figs">
              <div><dt>Rounds recorded</dt><dd>{last30.length}</dd></div>
              <div><dt>Capital raised</dt><dd>{money(total)}</dd></div>
              <div><dt>Companies on file</dt><dd>{companies.length}</dd></div>
              <div><dt>Investors on file</dt><dd>{investors.length}</dd></div>
            </dl>
            <p>Figures as announced by the companies or their investors. Undisclosed amounts are not counted.</p>
          </aside>
        </section>}
      </div>
      <section className="sec" style={{ paddingTop: 24 }}><div className="w">
        <div className="sec-h"><h2>Latest rounds</h2><a href="/funding/">Full table →</a></div>
        <div className="cols">{rest.map(r => <RoundItem key={r.id} r={r} />)}</div>
      </div></section>
      {week && <section className="sec" style={{ paddingTop: 0 }}><div className="w">
        <div className="sec-h"><h2>The week</h2><a href="/weekly/">Earlier weeks →</a></div>
        <div className="prose">
          <h3 style={{ fontSize: 34, marginBottom: 12 }}><a href={`/weekly/${week.slug}/`} style={{ textDecoration: 'none' }}>{week.title}</a></h3>
          <p className="soft">{week.intro.split('\n\n')[0]}</p>
        </div>
      </div></section>}
    </main>
  );
}
