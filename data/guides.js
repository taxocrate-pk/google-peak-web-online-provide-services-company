// Google Peak — guide pages and former blog posts (SEO DNA rewrite, 30 October 2026).
// Overlapping topics are differentiated by intent: definition, how-to, benefits, checklist.
import { v, cards } from './helpers';

const svc = `<h2>Need Help? Google Peak Does This for Clients</h2><p>If you would rather have it done for you, see our <a href="/search-engine-optimization/">local SEO services in Pakistan</a> or <a href="https://seocontentmaster.com/seo-content-writing-marketing-services/">content writing services</a> from our sister company SEO Content Master, or WhatsApp +92 302 6644789.</p>`;

/* ---------------------------------------------------------------- WHAT IS SEO */
const whatIsSeo = {
  slug: 'what-is-seo-is-seo-important-how-does-seo-work-learn-seo',
  type: 'guide',
  keyword: 'What is SEO',
  title: 'What is SEO? Is SEO Important? How Does SEO Work? | Learn SEO',
  description: 'What is SEO, why is it important and how does it work? A plain-English guide to search engine optimisation for business owners in Pakistan.',
  eyebrow: 'Learn SEO · Google Peak Guide',
  h1: 'What is SEO? Is SEO Important, and How Does SEO Work?',
  intro: 'What is SEO? SEO — search engine optimisation — is the work of making a website appear higher in Google\'s free results for the searches your customers make. This guide explains what SEO is, why it matters and how it works, without jargon.',
  body: `
<h2>What is SEO in Simple Words?</h2>
<p>When someone searches "accountant in Lahore", Google chooses which pages to show and in what order. What is SEO doing in that moment? It is everything you did beforehand to make Google confident your page is the best answer: relevant words on the page, a fast and secure website, and other trusted websites linking to you.</p>

<h2>Is SEO Important for a Business?</h2>
<p>Yes. Most people click one of the first few results and rarely go to page two. A business that ranks in the top three for its main service gets steady enquiries without paying for each click, unlike Google Ads. SEO also builds trust: people assume the businesses Google shows first are the established ones.</p>

<h2>How Does SEO Work? The Three Pillars</h2>
${cards([
  ['Relevance', 'Your page uses the words people search and answers the question fully.'],
  ['Technical health', 'Google can crawl the page; it loads fast and works on mobile.'],
  ['Authority', 'Other reputable websites link to you and mention your business.'],
])}

<h3>What is SEO On-Page Work?</h3>
<p>On-page SEO covers the title tag, headings, the first paragraph, body text, images and internal links. The focus keyword should appear early and naturally, and the page should answer the searcher better than competitors.</p>

<h3>What is SEO Technical Work?</h3>
<p>Technical SEO makes sure Google can find and index pages: sitemaps, canonical tags, no broken links, fast loading and structured data (schema).</p>

<h3>What is SEO Off-Page Work?</h3>
<p>Off-page SEO is mainly links and mentions from other websites, plus reviews and a Google Business Profile for local businesses.</p>

<h2>What is SEO Not?</h2>
<ul>
<li>Not instant — results usually take months.</li>
<li>Not a one-time task — competitors keep improving.</li>
<li>Not buying thousands of cheap links, which can get a site penalised.</li>
</ul>

<h2>How to Learn SEO</h2>
<p>Start with Google's own SEO Starter Guide, set up <a href="/google-search-console-guide-for-business-owners/">Google Search Console</a> for your site, and practise on one page: research a keyword, rewrite the page around it and watch its position over a few weeks. Our related guides on <a href="/what-is-backlinking-and-how-to-do-it/">building backlinks</a> and <a href="/content-writing-seo-content-writing-why-is-seo-content-writing-important/">SEO content writing</a> are the natural next steps after learning what SEO is.</p>
${svc}
`,
  faq: [
    ['What is SEO?', 'Search engine optimisation: improving a website so it ranks higher in Google\'s free results.'],
    ['Is SEO important?', 'Yes. Top results get most clicks, and SEO traffic does not cost per click.'],
    ['How long does SEO take?', 'Usually two to six months, depending on competition.'],
    ['Can I do SEO myself?', 'Yes, for basic on-page work. Competitive markets usually need specialist help.'],
    ['What is the difference between SEO and Google Ads?', 'SEO earns free rankings over time; Google Ads buys immediate placement per click.'],
  ],
  related: [['/search-engine-optimization/', 'SEO Services in Pakistan'], ['/seo-search-engine-optimization/', 'SEO Checklist for Small Businesses'], ['/what-is-backlinking-and-how-to-do-it/', 'How to Build Backlinks']],
  sources: 'Further reading: Google Search Central — SEO Starter Guide, https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
  images: [
    v('what-is-seo-three-pillars-chart', 'What is SEO: the three pillars of search engine optimisation — relevance, technical health and authority — explained for businesses in Pakistan', 'What is SEO? The Three Pillars', 'Relevance, technical health and authority — what SEO is, explained. Illustrative summary by Google Peak, Karachi.', 'Google Peak explainer chart answering what is SEO for businesses in Pakistan: relevance (keywords and helpful content), technical health (crawling, speed, mobile) and authority (links, mentions and reviews).'),
    v('what-is-seo-on-page-technical-off-page-chart', 'What is SEO work: on-page SEO titles and headings, technical SEO sitemaps and speed, off-page SEO links and reviews', 'What is SEO Work? On-Page, Technical and Off-Page', 'The three kinds of SEO work explained by Google Peak, Karachi. Illustrative summary.', 'Google Peak chart explaining what SEO work involves in Pakistan: on-page SEO (titles, headings, first paragraph, internal links), technical SEO (sitemaps, canonicals, speed, schema) and off-page SEO (links, mentions, reviews, Google Business Profile).'),
  ],
};

