import RoundItem from '../../../components/RoundItem';
import { weeks, roundMap } from '../../../lib/data';
import { date } from '../../../lib/format';

export const dynamicParams = false;
export const generateStaticParams = () => weeks.map(w => ({ slug: w.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const wk = weeks.find(w => w.slug === slug);
  return { title: wk.title, description: wk.intro.slice(0, 155), alternates: { canonical: `/weekly/${wk.slug}/` } };
}

export default async function Week({ params }) {
  const { slug } = await params;
  const wk = weeks.find(w => w.slug === slug);
  const rs = wk.rounds.map(id => roundMap[id]).filter(Boolean);
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Week of {date(wk.start)}</div>
      <h1 className="page-title" style={{ maxWidth: '22ch', marginBottom: 18 }}>{wk.title}</h1>
      <div className="prose">{wk.intro.split('\n\n').map((p, n) => <p key={n}>{p}</p>)}</div>
      <div className="sec-h" style={{ marginTop: 32 }}><h2>Rounds this week</h2></div>
      <div className="cols">{rs.map(r => <RoundItem key={r.id} r={r} />)}</div>
    </div></main>
  );
}
