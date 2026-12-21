import { money, date } from '../lib/format';

export default function RoundCard({ r }) {
  return (
    <article className="rc">
      <div className="rc-top"><span className="amt">{money(r.amount_usd)}</span><span className="pill">{r.round}</span></div>
      <h3><a href={`/companies/${r.company}/`}>{r.companyObj?.name}</a></h3>
      <p>{r.summary}</p>
      <div className="meta">
        {r.leadObjs.length > 0 && <>Led by {r.leadObjs.map((i, n) => <span key={i.slug}>{n > 0 && ', '}<a href={`/investors/${i.slug}/`}>{i.name}</a></span>)} · </>}
        {r.companyObj?.category} · {date(r.date)}
      </div>
    </article>
  );
}
