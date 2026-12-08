// Google Peak — Local SEO and Google Maps pages (repositioned 15 November 2026).
// Website builds moved to digitocrate.com, content writing to seocontentmaster.com,
// paid ads to googlesexpert.com (see redirects in next.config.js).
import { v, cards } from './helpers';

const industries = cards([
  ['Doctors, Clinics & Dentists', '“Dentist near me”, “skin specialist in DHA” — patients choose from the map.'],
  ['Lawyers & Law Firms', '“Family lawyer in Karachi”, “court marriage lawyer near me”. We rank our own legal sites here.'],
  ['Restaurants & Cafés', 'Photos, menu, opening hours and reviews that turn map views into orders and visits.'],
  ['Schools, Academies & Tutors', '“O level academy near me”, “Quran teacher in Gulshan”.'],
  ['Real Estate & Builders', 'Agency and project listings that appear for area-wise property searches.'],
  ['Salons, Gyms, Showrooms & Shops', 'Any business where customers walk in, call or ask for directions.'],
]);

const pricing = `<table>
<thead><tr><th>Package</th><th>What is included</th><th>Price (PKR)</th></tr></thead>
<tbody>
<tr><td><strong>Profile Setup</strong></td><td>Google Business Profile created or claimed, verified, fully optimised: categories, services, description, photos, hours, area served, first 10 posts</td><td><strong>15,000</strong> one-time</td></tr>
<tr><td><strong>Local Starter</strong></td><td>1 location, 1 city: profile management, 8 posts a month, 10 citations a month, review requests, monthly ranking report</td><td><strong>25,000</strong> / month</td></tr>
<tr><td><strong>Local Growth</strong></td><td>Everything in Starter + city and service landing pages, review replies, photo uploads, competitor tracking, Google Maps rank grid</td><td><strong>45,000</strong> / month</td></tr>
<tr><td><strong>Multi-Branch</strong></td><td>Up to 5 branches or cities, separate profile and landing page for each, branch-wise reports</td><td><strong>85,000</strong> / month</td></tr>
</tbody>
</table>
<p>No long contract — month to month. Overseas clients can pay in US dollars. We never promise a guaranteed number-one position; we show you where you rank every month on a map grid.</p>`;

const sisters = `<h2>Need a Website, Content or Google Ads?</h2>
<p>Google Peak focuses on local SEO and Google Maps. Our sister teams in the Digitocrate group handle the rest: Digitocrate builds websites and moves WordPress sites to Next.js, SEO Content Master writes SEO content, and Google’s Expert runs Google Ads and paid campaigns.</p>`;