/* ---------------------------------------------------------------- SEO CHECKLIST (post) */
const seoChecklist = {
  slug: 'seo-search-engine-optimization',
  type: 'guide',
  keyword: 'SEO Checklist',
  title: 'SEO Checklist for Small Businesses | Search Engine Optimization',
  description: 'A practical SEO checklist for small businesses in Pakistan: Search Console, keywords, page titles, speed, Google Business Profile, reviews and links.',
  eyebrow: 'Search Engine Optimization · Google Peak Guide',
  h1: 'SEO Checklist for Small Businesses — Search Engine Optimization Step by Step',
  intro: 'SEO checklist work is the fastest way for a small business to improve its Google rankings without an agency. Go through these steps in order; most businesses in Pakistan find several quick wins in the first hour.',
  body: `
<h2>SEO Checklist Step 1: Set Up Google Tools</h2>
<ul>
<li>Verify your site in Google Search Console and submit the sitemap (our <a href="/google-search-console-guide-for-business-owners/">Google Search Console guide</a> shows how).</li>
<li>Install Google Analytics 4 and mark calls and WhatsApp clicks as conversions.</li>
<li>Claim and complete your Google Business Profile.</li>
</ul>

<h2>SEO Checklist Step 2: Choose One Keyword per Page</h2>
<p>List your services and cities, then give each page one main phrase — for example "AC repair in Karachi". Two pages chasing the same keyword compete with each other; merge or re-focus them.</p>

<h2>SEO Checklist Step 3: Fix Titles, Headings and the First Paragraph</h2>
<table>
<thead><tr><th>Element</th><th>What to check</th></tr></thead>
<tbody>
<tr><td>Title tag</td><td>Keyword near the start, under about 60 characters</td></tr>
<tr><td>H1</td><td>One per page, containing the keyword</td></tr>
<tr><td>H2/H3</td><td>Keyword or close variations in several headings</td></tr>
<tr><td>First paragraph</td><td>Opens with the keyword</td></tr>
<tr><td>Meta description</td><td>Benefit plus call to action, about 150 characters</td></tr>
</tbody>
</table>

<h2>SEO Checklist Step 4: Speed and Mobile</h2>
<p>Convert images to WebP, remove unused plugins, and test the page with PageSpeed Insights on mobile. Anything that loads slowly above the fold costs both rankings and customers.</p>

<h2>SEO Checklist Step 5: Content That Answers the Search</h2>
<p>Add prices or a fee table, the process, documents needed, FAQs and contact details. A thin page with three sentences rarely ranks.</p>

<h2>SEO Checklist Step 6: Reviews and Local Signals</h2>
<p>Ask every satisfied customer for a Google review, keep your name, address and phone identical everywhere, and add photos to your Business Profile.</p>

<h2>SEO Checklist Step 7: Earn a Few Good Links</h2>
<p>Get listed in reputable directories, your trade association and local news. One relevant link is worth more than a hundred spam links.</p>
<p>Repeat this SEO checklist every quarter; rankings change as competitors improve.</p>
${svc}
`,
  faq: [
    ['What is the first item on an SEO checklist?', 'Set up Google Search Console and submit your sitemap.'],
    ['How many keywords per page?', 'One main keyword, with close variations.'],
    ['Does speed really affect SEO?', 'Yes, especially on mobile.'],
    ['How often should I repeat the checklist?', 'Every three months.'],
  ],
  related: [['/what-is-seo-is-seo-important-how-does-seo-work-learn-seo/', 'What is SEO?'], ['/search-engine-optimization/', 'SEO Services in Pakistan']],
  sources: 'Tools: Google Search Console — https://search.google.com/search-console ; PageSpeed Insights — https://pagespeed.web.dev/',
  images: [
    v('seo-checklist-small-business-pakistan-chart', 'SEO checklist for small businesses in Pakistan: Google tools, one keyword per page, titles and headings, speed, content, reviews and links', 'SEO Checklist: Seven Steps for Small Businesses', 'A seven-step SEO checklist for small businesses in Pakistan. Illustrative checklist by Google Peak, Karachi.', 'Google Peak SEO checklist chart for small businesses in Karachi, Lahore and Islamabad: set up Google tools, one keyword per page, fix titles and headings, improve speed and mobile, write complete content, collect reviews, earn relevant links.'),
    v('seo-checklist-on-page-elements-chart', 'SEO checklist on-page elements: title tag, one H1, keyword in H2 and H3 headings, first paragraph opens with keyword, meta description', 'SEO Checklist: On-Page Elements', 'The on-page elements every SEO checklist should cover. Illustrative checklist by Google Peak, Pakistan.', 'Google Peak SEO checklist chart of on-page elements: title tag with keyword near the start, one H1 with keyword, keyword in several H2 and H3 headings, first paragraph opening with the keyword, and a meta description with a call to action.'),
  ],
};

/* ---------------------------------------------------------------- SEO CONTENT WRITING */
const seoCw = {
  slug: 'content-writing-seo-content-writing-why-is-seo-content-writing-important',
  type: 'guide',
  keyword: 'SEO Content Writing',
  title: 'SEO Content Writing | Why is SEO Content Writing Important?',
  description: 'What SEO content writing is, why it matters and how to write a page that ranks: keyword placement, headings, density, tables, FAQs and internal links.',
  eyebrow: 'Content Writing · Google Peak Guide',
  h1: 'SEO Content Writing — What It Is and Why SEO Content Writing Is Important',
  intro: 'SEO content writing means writing a page so that it both ranks on Google and convinces the reader to act. Ordinary writing can be well crafted and still never be found; SEO content writing is planned around what people actually search.',
  body: `
<h2>Why SEO Content Writing Is Important</h2>
<p>Google ranks pages, not businesses. If your page does not contain the words people search, or does not answer their question fully, a competitor's page will rank instead — even if your service is better. SEO content writing closes that gap.</p>

<h2>The Rules of SEO Content Writing</h2>
${cards([
  ['Keyword First', 'Open the first paragraph with the focus keyword.'],
  ['Headings', 'Use the key phrase naturally in several H2 and H3 headings.'],
  ['Density', 'Repeat the phrase enough to be clear, never stuffed.'],
  ['Completeness', 'Prices, steps, documents, FAQs and contact details.'],
  ['Trust', 'Reviewed-by and last-updated lines; sources cited.'],
  ['Links', 'Internal links to related pages and a clear call to action.'],
])}

<h2>SEO Content Writing for Service Pages</h2>
<p>A service page targets a buyer. It needs the service name and city, what is included, fees or how pricing works, the process, FAQs and a WhatsApp or call button high on the page.</p>

<h2>SEO Content Writing for Blogs and Guides</h2>
<p>A guide targets a question. It should answer the question in the first paragraph, then go deeper with examples, tables and steps, and finally link to the relevant service page.</p>

<h3>Common SEO Content Writing Mistakes</h3>
<ul>
<li>Copying a page and changing only the city name.</li>
<li>Putting the keyword only in the title and nowhere in the body.</li>
<li>Long introductions before getting to the answer.</li>
<li>Placing many outbound links mid-page, sending readers away.</li>
</ul>
<p>Good SEO content writing is the difference between a website that exists and one that brings customers. For the broader definition of content writing, see <a href="/content-writing-definition-importance-and-applications/">Content Writing: Definition, Importance and Applications</a>.</p>
${svc}
`,
  faq: [
    ['What is SEO content writing?', 'Writing pages planned around search keywords so they rank and persuade.'],
    ['Why is SEO content writing important?', 'Without it, pages are not found even if the business is good.'],
    ['How long should an SEO page be?', 'Long enough to answer fully — often 800–1,500 words for a service page.'],
    ['Can AI write SEO content?', 'AI can draft, but facts, local detail and keyword planning still need a human editor.'],
  ],
  related: [['/search-engine-optimization/', 'Local SEO Services in Pakistan'], ['/article-rewriting-what-is-article-rewriting-article-rewriting-ai-tools/', 'Article Rewriting']],
  images: [
    v('seo-content-writing-six-rules-chart', 'SEO content writing rules: keyword first, key phrase in headings, healthy density, complete answers, trust lines and internal links', 'SEO Content Writing: Six Rules', 'The six rules of SEO content writing used by Google Peak, Karachi. Illustrative summary.', 'Google Peak chart of SEO content writing rules for websites in Pakistan: keyword in the first paragraph, key phrase in H2 and H3 headings, healthy density, complete answers with prices and FAQs, reviewed-by and updated lines, internal links.'),
    v('seo-content-writing-service-vs-guide-chart', 'SEO content writing for service pages versus guides: buyer intent with fees and WhatsApp, question intent with answers and links to services', 'SEO Content Writing: Service Pages vs Guides', 'How SEO content writing differs for service pages and guides. Illustrative comparison by Google Peak, Pakistan.', 'Google Peak comparison chart for SEO content writing: service pages target buyers with service and city, fees, process and WhatsApp buttons; guides target questions with a direct answer, depth, tables and a link to the service page.'),
  ],
};

