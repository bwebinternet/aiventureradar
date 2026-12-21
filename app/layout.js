// Fonts are self-hosted (no connection to Google Fonts)
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/inter-tight';
import './globals.css';
import { SITE } from '../lib/data';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'AI Venture Radar – AI startup funding rounds, tracked daily', template: '%s | AI Venture Radar' },
  description: 'Every AI startup funding round, with the investors behind it. Updated daily from public announcements and filings.',
  openGraph: { siteName: 'AI Venture Radar', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

const longDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {SITE.sample && <div className="sample">Preview with sample data – all companies and rounds shown are fictional placeholders.</div>}
        <header className="mast"><div className="w">
          <div className="dateline"><span>Last updated {longDate(SITE.updated)}</span><span>Funding data from public announcements and filings</span></div>
          <a className="wordmark" href="/">AI Venture Radar</a>
          <p className="motto">The record of who funds artificial intelligence</p>
          <nav><a href="/">Front page</a><a href="/funding/">Funding rounds</a><a href="/companies/">Companies</a><a href="/investors/">Investors</a><a href="/weekly/">The week</a></nav>
        </div></header>
        {children}
        <footer className="foot"><div className="w">
          <div><b>AI Venture Radar</b><p>The record of who funds artificial intelligence. Updated every morning.</p></div>
          <div><b>Method</b><p>Rounds are collected from public announcements and filings, summarised in our own words and linked to their sources. Amounts as reported; check the source before relying on a figure.</p></div>
          <div><b>Legal</b><p><a href="/about/">About</a> · <a href="/imprint/">Imprint</a> · <a href="/privacy/">Privacy</a></p></div>
        </div></footer>
      </body>
    </html>
  );
}