/* ------------------------------------------------------------------ HOME */
const home = {
  slug: '',
  type: 'service',
  keyword: 'Local SEO and Google Maps ranking',
  title: 'Local SEO Services in Pakistan | Rank on Google Maps | Google Peak',
  description: 'Google Peak helps local businesses in Pakistan reach the top of Google Maps: Google Business Profile optimisation, local SEO, reviews and city pages. Plans from PKR 25,000/month.',
  eyebrow: 'Google Peak · Local SEO & Google Maps',
  h1: 'Local SEO Services in Pakistan — Reach the Peak of Google Maps',
  intro: 'When customers search “near me” or “in Karachi”, Google shows three businesses on the map first. Google Peak puts your business there — with a fully optimised Google Business Profile, reviews, local citations and city pages. For clinics, lawyers, restaurants, schools, shops and every local business in Pakistan.',
  body: `<h2>Local SEO in Pakistan: Reaching the Top of Google Maps</h2>
<h2>Why the Google Maps Top 3 Matters</h2>
<p>For local searches, Google shows a map with three businesses — the “local pack” — above the normal results. Most calls, WhatsApp messages and direction requests go to those three. If your business is not there, customers simply do not see you, even if your website is good.</p>
<p>Ranking on the map depends on three things: how <strong>relevant</strong> your profile is to the search, how <strong>close</strong> you are to the customer, and how <strong>prominent</strong> your business is online — reviews, citations, links and your website. Google Peak works on all three.</p>

<h2>What Google Peak Does</h2>
${cards([
  ['Google Business Profile', 'Setup, verification, categories, services, photos and weekly posts.', '/google-business-profile/'],
  ['Google Maps Ranking', 'Climb the map for “near me” and “in [area]” searches.', '/google-maps-ranking/'],
  ['Local SEO', 'City and service pages, citations and local links.', '/search-engine-optimization/'],
  ['Reviews & Reputation', 'More genuine reviews, professional replies, fewer surprises.', '/review-management/'],
])}

<h2>Who We Help</h2>
${industries}

<h2>How It Works</h2>
<table>
<thead><tr><th>Step</th><th>What we do</th></tr></thead>
<tbody>
<tr><td>1. Free map check</td><td>We check where you appear today for your main searches across your area</td></tr>
<tr><td>2. Fix the profile</td><td>Categories, services, description, photos, hours and contact details corrected</td></tr>
<tr><td>3. Build prominence</td><td>Citations in Pakistani directories, local links, review requests</td></tr>
<tr><td>4. Local pages</td><td>A page for each city or area you serve, linked to your profile</td></tr>
<tr><td>5. Monthly report</td><td>Map rank grid, calls, direction requests and website visits — in plain words</td></tr>
</tbody>
</table>

<h2>Local SEO Packages and Prices</h2>
${pricing}

<h2>Proof From Our Own Websites</h2>
<p>Our group runs its own network of legal and service websites — family lawyers, divorce, court marriage and tax — in Karachi, Lahore, Islamabad and other cities. Many rank in Google’s top results for competitive city searches. Every method we sell is tested on those sites first.</p>

${sisters}
`,
  faq: [
    ['How long does it take to rank on Google Maps?', 'Profile fixes can show results within a few weeks. In competitive areas of Karachi, Lahore or Islamabad, a strong position usually takes three to six months of steady work.'],
    ['Can you guarantee the number-one position?', 'No honest company can guarantee a fixed position, because Google decides and distance from the searcher matters. We show you a map rank grid every month so you can see real progress.'],
    ['Do I need a website for local SEO?', 'A profile can rank without a website, but a fast website with city and service pages helps a lot. Our sister company Digitocrate builds them.'],
    ['Is Google Business Profile free?', 'Yes, the profile itself is free from Google. You pay for the work of optimising, managing and promoting it.'],
    ['Do you work outside Karachi?', 'Yes. We work with businesses across Pakistan, and with overseas Pakistanis who run businesses here.'],
  ],
  related: [['/google-business-profile/', 'Google Business Profile Optimisation'], ['/google-maps-ranking/', 'Google Maps Ranking'], ['/review-management/', 'Review Management'], ['/contact-us/', 'Contact Google Peak']],
  images: [
    v('google-peak-local-seo-google-maps-top-3', 'Google Peak local SEO: reach the Google Maps top 3 with an optimised Google Business Profile, reviews, citations and city pages', 'Local SEO and Google Maps Top 3', 'How Google Peak helps local businesses reach the Google Maps top 3. Illustrative summary.', 'Google Peak chart: the four parts of local SEO — Google Business Profile, reviews, local citations and city pages — that help a business appear in the Google Maps top 3.'),
  ],
};

