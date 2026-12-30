import Link from 'next/link';
import { site, nav } from '@/data/site';
const guides = [
  ['/google-search-updates-december-2026/', 'December 2026 Google Search Updates'],
  ['/what-is-seo-is-seo-important-how-does-seo-work-learn-seo/', 'What is SEO?'],
  ['/what-is-backlinking-and-how-to-do-it/', 'How to Build Backlinks'],
  ['/google-search-console-guide-for-business-owners/', 'Google Search Console Guide'],
  ['/article-rewriting-what-is-article-rewriting-article-rewriting-ai-tools/', 'Article Rewriting'],
  ['/what-is-google-peak/', 'What is Google Peak?'],
];
export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div><p className="logo"><img src="/google-peak-logo.webp" alt="Google Peak logo" width="206" height="40" style={{ height: 40, width: "auto" }} /></p><p>{site.tagline} — for clinics, lawyers, restaurants, schools and shops across Pakistan.</p></div>
        <div><h4>Services</h4>{nav.slice(0, 6).map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/legal-websites-for-rent/">Legal Websites for Rent</Link></div>
        <div><h4>Guides</h4>{guides.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</div>
        <div><h4>Contact</h4><p>{site.address}</p><p className="small">Visits by appointment only. Message us on WhatsApp before visiting; we do not accept walk-in visitors or job applications without an appointment.</p><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp {site.phone}</a></div>
      </div>
      <p className="wrap copy">A Digitocrate group company · <a href="https://kitzaini.com/">KitZaini</a><br />© 2022–{new Date().getFullYear()} Google Peak. All rights reserved.</p>
    </footer>
  );
}
