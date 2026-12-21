import { weeks } from '../../lib/data';
import { date } from '../../lib/format';

export const metadata = { title: 'Weekly AI funding digest', description: 'A short weekly summary of the AI funding rounds that mattered.' };

export default function Weekly() {
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Digest</div>
      <h1 className="page-title">Weekly AI funding digest</h1>
      <ol className="chron">{weeks.map(wk => (
        <li key={wk.slug}><div className="date">{date(wk.start)}</div>
          <div><h3><a href={`/weekly/${wk.slug}/`}>{wk.title}</a></h3>
          <p className="soft">{wk.intro.split('\n\n')[0]}</p></div></li>
      ))}</ol>
    </div></main>
  );
}