/* ------------------------------------------------------------------ LOCAL SEO */
const seoPage = {
  slug: 'search-engine-optimization',
  type: 'service',
  keyword: 'Local SEO services',
  title: 'Local SEO Services in Karachi, Lahore & Islamabad | Google Peak',
  description: 'Local SEO services for businesses in Pakistan: city and service pages, citations, local links, Google Business Profile and reviews, so you rank in Google Maps and local results.',
  eyebrow: 'Local SEO',
  h1: 'Local SEO Services — Rank in Your City, Not Just on Google',
  intro: 'Local SEO helps your business appear when people nearby search for what you offer — “plumber in Gulshan”, “lawyer in Islamabad”, “bakery near me”. Google Peak combines Google Business Profile work with local pages, citations and links so you show up on the map and in the normal results.',
  body: `<h2>Local SEO Services for Your City in Pakistan</h2>
<h2>What Our Local SEO Service Includes</h2>
<ul>
<li><strong>Keyword and area map:</strong> the exact searches and areas that bring you customers.</li>
<li><strong>Google Business Profile:</strong> correct categories, services, photos, posts and Q&amp;A.</li>
<li><strong>Citations:</strong> consistent name, address and phone on Pakistani and international directories.</li>
<li><strong>City and service pages:</strong> one focused page for each city or area you serve.</li>
<li><strong>Local links:</strong> mentions from local news, associations and partner businesses.</li>
<li><strong>Reviews:</strong> a simple system to ask happy customers for reviews.</li>
<li><strong>Reporting:</strong> map rank grid, calls, direction requests and enquiries every month.</li>
</ul>

<h2>Local SEO in Karachi, Lahore and Islamabad</h2>
<p>Big cities are competitive. In Karachi, a business in Clifton competes differently from one in Gulistan-e-Jauhar, and Google weighs distance heavily. We plan pages and profile work area by area, so you rank where your customers actually are. Smaller cities such as Hyderabad, Faisalabad, Multan and Peshawar usually move faster and cost less effort.</p>

<h2>Common Local SEO Mistakes We Fix</h2>
<ul>
<li>Wrong or too general primary category on the profile.</li>
<li>Different phone numbers or addresses on the website, profile and directories.</li>
<li>One website page trying to rank for every city.</li>
<li>Fake or bought reviews that put the profile at risk of suspension.</li>
<li>Keyword-stuffed business names, which break Google’s rules.</li>
</ul>

<h2>Prices</h2>
${pricing}

${sisters}
`,
  faq: [
    ['What is the difference between SEO and local SEO?', 'Normal SEO targets searches from anywhere. Local SEO targets searches with local intent — “near me” or a city name — and includes Google Maps, Google Business Profile and local directories.'],
    ['How many city pages do I need?', 'One page for each city or major area where you really serve customers. Pages for places you do not serve rarely rank and can confuse customers.'],
    ['Do citations still matter?', 'Yes, consistent business details across directories help Google trust your location. Quality and consistency matter more than quantity.'],
    ['Will you write the content for city pages?', 'Yes, local pages are included in the Growth and Multi-Branch plans.'],
  ],
  related: [['/', 'Local SEO Services in Pakistan'], ['/google-business-profile/', 'Google Business Profile'], ['/google-maps-ranking/', 'Google Maps Ranking']],
  images: [
    v('google-peak-local-seo-services-checklist', 'Local SEO services checklist: keyword and area map, Google Business Profile, citations, city pages, local links, reviews and reporting', 'Local SEO Services Checklist', 'What Google Peak’s local SEO service includes. Illustrative summary.', 'Google Peak local SEO checklist for businesses in Karachi, Lahore and Islamabad: keyword and area map, Google Business Profile, citations, city pages, local links, reviews and monthly reporting.'),
  ],
};

