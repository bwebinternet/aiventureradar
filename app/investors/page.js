import { investors, roundsBy } from '../../lib/data';

export const metadata = { title: 'AI investors', description: 'Venture capital firms, growth funds and angels backing AI startups – ranked by number of tracked AI rounds.' };

export default function Investors() {
  const list = investors.map(i => ({ ...i, n: roundsBy(i.slug).length })).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Directory</div>
      <h1 style={{ fontSize: 'clamp(36px,5vw,56px)', margin: '12px 0 28px' }}>Most active AI investors</h1>
      <div className="tbl-wrap"><table className="tbl">
        <thead><tr><th>Investor</th><th>Type</th><th className="num">AI rounds tracked</th></tr></thead>
        <tbody>{list.map(i => <tr key={i.slug}><td><a href={`/investors/${i.slug}/`}>{i.name}</a></td><td className="soft">{i.type}</td><td className="num">{i.n}</td></tr>)}</tbody>
      </table></div>
    </div></main>
  );
}
