'use client';
import { useMemo, useState } from 'react';
import { money, date } from '../lib/format';

const STAGES = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C', 'Series D+', 'Growth', 'Debt', 'Other'];

export default function FundingTable({ rows, categories }) {
  const [stage, setStage] = useState('');
  const [cat, setCat] = useState('');
  const [min, setMin] = useState('0');
  const [q, setQ] = useState('');
  const list = useMemo(() => rows.filter(r =>
    (!stage || r.round === stage || (stage === 'Series D+' && /^Series [D-Z]/.test(r.round))) &&
    (!cat || r.category === cat) &&
    (r.amount_usd ?? 0) >= Number(min) &&
    (!q || `${r.name} ${r.investors}`.toLowerCase().includes(q.toLowerCase()))
  ), [rows, stage, cat, min, q]);
  return (
    <>
      <div className="filters">
        <input type="search" placeholder="Company or investor" value={q} onChange={e => setQ(e.target.value)} aria-label="Search" />
        <select value={stage} onChange={e => setStage(e.target.value)} aria-label="Stage"><option value="">All stages</option>{STAGES.map(s => <option key={s}>{s}</option>)}</select>
        <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
        <select value={min} onChange={e => setMin(e.target.value)} aria-label="Minimum amount">
          <option value="0">Any amount</option><option value="10000000">$10M+</option><option value="50000000">$50M+</option><option value="100000000">$100M+</option><option value="1000000000">$1B+</option>
        </select>
      </div>
      <div className="tbl-wrap"><table className="tbl">
        <thead><tr><th>Date</th><th>Company</th><th>Stage</th><th className="num">Amount</th><th>Lead investors</th><th>Category</th></tr></thead>
        <tbody>{list.map(r => (
          <tr key={r.id}>
            <td className="mono" style={{ whiteSpace: 'nowrap' }}>{date(r.date)}</td>
            <td><a href={`/companies/${r.company}/`}>{r.name}</a></td>
            <td>{r.round}</td>
            <td className="num">{money(r.amount_usd)}</td>
            <td>{r.leads.map((l, n) => <span key={l.slug}>{n > 0 && ', '}<a href={`/investors/${l.slug}/`}>{l.name}</a></span>)}</td>
            <td className="soft">{r.category}</td>
          </tr>
        ))}</tbody>
      </table></div>
      <p className="soft" style={{ fontSize: 14 }}>{list.length} of {rows.length} rounds</p>
    </>
  );
}
