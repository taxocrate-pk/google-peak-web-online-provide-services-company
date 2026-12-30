import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/data/site';
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Website Design and Development | Google Peak', template: '%s' },
  description: 'Google Peak designs and builds fast, SEO-ready websites made to reach Google’s top 3.',
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
};
const org = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': site.url + '/#organization', name: site.name, url: site.url,
  telephone: site.phone, email: site.email, address: { '@type': 'PostalAddress', streetAddress: 'Supreme Corner, Gulistan-e-Jauhar', addressLocality: 'Karachi', addressCountry: 'PK' },
  areaServed: ['GB','US','CA','AE','AU','PK'], foundingDate: site.founded,
};
const website = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': site.url + '/#website', name: site.name, alternateName: 'Google Peak', url: site.url,
  publisher: { '@id': site.url + '/#organization' },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        <Header />
        <a href="/legal-websites-for-rent/" className="sidetab">Legal Websites for Rent</a>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
