import { Mail } from '../../lib/contact';

export const metadata = { title: 'About', description: 'How AI Venture Radar collects and checks AI funding data.' };

export default function About() {
  return (
    <main className="sec"><div className="w prose">
      <div className="kicker">About</div>
      <h1 style={{ fontSize: 48, margin: '12px 0 20px' }}>Tracking who funds AI</h1>
      <p>AI Venture Radar follows the money behind artificial intelligence. Every day we collect funding announcements from AI startups – from first seed cheques to billion-dollar growth rounds – and record who raised, how much, at which stage and from whom.</p>
      <h2>How the data is collected</h2>
      <p>Our pipeline reads public press releases, news reports and regulatory filings. Each announcement is checked for a company name, amount, stage and investors, merged with earlier reports of the same round and written up in a short summary of our own. Every entry links back to its source.</p>
      <h2>Limits</h2>
      <p>Amounts are reported as announced and are sometimes rounded or revised later. Undisclosed amounts are marked as such. Nothing on this site is investment advice.</p>
      <h2>Who is behind it</h2>
      <p>AI Venture Radar is published by b.web.de Internet Solutions UG in Munich, Germany. Corrections and tips: <Mail />.</p>
    </div></main>
  );
}
