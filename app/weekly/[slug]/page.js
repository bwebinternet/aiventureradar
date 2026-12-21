import RoundCard from '../../../components/RoundCard';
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
      <h1 style={{ fontSize: 'clamp(34px,5vw,54px)', margin: '12px 0 20px', maxWidth: '22ch' }}>{wk.title}</h1>
      <div className="prose">{wk.intro.split('\n\n').map((p, n) => <p key={n}>{p}</p>)}</div>
      <div className="sec-h" style={{ marginTop: 32 }}><h2>Rounds this week</h2></div>
      <div className="rounds">{rs.map(r => <RoundCard key={r.id} r={r} />)}</div>
    </div></main>
  );
}