/* ---------------------------------------------------------------- CONTENT WRITING DEFINITION (post) */
const cwDef = {
  slug: 'content-writing-definition-importance-and-applications',
  type: 'guide',
  keyword: 'Content Writing',
  title: 'Content Writing: Definition, Importance and Applications',
  description: 'Content writing defined: what it is, why it matters for businesses, and where it is used — websites, blogs, social media, email, ads and product pages.',
  eyebrow: 'Content Writing · Google Peak Guide',
  h1: 'Content Writing: Definition, Importance and Applications',
  intro: 'Content writing is the planning, writing and editing of text for digital channels — websites, blogs, social media, emails and ads — so that it informs readers and moves them to act. This guide defines content writing and shows where businesses use it.',
  body: `
<h2>Content Writing Definition</h2>
<p>Content writing is purposeful writing for an online audience. Unlike a novel or a news report, each piece has a business goal: rank on Google, explain a service, answer a question, or persuade a reader to buy or enquire.</p>

<h2>Importance of Content Writing for Businesses</h2>
<ul>
<li>It is how search engines understand what you offer.</li>
<li>It answers customers' questions before they call.</li>
<li>It builds trust and expertise.</li>
<li>It gives social media and email campaigns something worth sharing.</li>
</ul>

<h2>Applications of Content Writing</h2>
${cards([
  ['Website Pages', 'Home, service, about and contact pages.'],
  ['Blogs and Guides', 'Articles that answer questions and earn links.'],
  ['Social Media', 'Captions and posts that start conversations.'],
  ['Email', 'Newsletters and follow-ups.'],
  ['Ads', 'Google and Meta ad text.'],
  ['Product Pages', 'Descriptions that help shoppers decide.'],
])}

<h2>Content Writing, Copywriting and SEO Writing</h2>
<table>
<thead><tr><th>Type</th><th>Main goal</th></tr></thead>
<tbody>
<tr><td>Content writing</td><td>Inform and engage</td></tr>
<tr><td>Copywriting</td><td>Persuade to act now</td></tr>
<tr><td>SEO content writing</td><td>Rank for searches and convert</td></tr>
</tbody>
</table>

<h3>Skills Needed for Content Writing</h3>
<p>Research, clear structure, plain language, an understanding of the reader, and — for web work — basic SEO. For the search-focused version of content writing, read our guide to <a href="/content-writing-seo-content-writing-why-is-seo-content-writing-important/">SEO content writing</a>.</p>
${svc}
`,
  faq: [
    ['What is content writing?', 'Planning, writing and editing text for digital channels with a business goal.'],
    ['Is content writing the same as copywriting?', 'No. Content writing informs and engages; copywriting persuades to act now.'],
    ['Where is content writing used?', 'Websites, blogs, social media, email, ads and product pages.'],
    ['Why is content writing important?', 'It helps Google understand your business and helps customers decide.'],
  ],
  related: [['/search-engine-optimization/', 'Local SEO Services in Pakistan'], ['/content-writing-seo-content-writing-why-is-seo-content-writing-important/', 'SEO Content Writing']],
  images: [
    v('content-writing-definition-applications-chart', 'Content writing applications: website pages, blogs and guides, social media, email, ads and product pages', 'Content Writing: Six Applications', 'Where content writing is used by businesses in Pakistan. Illustrative summary by Google Peak, Karachi.', 'Google Peak chart of content writing applications for businesses in Pakistan: website pages, blogs and guides, social media posts, email newsletters, Google and Meta ad text, and e-commerce product pages.'),
    v('content-writing-vs-copywriting-vs-seo-writing-chart', 'Content writing versus copywriting versus SEO content writing: inform and engage, persuade to act now, rank for searches and convert', 'Content Writing, Copywriting and SEO Writing Compared', 'How content writing differs from copywriting and SEO writing. Illustrative comparison by Google Peak, Pakistan.', 'Google Peak comparison chart: content writing informs and engages; copywriting persuades readers to act now; SEO content writing ranks for searches and converts visitors into enquiries.'),
  ],
};

