import { weeks } from '../../lib/data';
import { date } from '../../lib/format';

export const metadata = { title: 'Weekly AI funding digest', description: 'A short weekly summary of the AI funding rounds that mattered.' };

export default function Weekly() {
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Digest</div>
      <h1 style={{ fontSize: 'clamp(36px,5vw,56px)', margin: '12px 0 28px' }}>Weekly AI funding digest</h1>
      <ol className="tl">{weeks.map(wk => (
        <li key={wk.slug}><div className="d">{date(wk.start)} – {date(wk.end)}</div>
          <h3><a href={`/weekly/${wk.slug}/`} style={{ textDecoration: 'none' }}>{wk.title}</a></h3>
          <p className="soft">{wk.intro}</p></li>
      ))}</ol>
    </div></main>
  );
}
