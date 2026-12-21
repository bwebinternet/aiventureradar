import { money } from './format';
// Newspaper-style headline for a round, e.g. "Example Labs raises $85M in Series B"
export const headline = r => {
  const n = r.companyObj?.name || r.company;
  if (!r.amount_usd) return `${n} closes ${r.round} round`;
  if (r.round === 'Debt') return `${n} secures ${money(r.amount_usd)} in debt financing`;
  if (r.round === 'Other' || r.round === 'Growth') return `${n} raises ${money(r.amount_usd)}`;
  return `${n} raises ${money(r.amount_usd)} in ${r.round}`;
};

// Dachzeile ohne Sammel-Labels wie "Other AI" / "Other"
export const kicker = (...parts) => parts.filter(x => x && !/^Other( AI)?$/.test(x)).join(' · ');