/* ------------------------------------------------------------------ GBP */
const gbpPage = {
  slug: 'google-business-profile',
  type: 'service',
  keyword: 'Google Business Profile optimisation',
  title: 'Google Business Profile Optimisation & Management in Pakistan | Google Peak',
  description: 'Google Business Profile setup, verification, optimisation and monthly management for businesses in Pakistan. Setup from PKR 15,000; management from PKR 25,000/month.',
  eyebrow: 'Google Business Profile',
  h1: 'Google Business Profile Optimisation — Setup, Verification and Management',
  intro: 'Your Google Business Profile (formerly Google My Business) is often the first thing customers see — before your website. Google Peak sets it up correctly, gets it verified, fills every field that matters and keeps it active every week.',
  body: `<h2>Google Business Profile Setup and Optimisation in Pakistan</h2>
<h2>What We Do on Your Profile</h2>
${cards([
  ['Setup & Verification', 'Create or claim the profile and guide you through video or postcard verification.'],
  ['Right Categories', 'Primary and secondary categories chosen from real competitor data.'],
  ['Services & Products', 'Every service listed with a clear description and price range where useful.'],
  ['Photos & Videos', 'Office, team, work and logo photos, uploaded and refreshed regularly.'],
  ['Weekly Posts', 'Offers, updates and tips that keep the profile active.'],
  ['Q&A and Messages', 'Common questions answered so customers decide faster.'],
])}

<h2>Problems We Fix</h2>
<ul>
<li><strong>Suspended or unverified profiles</strong> — we find the cause and file a proper reinstatement request.</li>
<li><strong>Duplicate listings</strong> that split your reviews and confuse Google.</li>
<li><strong>Someone else owns your listing</strong> — we help you request ownership.</li>
<li><strong>Wrong pin location</strong>, hours or phone number.</li>
<li><strong>Competitors with spam names</strong> — we report rule-breaking listings through Google’s official tools.</li>
</ul>

<h2>Prices</h2>
${pricing}

${sisters}
`,
  faq: [
    ['Is Google My Business the same as Google Business Profile?', 'Yes. Google renamed Google My Business to Google Business Profile. It is the same free listing on Google Search and Maps.'],
    ['How long does verification take?', 'Video verification can be done in a day or two. Postcard verification in Pakistan can take two to four weeks.'],
    ['Can I have a profile without an office?', 'Service-area businesses that visit customers can hide their address and show the areas they serve instead. You still need a real business.'],
    ['Will you need my Gmail password?', 'No. You add us as a manager on the profile, and you can remove us any time.'],
  ],
  related: [['/google-maps-ranking/', 'Google Maps Ranking'], ['/review-management/', 'Review Management'], ['/', 'Local SEO Services']],
  images: [
    v('google-peak-google-business-profile-optimisation', 'Google Business Profile optimisation by Google Peak: setup, verification, categories, services, photos, posts and Q&A', 'Google Business Profile Optimisation', 'What Google Peak optimises on a Google Business Profile. Illustrative summary.', 'Google Peak chart of Google Business Profile optimisation for businesses in Pakistan: setup and verification, categories, services, photos, weekly posts and questions and answers.'),
  ],
};

/* ------------------------------------------------------------------ MAPS */
const mapsPage = {
  slug: 'google-maps-ranking',
  type: 'service',
  keyword: 'Google Maps ranking',
  title: 'Google Maps Ranking Service | Rank in the Local Top 3 | Google Peak',
  description: 'Rank higher on Google Maps for “near me” and city searches. Google Peak improves relevance and prominence with profile work, reviews, citations and local pages, tracked on a map grid.',
  eyebrow: 'Google Maps Ranking',
  h1: 'Google Maps Ranking — Get Into the Local Top 3',
  intro: 'Google Maps decides which three businesses appear first for searches like “dentist near me” or “lawyer in Clifton”. We improve the signals Google uses, and show you a map grid every month with your position across your area.',
  body: `<h2>Google Maps Ranking: Getting Into the Local Top 3</h2>
<h2>How Google Decides Map Rankings</h2>
<table>
<thead><tr><th>Factor</th><th>What it means</th><th>What we do</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile matches the search</td><td>Categories, services, description, posts and website pages</td></tr>
<tr><td>Distance</td><td>How close you are to the person searching</td><td>Correct pin, service areas and area-wise pages</td></tr>
<tr><td>Prominence</td><td>How well known and trusted you are</td><td>Reviews, citations, local links and website authority</td></tr>
</tbody>
</table>

<h2>The Map Rank Grid</h2>
<p>Your position changes street by street. A normal rank check from one location can be misleading. We check your position on a grid of points across your area and show it as a colour map, so you can see where you are strong and where to grow.</p>

<h2>What We Will Not Do</h2>
<ul>
<li>No fake reviews or review swaps.</li>
<li>No keyword-stuffed business names.</li>
<li>No fake addresses or virtual offices.</li>
</ul>
<p>These tricks can work for a few weeks, then get the profile suspended. We build rankings that last.</p>

<h2>Prices</h2>
${pricing}

${sisters}
`,
  faq: [
    ['Why do I rank at the office but not elsewhere?', 'Distance is a strong factor. Building prominence — reviews, links and local pages — widens the area where you appear in the top 3.'],
    ['Do reviews improve map ranking?', 'Yes, the number, quality and freshness of genuine reviews help, and they also convince customers to call.'],
    ['Can I rank in a city where I have no office?', 'It is hard on the map without a real location there. Local landing pages can still help you appear in normal results for that city.'],
  ],
  related: [['/google-business-profile/', 'Google Business Profile'], ['/review-management/', 'Review Management'], ['/search-engine-optimization/', 'Local SEO Services']],
  images: [
    v('google-peak-google-maps-ranking-factors', 'Google Maps ranking factors: relevance, distance and prominence, tracked by Google Peak on a map rank grid', 'Google Maps Ranking Factors', 'The three factors Google uses for map rankings. Illustrative summary.', 'Google Peak chart of Google Maps ranking factors — relevance, distance and prominence — and how a map rank grid shows positions across an area.'),
  ],
};

