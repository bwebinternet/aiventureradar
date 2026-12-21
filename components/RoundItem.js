import { date } from '../lib/format';
import { headline, kicker } from '../lib/headline';

export default function RoundItem({ r }) {
  return (
    <article className="item">
      <div className="kicker">{kicker(r.companyObj?.category, r.round) || 'Funding round'}</div>
      <h3><a href={`/companies/${r.company}/`}>{headline(r)}</a></h3>
      <p>{r.summary}</p>
      <div className="meta">
        {r.leadObjs.length > 0 && <>Led by {r.leadObjs.map((i, n) => <span key={i.slug}>{n > 0 && ', '}<a href={`/investors/${i.slug}/`}>{i.name}</a></span>)}. </>}
        {date(r.date)}
      </div>
    </article>
  );
}