/* ---------------------------------------------------------------- BACKLINKING HOW-TO */
const blHow = {
  slug: 'what-is-backlinking-and-how-to-do-it',
  type: 'guide',
  keyword: 'Backlinking',
  title: 'What is Backlinking? How to Do It Safely, Step by Step | Google Peak',
  description: 'What backlinking is, how Google treats backlinks and how to build them safely: a step-by-step plan for local businesses in Pakistan, how to check your backlinks in Google, and links to avoid.',
  eyebrow: 'Link Building · Google Peak Guide',
  h1: 'What is Backlinking and How to Do It Safely?',
  intro: 'Backlinking is the process of getting other websites to link to yours. Google treats each relevant link as a recommendation that helps it trust your pages, and ignores or penalises links that look manipulated. This guide explains how Google sees backlinks, gives a step-by-step backlinking plan for a local business in Pakistan, and shows how to check which sites already link to you.',
  body: `<h2>What Is Backlinking and How to Do It Safely</h2>
<h2>Backlinking Explained in One Minute</h2>
<p>A backlink is a clickable link on another website pointing to your site. Backlinking is the ongoing work of earning those links. Google treats links from relevant, reputable sites as votes of confidence; links from spam sites can do harm. In Urdu terms, if you have wondered "backlink kya hai", it is simply another website pointing its readers to yours.</p>

<h2>How Google Treats Backlinks</h2>
<p>Google discovers new pages by following links, and uses links as one of many signals of which pages deserve to rank. Three things matter far more than the raw number of links:</p>
${cards([
  ['Relevance', 'A link from a site about your industry or your city carries more meaning than one from an unrelated site.'],
  ['Trust', 'Links from established organisations, associations and real publications count; links from thin, spammy sites are ignored or can hurt.'],
  ['Naturalness', 'Links should exist because a real person chose to mention you. Google\'s spam policies treat buying, selling or swapping links to manipulate rankings as link spam.'],
])}
<p>There is no way to "submit a backlink to Google". Google finds links on its own when it crawls the linking page. Your job is to earn links on pages Google already visits.</p>

<h2>How to Do Backlinking: Seven Safe Methods</h2>
<table>
<thead><tr><th>Method</th><th>How</th></tr></thead>
<tbody>
<tr><td>Business directories</td><td>Reputable Pakistani and international listings with consistent details</td></tr>
<tr><td>Trade associations</td><td>Member listings on chambers of commerce and industry bodies</td></tr>
<tr><td>Guest articles</td><td>Useful articles for relevant blogs with a link back</td></tr>
<tr><td>Local news and PR</td><td>Stories, events and expert comments</td></tr>
<tr><td>Partners and suppliers</td><td>Links from businesses you already work with</td></tr>
<tr><td>Linkable guides</td><td>Data, checklists and guides others want to cite</td></tr>
<tr><td>Unlinked mentions</td><td>Ask sites that mention you to add a link</td></tr>
</tbody>
</table>

<h2>A Step-by-Step Backlinking Plan for a Local Business</h2>
<ol>
<li><strong>Fix your own house first.</strong> Make sure the page you want links to is genuinely useful, loads quickly and is linked from your home page. Links to a weak page rarely help much.</li>
<li><strong>Claim the basics.</strong> Complete your Google Business Profile and a handful of reputable business directories with exactly the same name, address and WhatsApp number everywhere.</li>
<li><strong>List the relationships you already have.</strong> Suppliers, distributors, landlords, event venues, associations, alumni networks and partner clinics or chambers. Ask each for a listing or mention with a link.</li>
<li><strong>Create one piece worth citing.</strong> A clear local guide, checklist or explainer (for example, documents needed for a service in your city) is something other sites and journalists can reference.</li>
<li><strong>Offer expert comment.</strong> Local news sites, community pages and industry blogs often need a quote from a practitioner. Each published comment can carry a link.</li>
<li><strong>Turn mentions into links.</strong> Search for your business name; where a site mentions you without linking, politely ask them to add the link.</li>
<li><strong>Review monthly.</strong> Check the new linking sites in Search Console, note what worked and repeat it.</li>
</ol>

<h2>Local Backlinks and Google Maps</h2>
<p>For businesses that serve nearby customers, local links from city associations, area directories, community organisations and local news support the prominence part of <a href="/google-maps-ranking/">Google Maps ranking</a>. Consistent business details on those pages also reinforce what Google already knows from your Business Profile.</p>

<h2>Backlinking Anchor Text</h2>
<p>Anchor text is the clickable wording. Use a natural mix: your brand name, the page title, and occasionally the keyword. If every link uses the exact keyword, it looks manipulated.</p>

<h2>Backlinking Mistakes to Avoid</h2>
${cards([
  ['Bought Link Packages', '"1,000 links for Rs 2,000" are spam and risky.'],
  ['Private Blog Networks', 'Fake sites built only to link out.'],
  ['Irrelevant Sites', 'Links from unrelated foreign spam pages.'],
])}

<h2>How to Check Your Backlinks in Google</h2>
<p>The free way to see which sites link to you is the <strong>Links</strong> report in Google Search Console. It lists your top linking sites, your most linked pages and your internal links. It is a sample rather than every link on the web, but it is the view that comes directly from Google. If you have not set it up yet, follow our <a href="/google-search-console-guide-for-business-owners/">Google Search Console guide for business owners</a>.</p>
<p>Check three things each month: are new relevant sites appearing, which of your pages receive links, and are any strange foreign or spammy domains showing up. A few odd links are normal and Google generally ignores them; you do not need to disavow every unknown site.</p>

<h3>How Much Backlinking Is Enough?</h3>
<p>There is no fixed number. Look at the pages ranking above you, see roughly how many relevant sites link to them, and aim to match their quality rather than their quantity. For why backlinking pays off, read <a href="/backlinks-or-backlinking-what-it-is-why-it-is-important-and-what-are-the-benefits/">the benefits of backlinks</a>.</p>
${svc}
`,
  faq: [
    ['What is backlinking?', 'Getting other websites to link to your site.'],
    ['Is buying backlinks safe?', 'Cheap bulk link packages are spam and can lead to penalties.'],
    ['What is anchor text?', 'The clickable words of a link; keep it natural and varied.'],
    ['How long do backlinks take to work?', 'Usually several weeks to a few months after Google finds them.'],
    ['Can I submit backlinks to Google?', 'No. Google finds links when it crawls the pages that contain them. Earn links on real, regularly updated sites instead.'],
    ['How do I see my backlinks in Google?', 'Use the Links report in Google Search Console, which lists your top linking sites and most linked pages.'],
  ],
  related: [['/backlinks-or-backlinking-what-it-is-why-it-is-important-and-what-are-the-benefits/', 'Benefits of Backlinks'], ['/google-search-console-guide-for-business-owners/', 'Google Search Console Guide'], ['/google-maps-ranking/', 'Google Maps Ranking Service'], ['/search-engine-optimization/', 'SEO Services in Pakistan']],
  images: [
    v('backlinking-how-to-do-it-seven-methods-chart', 'How to do backlinking: business directories, trade associations, guest articles, local news, partners, linkable guides and unlinked mentions', 'How to Do Backlinking: Seven Safe Methods', 'Seven safe backlinking methods for businesses in Pakistan. Illustrative summary by Google Peak, Karachi.', 'Google Peak chart of safe backlinking methods for businesses in Karachi, Lahore and Islamabad: reputable directories, trade associations, guest articles, local news and PR, partners and suppliers, linkable guides, and unlinked mentions.'),
    v('backlinking-mistakes-to-avoid-chart', 'Backlinking mistakes to avoid: bought link packages, private blog networks and links from irrelevant spam sites', 'Backlinking Mistakes to Avoid', 'Three backlinking mistakes that can harm rankings. Illustrative warning by Google Peak, Pakistan.', 'Google Peak warning chart on backlinking mistakes: cheap bought link packages, private blog networks, and links from irrelevant spam websites, all of which can lead to Google penalties.'),
  ],
};

