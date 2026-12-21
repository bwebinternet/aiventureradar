import RoundCard from '../../../components/RoundCard';
import { investors, investorMap, roundsBy } from '../../../lib/data';
import { money } from '../../../lib/format';

export const dynamicParams = false;
export const generateStaticParams = () => investors.map(i => ({ slug: i.slug }));

export async function generateMetadata({ params }) {
  const i = investorMap[(await params).slug];
  const n = roundsBy(i.slug).length;
  return {
    title: `${i.name} AI portfolio and investments`,
    description: `${n} AI funding round${n === 1 ? '' : 's'} with ${i.name}: companies, stages, amounts and co-investors.`,
    alternates: { canonical: `/investors/${i.slug}/` },
  };
}

export default async function Investor({ params }) {
  const i = investorMap[(await params).slug];
  const rs = roundsBy(i.slug);
  const led = rs.filter(r => r.lead?.includes(i.slug)).length;
  const co = [...new Map(rs.flatMap(r => r.investorObjs).filter(x => x.slug !== i.slug).map(x => [x.slug, x])).values()];
  return (
    <main>
      <div className="w">
        <section className="prof">
          <div>
            <div className="kicker">{i.type}</div>
            <h1>{i.name}</h1>
            <p className="lead">AI investments by {i.name} tracked on AI Venture Radar.</p>
          </div>
          <dl className="facts">
            <div><dt>AI rounds</dt><dd>{rs.length}</dd></div>
            <div><dt>Rounds led</dt><dd>{led}</dd></div>
            <div><dt>Capital in these rounds</dt><dd className="mono">{money(rs.reduce((s, r) => s + (r.amount_usd || 0), 0))}</dd></div>
          </dl>
        </section>
      </div>
      <section className="sec"><div className="w">
        <div className="sec-h"><h2>Portfolio rounds</h2></div>
        <div className="rounds">{rs.map(r => <RoundCard key={r.id} r={r} />)}</div>
        {co.length > 0 && <>
          <div className="sec-h" style={{ marginTop: 48 }}><h2>Frequent co-investors</h2></div>
          <div className="chips">{co.map(x => <a key={x.slug} className="chip" href={`/investors/${x.slug}/`}>{x.name}</a>)}</div>
        </>}
      </div></section>
    </main>
  );
}
