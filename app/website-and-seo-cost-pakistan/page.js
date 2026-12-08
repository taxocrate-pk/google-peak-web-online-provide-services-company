import Link from 'next/link';
import { site } from '@/data/site';

const PATH = '/website-and-seo-cost-pakistan/';
const URL = `${site.url}${PATH}`;
// This page uses the Pakistan website-package WhatsApp line (owner-approved, 26 Nov 2026).
const WA = 'https://wa.me/923026644789?text=' + encodeURIComponent('Hi Google Peak, I want to know the fees for a website and SEO.');
const WA_TEXT = '0302-6644789';

const TITLE = 'Website + SEO Cost in Pakistan: Fees to Build a Site and Get Found | Google Peak';
const DESC = 'What a website and SEO cost in Pakistan: website packages from Rs 25,000 with Google Business Profile, SEO from Rs 8,000 per month, content and what to budget for year one and after.';
const H1 = 'Website + SEO Cost in Pakistan — What It Takes to Get Built and Get Found';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH },
};

const fees = [
  ['Starter website package', 'Rs 25,000', 25000, '5-page website, domain + hosting for 1 year, sole proprietorship registration, NTN, Google Business Profile, WhatsApp button'],
  ['Business package', 'Rs 35,000', 35000, 'Everything in Starter + catalogue of up to 50 products, logo, basic SEO, Facebook / Instagram setup'],
  ['Online Store', 'Rs 50,000', 50000, 'Everything in Business + online store with cart, JazzCash / Easypaisa / bank payment guidance, up to 100 products'],
  ['SEO', 'from Rs 8,000 per month', 8000, 'Ongoing on-page SEO, Google Business Profile updates and content for a small business website'],
  ['Annual renewal', 'Rs 15,000 / 20,000 / 25,000', null, 'Starter / Business / Online Store: domain, hosting and small changes'],
  ['Separate maintenance', 'from Rs 1,200 per month', null, 'For websites not on a package. Included in the renewal for package clients.'],
];