/* ---------------------------------------------------------------- BACKLINKS BENEFITS (post) */
const blBen = {
  slug: 'backlinks-or-backlinking-what-it-is-why-it-is-important-and-what-are-the-benefits',
  type: 'guide',
  keyword: 'Backlinks',
  title: 'Backlinks: What They Are, Why They Matter and Their Benefits',
  description: 'Backlinks explained: what they are, why Google values them and the benefits — higher rankings, referral traffic, faster indexing and brand trust.',
  eyebrow: 'Link Building · Google Peak Guide',
  h1: 'Backlinks: What They Are, Why They Are Important and What Are the Benefits',
  intro: 'Backlinks are links from other websites to yours, and they remain one of the strongest signals Google uses to rank pages. This guide explains why backlinks matter and the concrete benefits they bring to a business website.',
  body: `
<h2>What Are Backlinks?</h2>
<p>If a trade association's website links to your company page, that is a backlink. Google's original ranking idea, PageRank, treated links as votes; today Google weighs relevance, trust and context, but backlinks are still central.</p>

<h2>Why Backlinks Are Important</h2>
<p>Two pages with similar content compete; the one that more trusted sites link to usually wins. Backlinks show Google that real people and organisations find your page worth referencing.</p>

<h2>Benefits of Backlinks</h2>
${cards([
  ['Higher Rankings', 'Pages with relevant backlinks rank above similar pages without them.'],
  ['Referral Traffic', 'Readers click the link and visit your site directly.'],
  ['Faster Indexing', 'Google discovers new pages sooner by following links.'],
  ['Brand Trust', 'Mentions on respected sites build credibility.'],
  ['Local Visibility', 'Local links support Google Maps rankings.'],
  ['Lasting Value', 'A good link keeps working for years.'],
])}

<h2>Good Backlinks vs Bad Backlinks</h2>
<table>
<thead><tr><th>Good backlinks</th><th>Bad backlinks</th></tr></thead>
<tbody>
<tr><td>From relevant sites in your field or city</td><td>From unrelated spam sites</td></tr>
<tr><td>Inside real content</td><td>In footers of hundreds of sites</td></tr>
<tr><td>Natural anchor text</td><td>Exact keyword every time</td></tr>
<tr><td>Earned or editorial</td><td>Bought in bulk</td></tr>
</tbody>
</table>

<h3>Measuring Backlinks</h3>
<p>Google Search Console's Links report shows which sites link to you. Third-party SEO tools give more detail. Track the number of linking websites and their relevance, not just the total link count. To start building them, follow our <a href="/what-is-backlinking-and-how-to-do-it/">guide to how backlinking is done</a>.</p>
${svc}
`,
  faq: [
    ['What are backlinks?', 'Links from other websites to yours.'],
    ['Why are backlinks important?', 'Google uses them as signals of trust and relevance.'],
    ['What are the benefits of backlinks?', 'Higher rankings, referral traffic, faster indexing and brand trust.'],
    ['Are all backlinks good?', 'No. Spam or bought links can harm rankings.'],
  ],
  related: [['/what-is-backlinking-and-how-to-do-it/', 'How to Do Backlinking'], ['/search-engine-optimization/', 'SEO Services in Pakistan']],
  sources: 'Tool: Google Search Console Links report — https://search.google.com/search-console',
  images: [
    v('backlinks-benefits-six-chart', 'Benefits of backlinks: higher rankings, referral traffic, faster indexing, brand trust, local visibility and lasting value', 'Benefits of Backlinks', 'Six benefits backlinks bring to business websites in Pakistan. Illustrative summary by Google Peak, Karachi.', 'Google Peak chart of the benefits of backlinks for websites in Pakistan: higher Google rankings, referral traffic, faster indexing, brand trust, local Google Maps visibility, and lasting value.'),
    v('backlinks-good-vs-bad-chart', 'Good backlinks versus bad backlinks: relevant sites, in-content links, natural anchor text and earned links versus spam, footer links, exact-match anchors and bought links', 'Good Backlinks vs Bad Backlinks', 'How to tell good backlinks from bad ones. Illustrative comparison by Google Peak, Pakistan.', 'Google Peak comparison chart of backlinks: good backlinks come from relevant sites inside real content with natural anchor text and are earned; bad backlinks come from spam sites, footers, exact-match anchors and bulk purchases.'),
  ],
};

