import site from '../data/site.json';

export const SITE = site.site;
export const companies = site.companies;
export const investors = site.investors;
export const weeks = [...site.weeks].sort((a, b) => b.start.localeCompare(a.start));

const bySlug = list => Object.fromEntries(list.map(x => [x.slug, x]));
export const companyMap = bySlug(companies);
export const investorMap = bySlug(investors);

// Rounds, newest first, with company and investor objects attached
export const rounds = [...site.rounds]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(r => ({
    ...r,
    companyObj: companyMap[r.company],
    leadObjs: (r.lead || []).map(s => investorMap[s]).filter(Boolean),
    investorObjs: (r.investors || []).map(s => investorMap[s]).filter(Boolean),
  }));
export const roundMap = Object.fromEntries(rounds.map(r => [r.id, r]));

export const roundsFor = slug => rounds.filter(r => r.company === slug);
export const roundsBy = slug => rounds.filter(r => r.investors.includes(slug));

export const categories = [...new Set(companies.map(c => c.category))].sort();
