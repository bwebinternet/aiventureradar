import FundingTable from '../../components/FundingTable';
import { rounds, categories } from '../../lib/data';

export const metadata = { title: 'AI funding rounds', description: 'All tracked AI startup funding rounds – filter by stage, category, amount and investor.' };

export default function Funding() {
  const rows = rounds.map(r => ({
    id: r.id, date: r.date, company: r.company, name: r.companyObj?.name, round: r.round, amount_usd: r.amount_usd,
    category: r.companyObj?.category, leads: r.leadObjs.map(l => ({ slug: l.slug, name: l.name })),
    investors: r.investorObjs.map(i => i.name).join(' '),
  }));
  return (
    <main className="sec"><div className="w">
      <div className="kicker">Database</div>
      <h1 style={{ fontSize: 'clamp(36px,5vw,56px)', margin: '12px 0 28px' }}>AI funding rounds</h1>
      <FundingTable rows={rows} categories={categories} />
    </div></main>
  );
}