/* ------------------------------------------------------------------ REVIEWS */
const reviewsPage = {
  slug: 'review-management',
  type: 'service',
  keyword: 'Google review management',
  title: 'Google Review Management & Online Reputation | Google Peak',
  description: 'Get more genuine Google reviews, reply professionally to every review and handle negative feedback. Review management for clinics, lawyers, restaurants and shops in Pakistan.',
  eyebrow: 'Reviews & Reputation',
  h1: 'Google Review Management — More Genuine Reviews, Better Replies',
  intro: 'Customers read reviews before they call. Google Peak helps you collect more genuine reviews, replies to them professionally on your behalf, and helps you respond calmly to negative ones.',
  body: `<h2>Google Review Management for Local Businesses in Pakistan</h2>
<h2>What Is Included</h2>
${cards([
  ['Review Link & QR Code', 'A short link and printable QR code for your counter, receipts and WhatsApp.'],
  ['WhatsApp Requests', 'Ready-to-send messages that ask happy customers for a review.'],
  ['Professional Replies', 'Polite replies to every review in English or Urdu, within 48 hours.'],
  ['Negative Reviews', 'Calm public replies and help to resolve the problem privately.'],
  ['Fake Review Reports', 'Reviews that break Google’s rules reported through official channels.'],
  ['Monthly Summary', 'New reviews, average rating and what customers keep mentioning.'],
])}

<h2>Why We Never Buy Reviews</h2>
<p>Bought or fake reviews break Google’s rules. Google removes them, can suspend the profile and may show a warning to customers. Genuine reviews, asked for at the right moment, work better and last.</p>

${sisters}
`,
  faq: [
    ['Can you delete a bad review?', 'Only Google can remove a review, and only if it breaks its rules — for example spam, hate speech or a conflict of interest. We report those. For genuine complaints, a good reply often matters more than removal.'],
    ['Is review management included in your packages?', 'Review requests are in every monthly plan. Replies to every review are included from the Local Growth plan.'],
    ['Do you reply in Urdu?', 'Yes, we reply in the language the customer used — English, Urdu or Roman Urdu.'],
  ],
  related: [['/google-business-profile/', 'Google Business Profile'], ['/google-maps-ranking/', 'Google Maps Ranking'], ['/contact-us/', 'Contact Google Peak']],
  images: [
    v('google-peak-google-review-management', 'Google review management by Google Peak: review link and QR code, WhatsApp requests, professional replies and monthly summary', 'Google Review Management', 'How Google Peak manages Google reviews. Illustrative summary.', 'Google Peak chart of review management for businesses in Pakistan: review link and QR code, WhatsApp review requests, replies to every review and a monthly summary.'),
  ],
};