/* ---------------------------------------------------------------- ARTICLE REWRITING */
const rewrite = {
  slug: 'article-rewriting-what-is-article-rewriting-article-rewriting-ai-tools',
  type: 'guide',
  keyword: 'Article Rewriting',
  title: 'Article Rewriting | What is Article Rewriting? AI Tools Guide',
  description: 'What article rewriting is, when it helps SEO, how AI rewriting tools work, and why rewritten content still needs a human editor and fact check.',
  eyebrow: 'Content · Google Peak Guide',
  h1: 'Article Rewriting: What It Is, When It Helps and How to Use AI Tools',
  intro: 'Article rewriting is taking an existing article and producing a new version with fresh wording, updated facts and a clearer structure. Done well, article rewriting revives old pages; done badly, it creates thin near-duplicates that Google ignores.',
  body: `
<h2>When Article Rewriting Helps</h2>
<ul>
<li>Refreshing your own old page with current prices, laws or dates.</li>
<li>Re-focusing a page on a better keyword.</li>
<li>Merging two overlapping pages into one stronger page.</li>
<li>Simplifying technical writing for a general audience.</li>
</ul>

<h2>When Article Rewriting Hurts</h2>
<p>Spinning someone else's article word by word into "new" text adds no value. Google's systems look for helpful, original content; spun articles rarely rank and can damage the site's overall quality.</p>

<h2>Article Rewriting AI Tools</h2>
<p>AI writing assistants and paraphrasing tools can produce a draft in seconds. They are useful for restructuring, simplifying and suggesting headings. They also make mistakes: invented facts, outdated figures and generic phrasing.</p>
${cards([
  ['Use AI For', 'First drafts, outlines, simplifying language.'],
  ['Check Manually', 'Facts, prices, laws, dates and local details.'],
  ['Always Add', 'Your own experience, examples and data.'],
])}

<h2>An Article Rewriting Process That Works</h2>
<table>
<thead><tr><th>Step</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1</td><td>Choose the target keyword and search intent</td></tr>
<tr><td>2</td><td>Check what currently ranks and what it covers</td></tr>
<tr><td>3</td><td>Outline the new version with better structure</td></tr>
<tr><td>4</td><td>Draft (by hand or with AI), adding original detail</td></tr>
<tr><td>5</td><td>Fact-check, edit, add tables and FAQs</td></tr>
<tr><td>6</td><td>Keep the same URL and update the date</td></tr>
</tbody>
</table>

<h3>Keep the URL During Article Rewriting</h3>
<p>When rewriting your own indexed page, keep its URL so it retains its history and links; just improve the content and the last-updated date. That is exactly how Google Peak handles article rewriting for clients.</p>
${svc}
`,
  faq: [
    ['What is article rewriting?', 'Producing a fresh, improved version of an existing article.'],
    ['Is article rewriting good for SEO?', 'Yes, when it adds value and updates facts; no, when it only spins wording.'],
    ['Can AI rewrite articles?', 'AI can draft, but a human must check facts and add original detail.'],
    ['Should I change the URL when rewriting?', 'No — keep the URL to preserve its rankings and links.'],
  ],
  related: [['/search-engine-optimization/', 'Local SEO Services in Pakistan'], ['/content-writing-seo-content-writing-why-is-seo-content-writing-important/', 'SEO Content Writing']],
  images: [
    v('article-rewriting-ai-tools-use-check-add-chart', 'Article rewriting with AI tools: use AI for drafts and outlines, check facts and local details manually, always add original experience', 'Article Rewriting With AI Tools', 'How to use AI tools safely for article rewriting. Illustrative summary by Google Peak, Karachi.', 'Google Peak chart on article rewriting with AI tools for websites in Pakistan: use AI for first drafts and outlines; manually check facts, prices, laws and dates; always add original experience, examples and data.'),
    v('article-rewriting-six-step-process-chart', 'Article rewriting process: keyword and intent, check rankings, outline, draft, fact-check and edit, keep the same URL and update the date', 'Article Rewriting: Six-Step Process', 'A six-step article rewriting process that protects rankings. Illustrative process by Google Peak, Pakistan.', 'Google Peak process chart for article rewriting: choose keyword and intent, check what ranks, outline, draft with original detail, fact-check and add tables and FAQs, keep the same URL and update the date.'),
  ],
};

/* ---------------------------------------------------------------- RENEWABLE (post, re-focused) */
const energy = {
  slug: 'global-renewable-energy-transition-2026-the-great-shift-to-digital-power',
  type: 'guide',
  keyword: 'Renewable Energy Transition',
  title: 'Renewable Energy Transition 2026: Digital Marketing for Solar Businesses',
  description: 'The renewable energy transition in 2026 and what it means for solar and energy businesses in Pakistan: how buyers search and how to market online.',
  eyebrow: 'Industry Insight · Google Peak',
  h1: 'Global Renewable Energy Transition 2026: The Shift to Digital Power — and Digital Marketing for Solar Businesses',
  intro: 'Renewable energy transition headlines in 2026 are about solar, batteries and electric transport replacing fossil fuels. For Pakistani solar installers and energy companies, the renewable energy transition also means a crowded online market where customers compare prices on Google before calling anyone.',
  body: `
<h2>The Renewable Energy Transition in Brief</h2>
<p>Worldwide, solar power has become one of the cheapest sources of new electricity, and battery storage costs have fallen sharply. In Pakistan, high grid tariffs and load-shedding have pushed homes, shops and factories toward rooftop solar and net metering. The International Energy Agency tracks these trends in its annual reports.</p>

<h2>How Customers Search During the Renewable Energy Transition</h2>
${cards([
  ['Price Searches', '"10 kW solar system price in Pakistan", "inverter price".'],
  ['Comparison Searches', '"on-grid vs hybrid", "lithium vs tubular battery".'],
  ['Local Searches', '"solar installer near me", "solar company in Lahore".'],
])}

<h2>Digital Marketing for Solar Businesses in the Renewable Energy Transition</h2>
<table>
<thead><tr><th>Channel</th><th>What works</th></tr></thead>
<tbody>
<tr><td>SEO</td><td>Price pages per system size, city pages, net-metering guides</td></tr>
<tr><td>Google Ads</td><td>Bids on "price" and "installer near me" keywords</td></tr>
<tr><td>Google Business Profile</td><td>Installation photos and reviews</td></tr>
<tr><td>Meta ads</td><td>Before-and-after bill savings stories</td></tr>
<tr><td>WhatsApp</td><td>Quick quotes from a bill photo</td></tr>
</tbody>
</table>

<h3>Content That Builds Trust in the Renewable Energy Transition</h3>
<p>Show real installations, warranty terms, brand names, net-metering steps and payback calculations. Buyers spending large sums want evidence, not slogans. The renewable energy transition rewards energy businesses that explain clearly and answer quickly.</p>
<h2>Marketing an Energy Business Through the Renewable Energy Transition</h2><p>Google Peak plans <a href="/search-engine-optimization/">SEO</a> and <a href="/google-business-profile/">Google Business Profile</a> for energy companies in Pakistan. WhatsApp +92 302 6644789.</p>
`,
  faq: [
    ['What is the renewable energy transition?', 'The global shift from fossil fuels to renewable sources such as solar and wind, supported by batteries and electrification.'],
    ['Why is solar growing in Pakistan?', 'High grid tariffs, load-shedding and falling solar prices.'],
    ['How should a solar company market online?', 'Price and city pages for SEO, Google Ads on buying keywords, reviews and WhatsApp quotes.'],
    ['Does Google Peak work with energy companies?', 'Yes, on SEO, ads and websites.'],
  ],
  related: [['/google-business-profile/', 'Google Business Profile Optimisation'], ['/search-engine-optimization/', 'SEO Services in Pakistan']],
  sources: 'Source: International Energy Agency — https://www.iea.org/',
  images: [
    v('renewable-energy-transition-solar-search-types-chart', 'Renewable energy transition in Pakistan: how solar buyers search — price searches, comparison searches and local installer searches', 'How Solar Buyers Search in Pakistan', 'Search patterns of solar buyers during the renewable energy transition in Pakistan. Illustrative summary by Google Peak, Karachi.', 'Google Peak chart of how customers in Karachi, Lahore and Islamabad search during the renewable energy transition: solar system price searches, on-grid versus hybrid and battery comparisons, and local installer searches.'),
    v('renewable-energy-transition-solar-marketing-channels-chart', 'Digital marketing for solar businesses in the renewable energy transition: SEO price pages, Google Ads, Google Business Profile, Meta ads and WhatsApp quotes', 'Marketing Channels for Solar Businesses', 'Channels that work for solar businesses in the renewable energy transition. Illustrative summary by Google Peak, Pakistan.', 'Google Peak chart of digital marketing channels for solar and energy businesses in Pakistan: SEO price and city pages, Google Ads on price keywords, Google Business Profile reviews, Meta ads on bill savings, and WhatsApp quotes.'),
  ],
};


