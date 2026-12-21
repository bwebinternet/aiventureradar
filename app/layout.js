// Fonts are self-hosted (no connection to Google Fonts)
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { SITE, rounds } from '../lib/data';
import { money } from '../lib/format';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'AI Venture Radar – AI startup funding rounds, tracked daily', template: '%s | AI Venture Radar' },
  description: 'Every AI startup funding round, with the investors behind it. Updated daily from public announcements and filings.',
  openGraph: { siteName: 'AI Venture Radar', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  const latest = rounds.slice(0, 6);
  return (
    <html lang="en">
      <body>
        {SITE.sample && <div className="sample">Preview with sample data – all companies and rounds shown are fictional placeholders.</div>}
        <header className="mast"><div className="w">
          <a className="logo" href="/"><i aria-hidden="true" />AI Venture Radar</a>
          <nav><a href="/funding/">Funding rounds</a><a href="/companies/">Companies</a><a href="/investors/">Investors</a><a href="/weekly/">Weekly</a></nav>
        </div></header>
        <div className="ticker" aria-label="Latest rounds"><div className="w">
          {latest.map(r => <span key={r.id}><b>{r.companyObj?.name}</b> {r.round} <em>{money(r.amount_usd)}</em></span>)}
        </div></div>
        {children}
        <footer className="foot"><div className="w">
          <div><b>AI Venture Radar</b><p>Tracking who funds artificial intelligence. Updated daily.</p></div>
          <div><b>Method</b><p>Rounds are collected from public announcements and filings, summarised in our own words and linked to their sources. Amounts as reported; check the source before relying on a figure.</p></div>
          <div><b>Legal</b><p><a href="/about/">About</a> · <a href="/imprint/">Imprint</a> · <a href="/privacy/">Privacy</a></p></div>
        </div></footer>
      </body>
    </html>
  );
}