const faq = [
  ['How much does a website with SEO cost in Pakistan?', 'Our website packages start at Rs 25,000 and include a Google Business Profile. The Business package at Rs 35,000 adds basic SEO set-up. Ongoing SEO starts from Rs 8,000 per month. For example, a Starter website plus SEO from Rs 8,000 a month comes to Rs 121,000 for the first year.'],
  ['Do I need monthly SEO, or is the set-up enough?', 'The set-up gets your website and Google Business Profile ready for Google. Monthly SEO is for businesses in competitive areas that want to keep adding content, fixing issues and building visibility over time. Many small businesses start with the set-up and add monthly SEO later.'],
  ['How soon will my website appear on Google?', 'Your website is ready 2–3 working days after we receive your details, pictures and product list. How long Google takes to show it, and where it ranks, depends on Google and on your competition. No one can honestly guarantee a ranking or a date.'],
  ['Is the Google Business Profile included?', 'Yes. Every website package includes setting up your Google Business Profile so you can appear on Google Search and Google Maps. Verification is done through Google’s own process.'],
  ['What is included in basic SEO?', 'Page titles and descriptions, a sitemap, Google Search Console set-up, clean headings and mobile-friendly pages. It is included in the Business and Online Store packages.'],
  ['Are government fees included?', 'Government fees (for example PKNIC or FBR), if any, are charged separately.'],
  ['Can you guarantee first position on Google?', 'No. We do not promise rankings, traffic or sales. We report what we did and where you appear each month, so you can judge the results yourself.'],
];

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Website and SEO for small businesses in Pakistan',
    serviceType: 'Website design and search engine optimisation',
    description: DESC,
    url: URL,
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    provider: { '@type': 'Organization', name: site.name, url: site.url },
    offers: [
      ...fees.slice(0, 3).map(([name, , price, what]) => ({ '@type': 'Offer', name, description: what, price: String(price), priceCurrency: 'PKR', url: `${URL}#fees` })),
      {
        '@type': 'Offer',
        name: 'SEO',
        description: fees[3][3],
        priceCurrency: 'PKR',
        url: `${URL}#fees`,
        priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 8000, priceCurrency: 'PKR', unitText: 'MONTH' },
      },
    ],
  },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Website + SEO fees</p>
          <h1>{H1}</h1>
          <p className="lead">
            A website that nobody finds is just an expense. This page sets out the two costs every small business in Pakistan should plan together: building the website, and getting it found on Google Search and Google Maps — with our fees for each.
          </p>
          <div className="cta-row">
            <a className="btn" href={WA} target="_blank" rel="noopener">WhatsApp {WA_TEXT}</a>
            <a className="btn btn-ghost" href="#fees">See the fees</a>
          </div>
        </div>
      </section>

      <div className="wrap content-grid">
        <article className="content">
          <h2>Two costs, one goal</h2>
          <p>
            Most quotes in Pakistan cover only one half. A web designer builds the site and hands it over; an SEO agency later finds the site has no page titles, no sitemap and no Google Business Profile, and charges to fix the basics. Agency-built small business websites commonly cost Rs 25,000–50,000 or more for the website alone, and e-commerce builds often run into several lakh. Planning the website and its visibility together usually costs less and avoids paying twice.
          </p>
          <p>Here is what each part involves and what it costs with us.</p>

          <h2 id="fees">Our fees for website and SEO</h2>
          <table>
            <thead>
              <tr><th>Service</th><th>Fee</th><th>What is included</th></tr>
            </thead>
            <tbody>
              {fees.map(([name, fee, , what]) => (
                <tr key={name}>
                  <td><strong>{name}</strong></td>
                  <td style={{ whiteSpace: 'nowrap' }}><strong>{fee}</strong></td>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            All fees in Pakistani rupees. Government fees (PKNIC, FBR etc.), if any, are charged separately. Larger stores start from Rs 90,000 and corporate or custom websites from Rs 120,000, with the timeline agreed after scoping.
          </p>

          <h2>Part 1: The website</h2>
          <p>
            For a small business, the website has three jobs: explain what you do, prove you are real, and make contacting you easy. Five clear pages usually do that — Home, About, Services or Products, a gallery, and Contact with a WhatsApp button. That is what our Starter package covers, along with your domain and a year of hosting.
          </p>
          <p>
            From an SEO point of view, how the site is built matters as much as how it looks. Google needs fast, mobile-friendly pages with one clear topic each, proper headings, and titles and descriptions that match what people search. Fixing these after launch costs extra; building them in from the start does not. Your website is ready 2–3 working days after we receive your details, pictures and product list.
          </p>

          <h2>Part 2: Getting found on Google</h2>
          <h3>Google Business Profile</h3>
          <p>
            For local searches — “tailor near me”, “dentist in Gulshan” — the map results often appear above the websites. Your Google Business Profile is what shows there: your name, category, hours, photos, reviews and a link to your website. Every one of our website packages includes setting it up, because for many local businesses it brings more enquiries than the website itself.
          </p>
          <h3>Basic SEO set-up</h3>
          <p>
            The Business and Online Store packages include basic SEO: page titles and descriptions, a sitemap, Google Search Console and clean page structure. This is the foundation Google needs to understand and list your pages. It is a one-time job done when the site is built.
          </p>
          <h3>Monthly SEO</h3>
          <p>
            Set-up is a starting point. In competitive areas, staying visible means regular work: adding pages for the services and areas you cover, posting updates to your Google Business Profile, asking customers for reviews, fixing technical issues and checking what people search for. Our SEO starts from Rs 8,000 per month for a small business website. Businesses that need full local SEO and Google Maps management across several areas or branches can see our <Link href="/search-engine-optimization/">local SEO services</Link>.
          </p>
          <h3>Content</h3>
          <p>
            Google ranks pages, not businesses. If you want to appear for “AC repair in Lahore”, you need a page that properly answers that search. Content is often the largest hidden cost of SEO. We keep it small for new businesses: your five pages are written around the searches that matter most, and monthly SEO adds pages gradually rather than all at once.
          </p>

          <h2>What to budget: two simple examples</h2>
          <p>These are worked examples using our fees, not promises of results.</p>
          <ul>
            <li>
              <strong>A new service business</strong> (salon, tutor, repair shop): Starter website Rs 25,000 with Google Business Profile included. If it adds SEO from Rs 8,000 a month, year one comes to Rs 121,000. From year two: renewal Rs 15,000 plus any SEO it keeps.
            </li>
            <li>
              <strong>A shop with products</strong>: Business package Rs 35,000 with a 50-product catalogue and basic SEO already set up. Some shops run on that alone for the first months and add monthly SEO once they know which products sell. From year two: renewal Rs 20,000.
            </li>
          </ul>

          <h2>How to judge any website + SEO quote</h2>
          <ul>
            <li>Does the website fee include the domain, hosting and Google Business Profile?</li>
            <li>Are page titles, a sitemap and Search Console set up at launch, or charged later?</li>
            <li>For monthly SEO, what exactly is done each month, and how is it reported?</li>
            <li>Does anyone promise “guaranteed first page”? Treat that as a warning sign.</li>
            <li>What does the second year cost?</li>
          </ul>

          <h2>Get a fee for your business</h2>
          <p>
            Send us your business name, city and what you sell on WhatsApp <a href={WA} target="_blank" rel="noopener">{WA_TEXT}</a>. We will tell you which package fits and whether monthly SEO makes sense for you yet. Package details are also on our <Link href="/web-development/">business website package</Link> page.
          </p>

          <section className="faq">
            <h2>Frequently Asked Questions</h2>
            {faq.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </section>

          <section>
            <h3>Related Google Peak Pages</h3>
            <ul>
              <li><Link href="/web-development/">Business Website Package</Link></li>
              <li><Link href="/google-business-profile/">Google Business Profile</Link></li>
              <li><Link href="/search-engine-optimization/">Local SEO Services</Link></li>
            </ul>
          </section>
        </article>
        <aside className="side">
          <div className="side-box">
            <h3>Website + SEO fees</h3>
            <p>Website from Rs 25,000 with Google Business Profile. SEO from Rs 8,000 per month.</p>
            <a className="btn" href={WA} target="_blank" rel="noopener">WhatsApp {WA_TEXT}</a>
          </div>
        </aside>
      </div>
    </>
  );
}