/* ---------------------------------------------------------------- SEARCH CONSOLE GUIDE (1 December 2026) */
const gscGuide = {
  slug: 'google-search-console-guide-for-business-owners',
  type: 'guide',
  keyword: 'Google Search Console guide',
  title: 'Google Search Console Guide for Business Owners in Pakistan | Google Peak',
  description: 'A plain Google Search Console guide for business owners in Pakistan: set it up, verify your domain, read the Performance report, fix indexing, check backlinks and spot local search wins.',
  eyebrow: 'Search Console · Google Peak Guide',
  h1: 'Google Search Console Guide for Business Owners in Pakistan',
  intro: 'Google Search Console is Google\'s free tool that shows how your website appears in Google Search: which searches show your pages, how often people click, which pages Google has indexed and which sites link to you. This Google Search Console guide walks a clinic, law chamber, school, restaurant or shop owner in Pakistan through setting it up and the few reports that actually matter.',
  body: `
<h2>What Google Search Console Tells You (and What It Does Not)</h2>
<p>Search Console reports on your website in Google's normal web results. It answers questions such as "do people find us when they search <em>dentist in Gulshan</em>?", "is our new services page in Google yet?" and "is something broken that stops Google reading our site?". It is the most reliable source for this because the numbers come from Google itself.</p>
<p>It does not show everything. Calls, direction requests and messages from your Google Business Profile are counted inside Business Profile's own performance screen, not in Search Console. It also does not show what visitors do after they land on your site; that is the job of Google Analytics. Think of the three together: Business Profile for Maps actions, Search Console for search visibility, Analytics for behaviour on the site.</p>

<h2>Step 1: Add Your Website to Search Console</h2>
<p>Go to Google Search Console and sign in with a Google account the business controls, ideally a shared business account rather than a staff member's personal Gmail. When people leave, access should not leave with them.</p>
<h3>Domain Property or URL-Prefix Property?</h3>
${cards([
  ['Domain property (recommended)', 'Covers every version of your site: with and without www, http and https, and all subdomains. Verified by adding a DNS TXT record at your domain registrar or hosting panel.'],
  ['URL-prefix property', 'Covers only one exact address, for example https://www.yoursite.pk/. Easier to verify with an HTML file or tag, but data from other versions is missed.'],
])}
<h3>Verifying Through DNS</h3>
<ol>
<li>Choose <strong>Domain</strong>, type your domain without https or www, and copy the TXT record Google gives you.</li>
<li>Log in to the panel where your domain is managed (your registrar, hosting cPanel or a DNS service) and open the DNS records area.</li>
<li>Add a new <strong>TXT</strong> record, leave the host as @ (or blank), paste the value and save.</li>
<li>Return to Search Console and click <strong>Verify</strong>. DNS changes can take from a few minutes to a day; if it fails, wait and try again rather than adding the record twice.</li>
</ol>
<p>If a developer or agency built your website, ask them to add the record for you, but make sure the property is owned by your own account and that they are added as a user, not the other way round.</p>

<h2>Step 2: Submit Your Sitemap</h2>
<p>A sitemap is a file that lists your website's pages so Google can find them. Most website platforms create one automatically, usually at <code>/sitemap.xml</code> or <code>/sitemap_index.xml</code>. Open the <strong>Sitemaps</strong> report, enter the sitemap address and submit it. A status of "Success" means Google can read it. Check the number of discovered pages: if your site has 30 pages and the sitemap lists 4, something is missing.</p>

<h2>Step 3: Read the Performance Report</h2>
<p>The Performance report is where most of the value sits. It shows four numbers for the period you choose:</p>
${cards([
  ['Clicks', 'How many times someone clicked through to your site from Google Search.'],
  ['Impressions', 'How many times one of your pages appeared in results someone saw.'],
  ['CTR', 'Click-through rate: clicks divided by impressions.'],
  ['Average position', 'Roughly where your page appeared. Position 1 to 10 is usually page one.'],
])}
<h3>Four Questions to Ask the Performance Report</h3>
<ol>
<li><strong>Which searches find us?</strong> Open the <em>Queries</em> tab. Look for your service and area words, for example "skin specialist Clifton" or "school admission Gulistan-e-Jauhar". If you see only your business name, Google does not yet connect you with your services.</li>
<li><strong>Which pages get seen but not clicked?</strong> Switch to the <em>Pages</em> tab and sort by impressions. A page with many impressions and almost no clicks often has a weak title or description. Rewrite the title so it states the service, the area and a clear reason to click.</li>
<li><strong>What is close to page one?</strong> Look for queries with an average position between about 8 and 20. These are the cheapest wins: improving the page that ranks for them, adding detail and linking to it from other pages can move it onto page one.</li>
<li><strong>Is mobile different from desktop?</strong> Use the <em>Devices</em> tab. In Pakistan most local searches happen on phones, so a page that performs well on desktop but poorly on mobile usually has a speed or layout problem.</li>
</ol>
<p>Use the date filter's <strong>Compare</strong> option to set the last three months against the previous three months. Remember that the most recent two or three days are usually incomplete, and that Search Console keeps around 16 months of data, so export anything you want to keep longer.</p>

<h2>Step 4: Check That Your Pages Are Indexed</h2>
<p>A page that is not indexed cannot rank, however good it is. The <strong>Pages</strong> report (under Indexing) splits your URLs into indexed and not indexed, with a reason for each group.</p>
<h3>Common "Not Indexed" Reasons and What to Do</h3>
<table>
<thead><tr><th>Reason shown</th><th>What it usually means</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Crawled – currently not indexed</td><td>Google read the page but did not think it worth adding yet</td><td>Make the page more complete and useful, and link to it from your main pages</td></tr>
<tr><td>Discovered – currently not indexed</td><td>Google knows the URL but has not fetched it</td><td>Add internal links and keep it in the sitemap; this often clears with time</td></tr>
<tr><td>Excluded by "noindex" tag</td><td>The page tells Google not to index it</td><td>Remove the noindex setting if the page should appear (a common leftover from site launch)</td></tr>
<tr><td>Duplicate without user-selected canonical</td><td>Google sees it as a copy of another page</td><td>Make each page clearly different, or point it to the main version with a canonical tag</td></tr>
<tr><td>Not found (404)</td><td>The address no longer exists</td><td>Fine if the page was removed on purpose; redirect it if it moved</td></tr>
</tbody>
</table>
<p>Not every excluded URL is a problem. Tag pages, old test pages and duplicate versions are meant to stay out. Focus on the pages you want customers to find: your home page, service pages, city or area pages and contact page.</p>
<h3>Using URL Inspection for One Page</h3>
<p>Paste any page address into the search bar at the top of Search Console. URL Inspection tells you whether that page is on Google, when it was last crawled and which canonical Google chose. After publishing or significantly updating an important page, click <strong>Request indexing</strong>. Use it for key pages only; requesting the same page again and again does not speed things up.</p>

<h2>Step 5: See Which Sites Link to You</h2>
<p>The <strong>Links</strong> report shows your top linked pages, the top sites linking to you and your internal links. For a local business, the useful checks are simple: are your local directory listings, association memberships and partner websites showing up as linking sites? Are your most important service pages receiving internal links from your home page? If a key page has very few internal links, add links to it from related pages. For a step-by-step approach to earning links, read our guide on <a href="/what-is-backlinking-and-how-to-do-it/">how to do backlinking safely</a>.</p>

<h2>Step 6: Keep an Eye on Experience and Security</h2>
<ul>
<li><strong>Core Web Vitals:</strong> groups your pages as Good, Needs improvement or Poor for loading speed and stability on mobile and desktop. Fix "Poor" mobile pages first.</li>
<li><strong>HTTPS:</strong> confirms your pages are served securely.</li>
<li><strong>Manual actions:</strong> should say "No issues detected". If Google has taken action against spammy links or content, it appears here with an explanation.</li>
<li><strong>Security issues:</strong> warns if the site has been hacked or is showing harmful content. Act on this immediately.</li>
</ul>
<p>Search Console also sends email alerts for new problems to verified owners, so make sure the owner email is one that someone actually reads.</p>

<h2>Using Search Console for Local SEO</h2>
<p>Search Console is especially helpful for businesses that depend on nearby customers:</p>
<ul>
<li><strong>Filter queries by area names.</strong> Use a query filter containing your area or city (for example "Karachi", "DHA" or "Johar") to see which local searches already show your site.</li>
<li><strong>Find missing area pages.</strong> If impressions appear for an area you serve but you have no page about it, a well-written page for that area can capture those searches.</li>
<li><strong>Check the page your Business Profile links to.</strong> Many businesses link their profile to the home page. If a specific service or branch page performs better in Search Console, consider linking to that page instead. Our <a href="/google-business-profile/">Google Business Profile optimisation</a> service covers this as part of setup.</li>
<li><strong>Watch near-me style searches.</strong> Searches like "clinic near me" depend heavily on Maps. If they appear in Search Console with low positions, the work is usually on your profile, reviews and local relevance; see <a href="/google-maps-ranking/">how Google Maps ranking works</a>.</li>
</ul>

<h2>A Simple Monthly Search Console Routine</h2>
<ol>
<li>Open Performance, compare the last 28 days with the previous period and note clicks and impressions.</li>
<li>List three queries in positions 8 to 20 and improve the pages that rank for them.</li>
<li>Find one page with high impressions and low CTR and rewrite its title and description.</li>
<li>Check the Pages report for any important page that has dropped out of the index.</li>
<li>Check Manual actions and Security issues, then glance at Core Web Vitals.</li>
</ol>
<p>Fifteen to thirty minutes a month is enough for most small businesses. Write down what you changed and when, so that next month you can see whether it helped.</p>

<h2>Want Google Peak to Set It Up for You?</h2>
<p>If you would rather not touch DNS records and reports, Google Peak can set up Search Console with you as the owner, connect it to your Business Profile work and send you a plain-language summary of what to fix first. <a href="https://wa.me/923026644789" target="_blank" rel="noopener">WhatsApp Google Peak on +92 302 6644789</a> with your website address.</p>
`,
  faq: [
    ['Is Google Search Console free?', 'Yes. Search Console is a free tool from Google for anyone who can verify ownership of a website.'],
    ['How long after setup does data appear?', 'Data usually starts appearing within a few days of verification. Domain properties can also show some data collected before you verified.'],
    ['What is a good average position?', 'Positions 1 to 10 are usually the first page. Look at position for each important query rather than the site-wide average, which mixes many searches.'],
    ['Does Search Console show Google Maps calls?', 'No. Calls, direction requests and messages are counted in your Google Business Profile performance screen. Search Console covers clicks from Google Search results to your website.'],
    ['Should my web developer own the Search Console property?', 'No. The business should own it with its own Google account and add the developer or agency as a user, so access stays with the business.'],
  ],
  related: [['/google-business-profile/', 'Google Business Profile Optimisation'], ['/google-maps-ranking/', 'Google Maps Ranking Service'], ['/seo-search-engine-optimization/', 'SEO Checklist for Small Businesses'], ['/what-is-backlinking-and-how-to-do-it/', 'How to Do Backlinking Safely']],
  sources: 'Further reading: Google Search Console Help — https://support.google.com/webmasters',
  images: [
    v('google-search-console-guide-pakistan-performance-report-chart', 'Google Search Console guide: a business owner in Pakistan reviewing search clicks and impressions on a laptop dashboard', 'Google Search Console Performance Report for Business Owners', 'Reading clicks, impressions, CTR and position in Search Console. Illustration by Google Peak, Karachi.', 'Google Peak illustration for its Google Search Console guide, showing a business owner in Karachi reviewing search clicks, impressions and position trends to find local SEO opportunities.'),
    v('google-search-console-guide-pakistan-indexing-links-chart', 'Google Search Console guide: checking which website pages are indexed and which sites link to them', 'Indexing and Links in Google Search Console', 'Checking page indexing and backlinks in Search Console. Illustration by Google Peak, Pakistan.', 'Google Peak illustration showing how Search Console helps businesses in Pakistan check which pages are indexed, inspect individual URLs and see the websites that link to them.'),
  ],
};

export const guidePages = [whatIsSeo, seoChecklist, seoCw, cwDef, blHow, blBen, rewrite, energy, gscGuide];