/* ------------------------------------------------------------------ ABOUT */
const aboutPage = {
  slug: 'about-us',
  type: 'service',
  keyword: 'Google Peak',
  title: 'About Google Peak | Local SEO & Google Maps Company, Karachi',
  description: 'About Google Peak, a Karachi company working since 2016 that helps local businesses in Pakistan rank on Google Maps and local search.',
  eyebrow: 'About Google Peak',
  h1: 'About Google Peak — Local SEO Specialists Since 2016',
  intro: 'Google Peak is a Karachi-based company working since 2016. Our name says what we do: help local businesses reach the peak of Google — the top of Google Maps and local results.',
  body: `<h2>About Google Peak: Local SEO Specialists in Pakistan</h2>
<h2>Who We Are</h2>
<p>Google Peak is part of the Digitocrate group, which runs and ranks a large network of its own websites in law, tax, marriage and family services across Pakistan. Everything we recommend to clients we test first on our own sites.</p>
<p>Our SEO work is led by Syed Mohsin Ali Shah, who has more than 28 years of experience in search.</p>

<h2>What Google Peak Does</h2>
${cards([
  ['Local SEO', 'Rank in your city and area.', '/search-engine-optimization/'],
  ['Google Business Profile', 'Setup, verification and management.', '/google-business-profile/'],
  ['Google Maps Ranking', 'Get into the local top 3.', '/google-maps-ranking/'],
  ['Review Management', 'More genuine reviews, better replies.', '/review-management/'],
])}

<h2>How We Work</h2>
<ul>
<li>Plain monthly reports: map positions, calls, direction requests and enquiries.</li>
<li>No fake reviews, spam links or shortcuts that put your profile at risk.</li>
<li>Fast replies on WhatsApp.</li>
</ul>

${sisters}
`,
  faq: [
    ['When was Google Peak founded?', 'Google Peak has been working since 2016.'],
    ['Where is Google Peak located?', 'In Gulistan-e-Jauhar, Karachi, Pakistan.'],
    ['Who leads SEO at Google Peak?', 'Syed Mohsin Ali Shah, with more than 28 years of search experience.'],
    ['Do you still build websites?', 'Website development is handled by our sister company Digitocrate (digitocrate.com).'],
  ],
  related: [['/what-is-google-peak/', 'What is Google Peak?'], ['/contact-us/', 'Contact Google Peak'], ['/', 'Local SEO Services']],
  images: [
    v('google-peak-about-us-karachi-team-chart', 'About Google Peak in Karachi, Pakistan: working since 2016, SEO-led team, own website network, plain reporting', 'About Google Peak, Karachi', 'Google Peak at a glance. Illustrative summary.', 'Google Peak summary chart: Karachi company working since 2016; SEO led by Syed Mohsin Ali Shah with 28+ years of search experience; tests methods on its own website network; plain monthly reporting.'),
  ],
};

/* ------------------------------------------------------------------ CONTACT */
const contactPage = {
  slug: 'contact-us',
  type: 'service',
  keyword: 'Contact Google Peak',
  title: 'Contact Google Peak | Free Google Maps Check | WhatsApp',
  description: 'Contact Google Peak in Karachi for local SEO and Google Maps ranking: WhatsApp +92 302 6644789 or email info@googlepeak.com for a free map check.',
  eyebrow: 'Contact Google Peak',
  h1: 'Contact Google Peak — Free Google Maps Check',
  intro: 'Send us your business name, area and the searches you want to appear for. We will check where you rank on Google Maps today and reply with a short plan — free.',
  body: `<h2>Contact Google Peak for a Free Google Maps Check</h2>
<h2>How to Contact Google Peak</h2>
<table>
<thead><tr><th>Method</th><th>Details</th></tr></thead>
<tbody>
<tr><td>WhatsApp</td><td><a href="https://wa.me/923026644789">+92 302 6644789</a></td></tr>
<tr><td>Email</td><td><a href="mailto:info@googlepeak.com">info@googlepeak.com</a></td></tr>
<tr><td>Phone</td><td><a href="https://wa.me/923026644789" target="_blank" rel="noopener">+92 302 6644789</a></td></tr>
<tr><td>Office</td><td>Supreme Corner, Gulistan-e-Jauhar, Karachi</td></tr>
<tr><td>Meetings</td><td>Online, or at the Karachi office by appointment</td></tr>
</tbody>
</table>

<h2>What to Send for a Free Map Check</h2>
<ul>
<li>Your business name as it appears on Google Maps (or say you do not have a profile yet).</li>
<li>Your area and city.</li>
<li>Two or three searches you want customers to find you for.</li>
</ul>

${sisters}
`,
  faq: [
    ['Is the map check really free?', 'Yes. We check your current Google Maps position and profile and tell you what to fix, with no obligation.'],
    ['How fast do you reply?', 'Usually the same working day on WhatsApp.'],
    ['Can I visit the office?', 'Yes, by appointment at our Gulistan-e-Jauhar office in Karachi.'],
  ],
  related: [['/', 'Local SEO Services'], ['/about-us/', 'About Google Peak']],
  images: [
    v('contact-google-peak-karachi-whatsapp-chart', 'Contact Google Peak in Karachi: WhatsApp, email, phone and office address in Gulistan-e-Jauhar', 'Contact Google Peak, Karachi', 'Ways to contact Google Peak. Illustrative summary.', 'Google Peak contact chart: WhatsApp +92 302 6644789, email info@googlepeak.com and office in Gulistan-e-Jauhar, Karachi.'),
  ],
};

/* ------------------------------------------------------------------ WHAT IS */
const gpPage = {
  slug: 'what-is-google-peak',
  type: 'service',
  keyword: 'What is Google Peak',
  title: 'What is Google Peak? | Local SEO & Google Maps Company in Karachi',
  description: 'Google Peak is a Karachi company, working since 2016, that helps local businesses rank at the top of Google Maps and local search results in Pakistan.',
  eyebrow: 'What is Google Peak?',
  h1: 'What is Google Peak? The Karachi Local SEO Company Explained',
  intro: 'Google Peak is a local SEO company in Karachi, Pakistan. It helps clinics, lawyers, restaurants, schools, shops and other local businesses appear at the top of Google Maps and local search results.',
  body: `<h2>What Is Google Peak? Karachi Local SEO Company</h2>
<h2>Google Peak in Short</h2>
<table>
<tbody>
<tr><td>What it does</td><td>Local SEO, Google Business Profile, Google Maps ranking, review management</td></tr>
<tr><td>Where</td><td>Gulistan-e-Jauhar, Karachi — serving all of Pakistan</td></tr>
<tr><td>Since</td><td>2016</td></tr>
<tr><td>Group</td><td>Digitocrate group, with Digitocrate, SEO Content Master and Google’s Expert</td></tr>
</tbody>
</table>

<h2>Why the Name “Google Peak”?</h2>
<p>The peak of Google is the top of the results. For a local business, that peak is the Google Maps top 3 — the three businesses Google shows first on the map. Getting clients there is our whole focus.</p>

<h2>Is Google Peak Part of Google?</h2>
<p>No. Google Peak is an independent company. Google, Google Maps and Google Business Profile are trademarks of Google LLC.</p>

${sisters}
`,
  faq: [
    ['Is Google Peak affiliated with Google?', 'No. Google Peak is an independent local SEO company in Karachi and is not affiliated with Google LLC.'],
    ['What does Google Peak do?', 'It helps local businesses rank on Google Maps and local search through profile optimisation, reviews, citations and local pages.'],
    ['How can I contact Google Peak?', 'WhatsApp or call +92 302 6644789, or email info@googlepeak.com.'],
  ],
  related: [['/about-us/', 'About Google Peak'], ['/', 'Local SEO Services'], ['/contact-us/', 'Contact Google Peak']],
  images: [
    v('what-is-google-peak-services-chart', 'What is Google Peak: a Karachi local SEO company helping businesses reach the top of Google Maps', 'What is Google Peak?', 'Google Peak at a glance. Illustrative summary.', 'Google Peak overview chart: Karachi local SEO company since 2016 offering Google Business Profile optimisation, Google Maps ranking, local SEO and review management.'),
  ],
};

export const servicePages = [home, seoPage, gbpPage, mapsPage, reviewsPage, aboutPage, contactPage, gpPage];
