// Static site generator for the Lifeline Crew site. Run: node src/build.js  -> writes ./dist
const fs = require('fs');
const path = require('path');
const L = require('./lib/layout');
const { composer, firstLower, C, esc, t, tok, plain, ICON, indIcon, waHref, waNeed, waChip, ctaRow, pickerChips, quoteForm, faqHtml, finalCta, page, faqNode, howToNode, waBtn, callBtn, addressHtml, mapsUrl } = L;
const industries = [...require('./data/industries'), ...require('./data/industries-more')];
const cities = require('./data/cities');
const guides = require('./data/guides');
const newAnswers = new Set(require('./data/answers-more').map((a) => a.slug));
const answers = [...require('./data/answers'), ...require('./data/answers-more')];
const citiesMore = require('./data/cities-more');
const cityCare = require('./data/care'); const across = require('./data/across'); const cityGeo = require('./data/cities-new').geo;
const DISTRICTS = 38; // Hosur and Krishnagiri are one district, so there is one more page than districts.
const roles = require('./data/roles');
const focusPages = require('./data/focus');
const resources = require('./data/resources');
const W = require('./data/wages');
const services = require('./data/services');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const pages = []; // registry: {path, title, description, keyword, type}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

function write(rel, html) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
function emit(p, opts, meta) {
  pages.push({ path: p, title: opts.title, description: opts.description, keyword: meta.keyword, type: meta.type, noindex: !!opts.noindex, updated: opts.updated || C.updated, faqs: meta.faqs || [], summary: meta.summary || '' });
  write(p === '/' ? 'index.html' : p.replace(/^\//, '') + 'index.html', page({ path: p, ...opts }));
}
const indBySlug = Object.fromEntries(industries.map((i) => [i.slug, i]));
const cityBySlug = Object.fromEntries(cities.map((c) => [c.slug, c]));
const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
const HOME = { name: 'Home', path: '/' };
const roleBySlug = Object.fromEntries(roles.map((r) => [r.slug, r]));
// Child pages (city + role, industry + role) by parent slug, for links from the parent.
const childrenOf = (type, slug) => focusPages.filter((f) => f.parent[0] === type && f.parent[1] === slug);
const updated1 = `<p class="meta">${ICON.clock}Updated ${C.phase1Display} · Lifeline Crew, ${esc(C.address.locality)}, ${esc(C.address.city)}</p>`;
const inNeed = (name) => (/staff$/i.test(name) ? lc(name) : `staff for ${lc(name)}`);
const updated = `<p class="meta">${ICON.clock}Updated ${C.updatedDisplay} · Lifeline Crew, ${esc(C.address.locality)}, ${esc(C.address.city)}</p>`;
const lc = (s) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

// ---------- shared blocks ----------
const STEPS = (what) => [
  ['Send the requirement', `WhatsApp or call ${C.phoneDisplay} with the role, how many people, the location and the date you need them${what ? ' for ' + what : ''}.`],
  ['Get a written quote', 'We confirm wages, shifts, the contract length and our charges in writing. Turnaround: {{TURNAROUND}}.'],
  ['Interview shortlisted people', 'We screen candidates against your checklist and send profiles. You interview and select.'],
  ['Joining and follow-up', 'We coordinate documents and joining day. Replacement terms if someone leaves: {{REPLACEMENT}}.'],
];
const steps = (what) => `<section class="alt"><div class="wrap"><h2>How hiring through Lifeline works</h2>
<ol class="steps">${STEPS(what).map(([h, x]) => `<li><strong>${esc(h)}</strong>${t(x)}</li>`).join('')}</ol></div></section>`;

const SERVICE_CTX = { 'contract-staffing': 'on contract staffing', 'bulk-hiring': 'in a bulk hiring drive' };
// Right-hand hero card: tap a chip to open WhatsApp with a message about that exact need.
const heroCard = (title, chips, note = 'WhatsApp opens with your message ready. Add headcount and location, then send.') =>
  `<aside class="hero-card" aria-label="${esc(title)}"><p class="hc-title">${ICON.chat}${esc(title)}</p>${chips}<p class="hc-note">${esc(note)}</p></aside>`;

const linkCards = (items, base, iconFn, sub) => `<div class="grid grid-ic">${items.map((x) => `<a class="card card-ic" href="/${base}/${x.slug}/"><span class="ic">${iconFn(x)}</span><span><span class="ct">${esc(x.name)}</span>${sub ? `<small>${esc(sub(x))}</small>` : ''}</span>${ICON.arrow}</a>`).join('')}</div>`;
const roleList = (ind) => ind.roles.flatMap((g) => g.items);

const TURN = C.facts.TURNAROUND || '';
const turnParts = TURN.match(/(\d+)\s*hours?.*?(\d+)\s*days?/i);
const stats = [
  C.googleRating ? { n: `${C.googleRating.rating}<span>★</span>`, l: `Google rating from ${C.googleRating.count} reviews`, s: `as of ${C.googleRating.asOf}` } : null,
  turnParts ? { n: `${turnParts[1]}<span>hrs</span>`, l: 'to supply helpers and packers', s: 'owner-confirmed turnaround' } : null,
  turnParts ? { n: `${turnParts[2]}<span>days</span>`, l: 'for skilled roles', s: 'profiles to your inbox' } : null,
  { n: `${roles.length + 1}`, l: 'roles supplied', s: 'office staff and support staff' },
  { n: `${DISTRICTS}`, l: 'Tamil Nadu districts', s: 'served from Chennai' },
].filter(Boolean);
const statStrip = `<div class="stats">${stats.map((s) => `<div class="stat"><b>${s.n}</b><span>${esc(s.l)}</span><small>${esc(s.s)}</small></div>`).join('')}</div>`;

const MODEL_FACTS = {
  'contract-staffing': ['Ours', 'A monthly invoice: wages, PF, ESI and our charge'],
  'bulk-hiring': ['Yours or ours', 'A monthly invoice, or a charge per person'],
};

// Dot map of the districts, plotted from real coordinates, with lines from the Chennai office.
const GEO = {
  chennai: [13.08, 80.27, 10, 4, 'start'], tiruvallur: [13.14, 79.91, -9, -4, 'end'], kanchipuram: [12.83, 79.70, -9, 4, 'end'],
  chengalpattu: [12.69, 79.98, 9, 13, 'start'], vellore: [12.92, 79.13, -9, -6, 'end'], hosur: [12.74, 77.83, -9, 4, 'end'],
  krishnagiri: [12.52, 78.21, 9, 4, 'start'], salem: [11.66, 78.15, 9, 4, 'start'], namakkal: [11.22, 78.17, 9, 4, 'start'],
  erode: [11.34, 77.72, -9, 2, 'end'], tiruppur: [11.11, 77.34, -9, -6, 'end'], coimbatore: [11.02, 76.96, 0, 19, 'middle'],
  karur: [10.96, 78.08, 9, 5, 'start'], dindigul: [10.36, 77.98, -9, 4, 'end'], tiruchirappalli: [10.79, 78.70, 0, 19, 'middle'],
  thanjavur: [10.79, 79.14, 9, 4, 'start'], madurai: [9.93, 78.12, 9, 4, 'start'], thoothukudi: [8.76, 78.13, 9, 6, 'start'],
  tirunelveli: [8.71, 77.76, -9, 4, 'end'], nagercoil: [8.18, 77.41, 9, 4, 'start'],
  ...cityGeo,
};
// Approximate state outline (coast and borders), traced from a few known points. Decorative; the caption says it is approximate.
const TN_OUTLINE = [[13.55,80.32],[13.08,80.29],[12.62,80.19],[11.93,79.83],[11.4,79.76],[10.85,79.85],[10.3,79.86],[10.0,79.3],[9.74,79.0],[9.3,79.1],[9.1,78.6],[8.78,78.16],[8.5,78.12],[8.08,77.54],[8.3,77.2],[9.0,77.15],[9.5,77.25],[10.0,77.15],[10.3,76.9],[10.7,76.8],[11.0,76.6],[11.4,76.4],[11.65,76.6],[11.8,76.95],[12.0,77.45],[12.25,77.6],[12.6,77.55],[12.85,77.95],[12.95,78.3],[13.05,78.55],[12.95,79.0],[13.2,79.4],[13.35,79.85]];
const px = (lat, lon) => [Math.round((lon - 75.6) * 100 + 10), Math.round((13.5 - lat) * 100 + 20)];
function tnMap() {
  const hq = px(GEO.chennai[0], GEO.chennai[1]);
  const pts = cities.filter((c) => GEO[c.slug]).map((c) => ({ c, g: GEO[c.slug], p: px(GEO[c.slug][0], GEO[c.slug][1]) }));
  // Give each dot the first label position that hits no other dot or label. A dot with no free space stays unlabelled; the list beside the map names every district.
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const dots = pts.map((x) => [x.p[0] - 13, x.p[1] - 5, x.p[0] + 13, x.p[1] + 5]); const taken = [];
  const major = ['chennai', 'erode', 'coimbatore', 'madurai', 'tiruchirappalli', 'salem', 'hosur', 'tiruppur', 'tirunelveli', 'vellore', 'thoothukudi', 'nagercoil'];
  for (const x of [...pts].sort((a, b) => (major.includes(b.c.slug) - major.includes(a.c.slug)))) {
    const w = x.c.name.length * 8.4;
    for (const g of [x.g.slice(2), [9, 4, 'start'], [-9, 4, 'end'], [0, 19, 'middle'], [0, -10, 'middle']]) {
      const left = x.p[0] + g[0] - (g[2] === 'end' ? w : g[2] === 'middle' ? w / 2 : 0); const y = x.p[1] + g[1];
      const box = [left, y - 13, left + w, y + 3];
      if (box[0] < 0 || box[2] > 590 || taken.some((t) => hit(t, box)) || dots.some((d, i) => pts[i] !== x && hit(d, box))) continue;
      taken.push(box); x.label = g; break;
    }
  }
  return `<figure class="tn-map"><svg viewBox="0 0 590 600" role="img" aria-labelledby="tnm-t"><title id="tnm-t">Map of the ${DISTRICTS} Tamil Nadu districts Lifeline Crew serves from its Chennai office</title>
<path class="tn-land" d="M${TN_OUTLINE.map(([la, lo]) => px(la, lo).join(' ')).join('L')}Z"/>
<g class="tn-lines">${pts.filter((x) => x.c.slug !== 'chennai').map((x) => `<path d="M${hq[0]} ${hq[1]}L${x.p[0]} ${x.p[1]}"/>`).join('')}</g>
${pts.map((x) => `<a href="/cities/${x.c.slug}/" class="tn-pt${x.c.slug === 'chennai' ? ' tn-hq' : ''}" aria-label="${esc(x.c.name)}"><circle cx="${x.p[0]}" cy="${x.p[1]}" r="${x.c.slug === 'chennai' ? 10 : 6}"/>${x.label ? `<text x="${x.p[0] + x.label[0]}" y="${x.p[1] + x.label[1]}" text-anchor="${x.label[2]}">${esc(x.c.name)}</text>` : ''}</a>`).join('')}
</svg><figcaption>City positions are to scale; the state outline is approximate. Chennai is our office, and every other district is served from there.</figcaption></figure>`;
}

// ---------------- HOME ----------------
const homeFaqs = [
  { q: 'How much does a manpower agency charge in Chennai?', a: "For contract staff, agencies add a monthly service charge to wages, PF and ESI, plus 18% GST. Published market charges run from about 5% to 15% or more on top of wages. Rates depend on role, headcount and duration. Lifeline Crew's fee is {{FEE}}. WhatsApp your role for a written quote." },
  { q: 'How fast can Lifeline Crew supply staff?', a: 'Speed depends on the role, the location and the wage offered. Helpers, packers and housekeeping staff near Chennai usually join faster than accounts, HR or telecalling staff, who often serve a notice period. Our turnaround: {{TURNAROUND}}. Send the role, headcount, location and joining date on WhatsApp and we will give you a date in writing.' },
  { q: 'Do you do bulk hiring?', a: 'Yes. Lifeline Crew handles bulk hiring of helpers, packers, pickers, housekeeping staff, telecallers and office staff across Tamil Nadu, from our Chennai office. Tell us the roles, headcount per shift, wage and joining date.[[ Largest order size so far: {{CAPACITY}}.]] Our bulk hiring checklist explains what to prepare before the drive starts.' },
  { q: 'What is the replacement guarantee?', a: "If a person leaves or does not suit the work, the agency sends someone else. On contract orders this cover normally runs for the life of the contract, so ask how fast a replacement arrives and how empty shifts are deducted. Lifeline Crew's replacement terms are {{REPLACEMENT}}." },
  { q: 'Which roles does Lifeline Crew supply?', a: 'Office roles: accounts, admin, HR, reception and telecalling staff. Support roles: housekeeping staff, house maids, hostel wardens, pickers, packers and helpers. Care roles: staff nurses and elder care staff. We supply them on contract or in bulk, for orders of five or more people. We do not recruit for technical or skilled trade posts.' },
  { q: 'What documents do I need to hire through an agency?', a: 'For contract staffing you sign a service agreement and share your work-order details. If the contractor has 50 or more contract workers, it needs a licence under the OSH Code, and you may have principal-employer duties. Workers bring identity, address and bank documents. We send a checklist with every quote.' },
  { q: 'Which agency supplies housekeeping, security, BPO and factory staff in Chennai?', a: 'Lifeline Crew supplies housekeeping staff, telecallers for BPOs, office staff, and helpers and packers for factories in Chennai and across Tamil Nadu. Security guards are different: only agencies holding a PSARA licence may supply them, so ask any agency for that licence. WhatsApp +91 99622 99076 with your requirement.' },
];
{
  const homeSummary = `<strong>Lifeline Crew</strong> supplies contract and bulk manpower to employers across Tamil Nadu from ${esc(C.address.locality)}, Chennai. Office staff: accounts, admin, HR, reception and telecallers. Support staff: housekeeping, house maids, hostel wardens, pickers, packers and helpers. Care staff: nurses and elder care attendants. Orders start at five people. Turnaround: ${tok('{{TURNAROUND}}')}.`;
  const body = `<section class="hero hero-home"><div class="wrap hero-grid">
<div class="hero-copy">
<p class="pill">${ICON.pin}Aminjikarai, Chennai. Supplying staff across Tamil Nadu</p>
<h1>Contract and bulk manpower supply for employers across Tamil Nadu</h1>
<p class="ta" lang="ta">தமிழ்நாடு முழுவதும் நிறுவனங்களுக்கு பணியாளர்களை வழங்குகிறோம்</p>
<p class="summary">${homeSummary}</p>
${ctaRow('hero', DEFAULT_WA())}
${C.googleRating ? `<a class="rating" href="${esc(C.googleRating.url)}" rel="noopener"><span class="stars">${ICON.star.repeat(5)}</span><span><strong>${C.googleRating.rating} on Google</strong>, ${C.googleRating.count} reviews (as of ${C.googleRating.asOf})</span></a>` : ''}
</div>
${composer({ loc: 'hero_home', title: 'Build your staff request' })}
</div></section>

${turnParts ? `<section class="board" aria-labelledby="board-h"><div class="wrap board-grid">
<div><h2 id="board-h">How fast we supply</h2><p>Confirmed turnaround from the day we agree your requirement in writing.</p></div>
<dl class="board-rows">
<div><dt>Helpers, pickers and packers</dt><dd><b>${turnParts[1]}</b> hours</dd></div>
<div><dt>Skilled roles: accounts, admin, HR, reception, telecallers, wardens, nurses and elder care staff</dt><dd><b>${turnParts[2]}</b> days</dd></div>
</dl></div></section>` : ''}

<section class="alt" aria-labelledby="roles-h"><div class="wrap"><h2 id="roles-h">The staff we supply</h2><p class="lead">Each role page shows what to put in the order, how to work out the headcount and what the law sets as the lowest wage.</p>
${linkCards(roles, 'roles', (x) => ICON[x.icon], (x) => x.chips.slice(0, 3).join(', '))}</div></section>

<section aria-labelledby="models-h"><div class="wrap">
<h2 id="models-h">Two ways to hire through Lifeline Crew</h2>
<p class="lead">Both cover every role we supply. Each has its own page with what is included, costs and common questions.</p>
<div class="models">${services.map((s) => { const m = MODEL_FACTS[s.slug] || ['', '']; return `<article class="model"><span class="ic">${ICON[s.icon]}</span><h3><a href="/services/${s.slug}/">${esc(s.name)}</a></h3><p>${esc(s.short)}</p><dl><div><dt>Whose payroll</dt><dd>${m[0]}</dd></div><div><dt>You pay</dt><dd>${m[1]}</dd></div></dl>${waChip('home_models', `Ask about ${lc(s.name)}`, s.waText)}</article>`; }).join('')}</div>
<p><a class="link" href="/services/">Compare contract staffing and bulk hiring ${ICON.arrow}</a></p>
</div></section>

<section class="alt" aria-labelledby="ind-h"><div class="wrap">
<h2 id="ind-h">Where our staff work</h2>
<p class="lead">Open a workplace type for the roles we supply there and the questions employers ask, or tap the green button to message us straight away.</p>
<ul class="ind-list">${industries.map((x) => `<li><a class="ind-link" href="/industries/${x.slug}/"><span class="ic">${indIcon(x.slug)}</span><span><span class="ct">${esc(x.name)}</span><small>${esc(roleList(x).slice(0, 3).join(', '))}</small></span></a><a class="ind-wa" href="${esc(waHref(waNeed(`staff for ${x.name}`, '\nRole: ')))}" data-loc="home_industry" aria-label="WhatsApp us about ${esc(x.name)} staff">${ICON.wa}</a></li>`).join('')}</ul>
</div></section>

<section class="cities-sec" aria-labelledby="city-h"><div class="wrap map-grid">
<div><h2 id="city-h">All 38 districts, one Chennai office</h2>
<p class="lead">Every line on the map starts at our office in Aminjikarai. Each city page covers its industrial estates, local industries and the roles employers there hire.</p>
<ul class="city-list">${cities.map((c) => `<li><a href="/cities/${c.slug}/">${esc(c.name)}</a></li>`).join('')}</ul></div>
${tnMap()}
</div></section>

${steps('')}

<section id="quote-sec" class="quote-sec"><div class="wrap quote-grid">
<div><h2>Prefer a form? Six fields, one WhatsApp message</h2><p class="lead">The form writes the message for you, so nothing gets missed: role, headcount, work location, start date, company and phone.</p>
<ul class="ticks"><li>${ICON.shield}Written quote before you commit</li><li>${ICON.clock}Turnaround: ${tok('{{TURNAROUND}}')}</li><li>${ICON.users}On contract or in bulk, from five people</li></ul></div>
${quoteForm({ id: 'quote' })}</div></section>

${faqHtml(homeFaqs)}

<section aria-labelledby="qa-h"><div class="wrap"><h2 id="qa-h">Quick answers before you hire</h2><p class="lead">Short, sourced answers to the questions employers ask us most.</p><ul class="qa-list">${answers.map((x) => `<li><a href="/answers/${x.slug}/"><span class="ct">${esc(x.q)}</span></a></li>`).join('')}</ul><p><a class="link" href="/answers/">All answers ${ICON.arrow}</a></p></div></section>

<section class="alt"><div class="wrap"><h2>Hiring guides</h2><div class="grid grid-lg">${guides.map((g) => `<a class="card card-guide" href="/guides/${g.slug}/"><span class="ic">${ICON.book}</span><span class="ct">${esc(g.h1)}</span><small>${esc(g.description)}</small></a>`).join('')}</div>
<h2>Rates and formats</h2><ul class="links">${resources.map((r) => `<li><a href="/resources/${r.slug}/">${ICON.contract}${esc(r.name)}</a></li>`).join('')}</ul></div></section>

${finalCta(DEFAULT_WA())}`;
  emit('/', {
    updated: C.phase1,
    title: 'Manpower Supply Agency in Tamil Nadu | Lifeline Crew',
    alternates: [['en-IN', '/'], ['ta-IN', '/ta/'], ['x-default', '/']],
    description: 'Contract and bulk manpower in Tamil Nadu: accounts, admin, HR, reception, telecallers, housekeeping, maids, wardens, pickers, packers, helpers. WhatsApp us.',
    body,
    schema: [faqNode(homeFaqs), howToNode(`${C.url}/#howto`, 'How to hire staff through Lifeline Crew', STEPS(''))],
  }, { keyword: 'manpower agency tamil nadu', type: 'home', faqs: homeFaqs });
}
function DEFAULT_WA() { return 'Hi Lifeline Crew, I need staff.\nRole: \nHow many: \nWork location: \nNeeded by: '; }

// ---------------- SERVICES ----------------
for (const s of services) {
  const p = `/services/${s.slug}/`;
  const crumbs = [HOME, { name: 'Services', path: '/services/' }, { name: s.name, path: p }];
  const g = guideBySlug[s.guide];
  const others = services.filter((x) => x !== s);
  const body = `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><span class="ic ic-xl">${ICON[s.icon]}</span>
<h1>${esc(s.h1)}</h1>
<p class="ta" lang="ta">${esc(s.tamil)}</p>
<p class="summary">${t(s.summary)}</p>
${ctaRow('hero', s.waText)}
${updated1}</div>
${composer({ loc: 'hero_service', title: `Request ${lc(s.name)}`, ctx: SERVICE_CTX[s.slug] || '' })}
</div></section>

<section><div class="wrap cols">
<div><h2>What ${lc(s.name)} includes</h2><ul class="ticks ticks-col">${s.included.map((x) => `<li>${ICON.shield}<span>${t(x)}</span></li>`).join('')}</ul></div>
<div><h2>When ${lc(s.name)} suits you</h2><ul class="ticks ticks-col">${s.suits.map((x) => `<li>${ICON.userCheck}<span>${t(x)}</span></li>`).join('')}</ul>
<div class="note"><h3>What does ${lc(s.name)} cost?</h3><p>${t(s.cost)}</p></div></div>
</div></section>

${steps(lc(s.name))}

<section><div class="wrap"><h2>${esc(s.name)} by industry</h2>
${linkCards(s.relatedIndustries.map((x) => indBySlug[x]).filter(Boolean), 'industries', (x) => indIcon(x.slug), (x) => roleList(x).slice(0, 3).join(', '))}
${g ? `<p><a class="link" href="/guides/${g.slug}/">Read the guide: ${esc(g.h1)} ${ICON.arrow}</a></p>` : ''}
</div></section>

${faqHtml(s.faqs, `${s.name}: questions employers ask`)}

<section class="quote-sec"><div class="wrap">${quoteForm({ service: s.name })}</div></section>

<section class="alt"><div class="wrap"><h2>Our other service</h2><div class="grid grid-lg">${others.map((o) => `<a class="card card-ic" href="/services/${o.slug}/"><span class="ic">${ICON[o.icon]}</span><span><span class="ct">${esc(o.name)}</span><small>${esc(o.short)}</small></span>${ICON.arrow}</a>`).join('')}</div></div></section>

${finalCta(s.waText, `Ready to start ${lc(s.name)}? Message us now.`)}`;
  emit(p, {
    updated: C.phase1, title: s.title, description: s.description, body, crumbs, waContext: { label: `${s.name}: send my requirement`, text: s.waText },
    schema: [
      { '@type': 'Service', '@id': `${C.url}${p}#service`, name: s.name, serviceType: s.name, description: plain(s.summary) || s.description, provider: { '@id': `${C.url}/#org` }, areaServed: { '@type': 'State', name: 'Tamil Nadu' }, audience: { '@type': 'BusinessAudience', name: 'Employers in Tamil Nadu' }, url: C.url + p, availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${C.wa}`, servicePhone: { '@type': 'ContactPoint', telephone: C.tel } } },
      faqNode(s.faqs),
    ],
  }, { keyword: s.primaryKeyword, type: 'service', faqs: s.faqs, summary: s.summary });
}

emit('/services/', {
  updated: C.phase1,
  title: 'Contract and Bulk Manpower Supply in TN | Lifeline Crew',
  description: 'Two services for employers in Tamil Nadu: contract staffing on our payroll, and bulk hiring for one start date. See which one fits, then WhatsApp your role.',
  crumbs: [HOME, { name: 'Services', path: '/services/' }],
  schema: [{ '@type': 'ItemList', name: 'Staffing services', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${C.url}/services/${s.slug}/` })) }],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Contract and Bulk Manpower Supply in Tamil Nadu</h1><p class="ta" lang="ta">எங்கள் சேவைகள்</p>
<p class="summary">Lifeline Crew offers two services: contract staffing and bulk hiring. Contract staffing keeps the workers on our payroll for a monthly charge. Bulk hiring fills many posts for one start date. Both cover the same roles: accounts, admin, HR, reception, telecalling, housekeeping, house maids, hostel wardens, pickers, packers, helpers, staff nurses and elder care staff.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${composer({ loc: 'hero_services' })}</div></section>
<section><div class="wrap"><div class="grid grid-svc">${services.map((s) => `<article class="card svc"><span class="ic ic-lg">${ICON[s.icon]}</span><h2 class="h3"><a href="/services/${s.slug}/">${esc(s.name)}</a></h2><p>${esc(s.short)}</p><div class="svc-cta"><a class="link" href="/services/${s.slug}/">Details ${ICON.arrow}</a>${waChip('services_hub', 'Enquire', s.waText)}</div></article>`).join('')}</div></div></section>
<section class="alt"><div class="wrap"><h2>Contract staffing or bulk hiring?</h2>
<div class="tbl"><table><thead><tr><th>Service</th><th>Whose payroll</th><th>How you pay</th><th>Suits</th></tr></thead><tbody>
<tr><td><strong><a href="/services/contract-staffing/">Contract staffing</a></strong></td><td>Lifeline's</td><td>Monthly invoice</td><td>Steady posts, seasonal peaks and leave cover</td></tr>
<tr><td><strong><a href="/services/bulk-hiring/">Bulk hiring</a></strong></td><td>Either</td><td>Monthly, or per person</td><td>A new site, a sale event or a new calling team</td></tr>
</tbody></table></div>
<p><a class="link" href="/roles/">See every role we supply ${ICON.arrow}</a></p></div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'contract and bulk manpower supply tamil nadu', type: 'hub' });

// ---------------- INDUSTRIES ----------------
// Links from an industry page to its role pages and any child page.
const indRoleLinks = (ind) => {
  const l = [...childrenOf('industries', ind.slug).map((f) => [f.path, f.crumb]), ...roles.filter((r) => r.industries.includes(ind.slug)).map((r) => [`/roles/${r.slug}/`, r.name])];
  return l.length ? `<section class="tight"><div class="wrap"><h2 class="h3">Role pages for ${esc(ind.name.toLowerCase())}</h2><ul class="links links-row">${l.map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ul></div></section>\n\n` : '';
};

for (const ind of industries) {
  const p = `/industries/${ind.slug}/`;
  const crumbs = [HOME, { name: 'Industries', path: '/industries/' }, { name: ind.name, path: p }];
  const waText = waNeed(inNeed(ind.name), '\nRole: ');
  const body = `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><span class="ic ic-xl">${indIcon(ind.slug)}</span>
<h1>${esc(ind.h1)}</h1>
<p class="ta" lang="ta">${esc(ind.tamil)}</p>
<p class="summary">${t(ind.summary)}</p>
${ctaRow('hero', waText)}
${updated1}</div>
${composer({ loc: 'hero_role', title: `Request ${inNeed(ind.name)}`, roles: roleList(ind).slice(0, 8), ctx: `(${ind.name})` })}
</div></section>

<section><div class="wrap"><h2>Roles we supply</h2>
<p class="lead">Tap any role to send us a WhatsApp message about it. Add headcount and location, then press send.</p>
<div class="grid grid-lg">${ind.roles.map((g) => `<div class="card role-card"><h3>${esc(g.group)}</h3><div class="chips chips-sm">${g.items.map((r) => waChip('role_card', r, waNeed(`${lc(r)} for ${ind.name}`))).join('')}</div></div>`).join('')}</div>
</div></section>

${indRoleLinks(ind)}<section class="alt"><div class="wrap"><h2>Contract staffing or bulk hiring?</h2>
<div class="tbl"><table><thead><tr><th>Service</th><th>When it fits</th><th>Example</th></tr></thead><tbody>
${ind.models.map((m) => { const s = services.find((x) => x.name.toLowerCase() === m.model.toLowerCase()); return `<tr><td><strong>${s ? `<a href="/services/${s.slug}/">${esc(m.model)}</a>` : esc(m.model)}</strong></td><td>${t(m.bestFor)}</td><td>${t(m.example)}</td></tr>`; }).join('')}
</tbody></table></div>
<p class="meta">Examples are illustrations of typical requests, not named clients.</p>
</div></section>

<section><div class="wrap prose"><h2>What matters when hiring for ${esc(ind.name.toLowerCase())} in Tamil Nadu</h2>
${ind.context.map((x) => `<p>${t(x)}</p>`).join('')}
<h3>What we check before sending candidates</h3>
<ul class="ticks ticks-col">${ind.screening.map((x) => `<li>${ICON.shield}<span>${t(x)}</span></li>`).join('')}</ul>
</div></section>

${steps(ind.name.toLowerCase())}

${faqHtml(ind.faqs, `${ind.name} hiring: questions employers ask`)}

<section class="quote-sec"><div class="wrap">${quoteForm({ industry: ind.name })}</div></section>

<section class="alt"><div class="wrap cols">
<div><h2>Related workplaces</h2><ul class="links">${ind.relatedIndustries.map((s) => indBySlug[s]).filter(Boolean).map((r) => `<li><a href="/industries/${r.slug}/">${indIcon(r.slug)}${esc(r.name)}</a></li>`).join('')}</ul></div>
<div><h2>Where we supply ${esc(inNeed(ind.name))}</h2><ul class="links">${ind.relatedCities.map((s) => cityBySlug[s]).filter(Boolean).map((c) => `<li><a href="/cities/${c.slug}/">${ICON.pin}Staff supply in ${esc(c.name)}</a></li>`).join('')}</ul></div>
</div></section>

${finalCta(waText, `Need ${inNeed(ind.name)}? Message us now.`)}`;
  emit(p, {
    updated: C.phase1,
    title: ind.title, description: ind.description, body, crumbs, waContext: { label: `Send my requirement: ${ind.name}`, text: waText },
    schema: [
      { '@type': 'Service', '@id': `${C.url}${p}#service`, name: ind.h1, serviceType: 'Manpower supply and recruitment', description: plain(ind.summary) || ind.description, provider: { '@id': `${C.url}/#org` }, areaServed: { '@type': 'State', name: 'Tamil Nadu' }, audience: { '@type': 'BusinessAudience', name: `${ind.name} employers` }, url: C.url + p,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `${ind.name} roles`, itemListElement: roleList(ind).map((r) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${r} supply` } })) } },
      faqNode(ind.faqs),
    ],
  }, { keyword: ind.primaryKeyword, type: 'industry', faqs: ind.faqs, summary: ind.summary });
}

// ---------------- CITIES ----------------
for (const c of cities) {
  const more = citiesMore[c.slug]; const kids = childrenOf('cities', c.slug);
  const cityFaqs = [...c.faqs, more.f];
  const p = `/cities/${c.slug}/`;
  const crumbs = [HOME, { name: 'Cities', path: '/cities/' }, { name: c.name, path: p }];
  const waText = waNeed(`staff in ${c.name}`, '\nRole: ').replace('\nWork location: ', '\nArea: ');
  const body = `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><p class="pill">${ICON.pin}${esc(c.name)}${c.district && c.district !== c.name ? ` · ${esc(c.district)} district` : ''}</p>
<h1>${esc(c.h1)}</h1>
<p class="ta" lang="ta">${esc(c.tamilName)}: நிறுவனங்களுக்கு பணியாளர்கள்</p>
<p class="summary">${t(c.summary)}</p>
${ctaRow('hero', waText)}
${updated1}</div>
${composer({ loc: 'hero_role', title: `Request staff in ${c.name}`, roles: c.roles.slice(0, 8), city: c.name })}
</div></section>

<section><div class="wrap"><h2>Industrial areas and business districts we serve in ${esc(c.name)}</h2>
<div class="grid grid-lg">${c.areas.map((a) => `<div class="card area"><h3>${ICON.pin}${esc(a.name)}</h3><p>${t(a.note)}</p></div>`).join('')}</div>
</div></section>

<section class="alt"><div class="wrap"><h2>Local industries and the staff we supply</h2>
<div class="grid grid-lg">${c.industries.map((x) => `<div class="card"><h3>${x.industrySlug && indBySlug[x.industrySlug] ? `<a href="/industries/${x.industrySlug}/">${esc(x.name)}</a>` : esc(x.name)}</h3><p>${t(x.note)}</p>${waChip('city_industry', `Staff for ${lc(x.name)}`, waNeed(`staff for ${lc(x.name)} in ${c.name}`, '\nRole: ').replace('\nWork location: ', '\nArea: '))}</div>`).join('')}</div>
${c.employers && c.employers.length ? `<p><strong>Large employers in the area include</strong> ${c.employers.map(esc).join('; ')}.</p><p class="meta">Named as examples of local employers, not Lifeline clients.</p>` : ''}
</div></section>

<section><div class="wrap prose"><h2>Typical roles employers in ${esc(c.name)} hire</h2>
<p>Tap a role to message us about it on WhatsApp.</p>
<div class="chips chips-sm">${c.roles.map((r) => waChip('city_role', r, waNeed(`${lc(r)} in ${c.name}`).replace('\nWork location: ', '\nArea: '))).join('')}</div>
<h2>Hiring in ${esc(c.name)}: what to plan for</h2>
${c.localNotes.map((x) => `<p>${t(x)}</p>`).join('')}
${c.slug !== 'chennai' ? `<p class="note">Lifeline Crew serves ${esc(c.name)} from our office in ${esc(C.address.locality)}, Chennai. Call or WhatsApp ${C.phoneDisplay}; we confirm the joining plan and timeline before you commit.</p>` : ''}
</div></section>

<section class="alt"><div class="wrap prose"><h2>${esc(more.h)}</h2>
${more.p.map((x) => `<p>${t(x)}</p>`).join('')}
${kids.map((k) => `<p><a class="link" href="${k.path}">${esc(k.crumb)} staff in ${esc(c.name)}: crew example and wages ${ICON.arrow}</a></p>`).join('')}
<h2>Staff nurses and elder care staff in ${esc(c.name)}</h2>
<p>${t(cityCare[c.slug])}</p>
<ul class="links links-row"><li><a href="/roles/staff-nurses/">Staff nurses</a></li><li><a href="/roles/elder-care-staff/">Elder care staff</a></li><li><a href="/roles/">All roles</a></li></ul>
</div></section>

${faqHtml(cityFaqs, `Hiring staff in ${c.name}: common questions`)}

<section class="quote-sec"><div class="wrap">${quoteForm({ city: c.name })}</div></section>

<section class="alt"><div class="wrap cols">
<div><h2>Industries we staff in ${esc(c.name)}</h2><ul class="links">${c.relatedIndustries.map((s) => indBySlug[s]).filter(Boolean).map((r) => `<li><a href="/industries/${r.slug}/">${indIcon(r.slug)}${esc(r.name)} staff</a></li>`).join('')}</ul></div>
<div><h2>Nearby areas</h2><ul class="links">${c.nearby.map((s) => cityBySlug[s]).filter(Boolean).map((n) => `<li><a href="/cities/${n.slug}/">${ICON.pin}Manpower supply in ${esc(n.name)}</a></li>`).join('')}</ul></div>
</div></section>

${finalCta(waText, `Need staff in ${c.name}? Message us now.`)}`;
  emit(p, {
    updated: C.phase1,
    title: c.title, description: c.description, body, crumbs, waContext: { label: `Staff in ${c.name}`, text: waText },
    schema: [
      { '@type': 'Service', '@id': `${C.url}${p}#service`, name: c.h1, serviceType: 'Manpower supply and recruitment', description: plain(c.summary) || c.description, provider: { '@id': `${C.url}/#org` }, areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'State', name: 'Tamil Nadu' } }, url: C.url + p },
      faqNode(cityFaqs),
    ],
  }, { keyword: c.primaryKeyword, type: 'city', faqs: cityFaqs, summary: c.summary });
}

// ---------------- ROLES ----------------
const wageRow = (r) => {
  const w = r.wage && W.SHOPS[r.wage];
  if (r.wageHtml) return `<section><div class="wrap prose"><h2>${esc(r.wageHeading || `What is the minimum wage for ${r.plural} in Tamil Nadu?`)}</h2>${r.wageHtml}
<p>${t(r.wageNote)}</p><p class="meta">Per month of 26 days, basic + DA, from 1 April 2026. Zone A is corporations. Source: <a href="${W.GO.hospital.url}" rel="noopener">${esc(W.GO.hospital.name)}</a>. Other roles: <a href="/resources/minimum-wages-tamil-nadu/">Tamil Nadu minimum wages</a>.</p></div></section>`;
  if (!w) return '';
  return `<section><div class="wrap prose"><h2>What is the minimum wage for ${esc(r.plural)} in Tamil Nadu?</h2>
<div class="tbl"><table><thead><tr><th>Shops, offices and warehouses</th><th>Zone A</th><th>Zone B</th><th>Zone C</th><th>Zone D</th></tr></thead><tbody><tr><td>${esc(w.label)}</td>${w.z.map((v) => `<td>${W.rs(v)}</td>`).join('')}</tr></tbody></table></div>
<p>${t(r.wageNote || '')}</p><p class="meta">Per month of 26 days, basic + DA, from 1 April 2026. Zone A is corporations and special grade municipalities. Full table, zones and Government Orders: <a href="/resources/minimum-wages-tamil-nadu/">Tamil Nadu minimum wages</a>.</p></div></section>`;
};
const serviceNode = (p, name, desc, area) => ({ '@type': 'Service', '@id': `${C.url}${p}#service`, name, serviceType: 'Manpower supply', description: desc, provider: { '@id': `${C.url}/#org` }, areaServed: area, audience: { '@type': 'BusinessAudience', name: 'Employers ordering five or more staff' }, url: C.url + p });
const TN = { '@type': 'State', name: 'Tamil Nadu' };
for (const r of roles) {
  const p = `/roles/${r.slug}/`;
  const waText = waNeed(r.plural);
  const links = [...r.links, ...r.industries.map((s) => indBySlug[s]).filter(Boolean).map((i) => [`/industries/${i.slug}/`, i.name])].filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i);
  const body = `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><span class="ic ic-xl">${ICON[r.icon]}</span>
<h1>${esc(r.h1)}</h1>
<p class="ta" lang="ta">${esc(r.tamil)}</p>
<p class="summary">${t(r.summary)}</p>
${ctaRow('hero', waText)}
${updated1}</div>
${composer({ loc: 'hero_role', title: `Request ${r.plural}`, roles: r.chips })}
</div></section>

<section><div class="wrap"><h2>What ${esc(r.plural)} do</h2>
<div class="grid grid-lg">${r.duties.map(([h, x]) => `<div class="card"><h3>${esc(h)}</h3><p>${t(x)}</p></div>`).join('')}</div></div></section>

<section class="alt"><div class="wrap prose"><h2>What to put in your order</h2>
<div class="tbl"><table><tbody>${r.specify.map(([h, x]) => `<tr><th scope="row">${esc(h)}</th><td>${t(x)}</td></tr>`).join('')}</tbody></table></div>
<h2>${esc(r.countHeading)}</h2>${r.count.map((x) => `<p>${t(x)}</p>`).join('')}</div></section>

${wageRow(r)}

<section class="alt"><div class="wrap cols">
<div><h2>Checks to agree before the first candidate</h2><ul class="ticks ticks-col">${r.checks.map((x) => `<li>${ICON.shield}<span>${t(x)}</span></li>`).join('')}</ul></div>
<div><h2>Contract or bulk?</h2><p>${t(r.model)}</p><p><a class="link" href="/services/">Compare contract staffing and bulk hiring ${ICON.arrow}</a></p></div>
</div></section>

<section><div class="wrap prose"><h2>Where in Tamil Nadu do employers need ${esc(r.plural)}?</h2>
<p>We supply ${esc(r.plural)} in all ${DISTRICTS} districts from our Chennai office. These places show how the need changes.</p>
<div class="tbl"><table><tbody>${across[r.slug].map(([s, x]) => `<tr><th scope="row"><a href="/cities/${s}/">${esc(cityBySlug[s].name)}</a></th><td>${esc(x)}</td></tr>`).join('')}</tbody></table></div>
<p><a class="link" href="/cities/">See every district we serve ${ICON.arrow}</a></p></div></section>

${faqHtml(r.faqs, `Hiring ${r.plural}: questions employers ask`)}

<section class="quote-sec"><div class="wrap">${quoteForm({ role: r.name })}</div></section>

<section class="alt"><div class="wrap cols">
<div><h2>Related pages</h2><ul class="links">${links.map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ul></div>
<div><h2>Roles often ordered together</h2><ul class="links">${r.related.map((s) => roleBySlug[s]).map((x) => `<li><a href="/roles/${x.slug}/">${ICON[x.icon]}${esc(x.name)}</a></li>`).join('')}</ul></div>
</div></section>

${finalCta(waText, `Need ${r.plural}? Message us now.`)}`;
  emit(p, {
    updated: C.phase1, title: r.title, description: r.description, body, crumbs: [HOME, { name: 'Roles', path: '/roles/' }, { name: r.name, path: p }], waContext: { label: `${r.name}: send my requirement`, text: waText },
    schema: [serviceNode(p, r.h1, plain(r.summary) || r.description, TN), faqNode(r.faqs)],
  }, { keyword: r.primaryKeyword, type: 'role', faqs: r.faqs, summary: r.summary });
}
{
  const groups = [['Office and front desk', ['accounts-staff', 'admin-staff', 'hr-staff', 'receptionists', 'telecallers']], ['Site, warehouse and residential', ['housekeeping-staff', 'house-maids', 'hostel-wardens', 'pickers-packers', 'helpers']], ['Nursing and elder care', ['staff-nurses', 'elder-care-staff']]];
  const hubFaqs = [
    { q: 'What is the smallest order Lifeline Crew takes?', a: 'We work with organisations that need five or more people at one time. The five can be a mix of roles, such as two receptionists and three housekeeping staff for one office, or one role across two or three sites. For a single hire, a job portal is usually the quicker and cheaper way.' },
    { q: 'Can one order include office staff and helpers?', a: 'Yes. Send one list with the role, headcount, shift and start date for each. We quote every role on its own line, because wages and skills differ. Helpers can usually join first: our turnaround is {{TURNAROUND}}.' },
    { q: 'Do you supply security guards?', a: 'Not at present. Private security guards can be supplied only by an agency that holds a licence under the PSARA law for the state. We recruit the other facility roles, and our answer on security guard charges explains what to check in a licensed agency and what a guard should cost.' },
  ];
  emit('/roles/', {
    updated: C.phase1,
    title: 'Staff Supply by Role Across Tamil Nadu | Lifeline Crew',
    description: 'Choose a role: housekeeping, helpers, packers, wardens, nurses, elder care, accounts, HR or telecalling staff in Tamil Nadu. WhatsApp +91 99622 99076.',
    crumbs: [HOME, { name: 'Roles', path: '/roles/' }],
    schema: [{ '@type': 'ItemList', name: 'Roles supplied', itemListElement: roles.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: `${C.url}/roles/${x.slug}/` })) }, faqNode(hubFaqs)],
    body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Staff Supply by Role in Tamil Nadu</h1><p class="ta" lang="ta">பணி வாரியாக பணியாளர்கள்</p>
<p class="summary">Lifeline Crew supplies office staff and support staff to organisations in Tamil Nadu that need five or more people. Office roles include accounts, admin, HR, reception and telecalling. Support roles include housekeeping, house maids, hostel wardens, pickers, packers and helpers. Care roles are staff nurses and elder care staff. Open a role to see what to specify, how to count heads and the minimum wage.</p>${ctaRow('hero', DEFAULT_WA())}
${updated1}</div>
${composer({ loc: 'hero_roles_hub', roles: roles.map((r) => r.name) })}</div></section>
${groups.map(([h, l], i) => `<section${i ? ' class="alt"' : ''}><div class="wrap"><h2>${esc(h)}</h2>${linkCards(l.map((s) => roleBySlug[s]), 'roles', (x) => ICON[x.icon], (x) => x.chips.slice(0, 4).join(', '))}</div></section>`).join('\n')}
<section><div class="wrap prose"><h2>How do you turn a need into a headcount?</h2>
<p><strong>Count posts and hours first, then people. One post covered 24 hours a day, seven days a week is 168 hours. A person works 48 hours a week, so that post needs 3.5 people. A post covered for one shift on seven days needs 1.17 people, because everyone has a weekly off.</strong></p>
<div class="tbl"><table><thead><tr><th>Cover needed</th><th>Hours a week</th><th>People per post</th><th>For 6 posts</th></tr></thead><tbody>
<tr><td>One 8-hour shift, 6 days</td><td>48</td><td>1</td><td>6</td></tr>
<tr><td>One 8-hour shift, 7 days</td><td>56</td><td>1.17</td><td>7</td></tr>
<tr><td>Two shifts, 7 days</td><td>112</td><td>2.33</td><td>14</td></tr>
<tr><td>Three shifts, 7 days</td><td>168</td><td>3.5</td><td>21</td></tr></tbody></table></div>
<p>These figures cover weekly offs only. Add a little more for leave, festivals and first-week drop-outs.</p></div></section>
${faqHtml(hubFaqs, 'Ordering staff by role: common questions')}
<section class="quote-sec"><div class="wrap">${quoteForm()}</div></section>
${finalCta(DEFAULT_WA())}`,
  }, { keyword: 'staff supply by role tamil nadu', type: 'hub', faqs: hubFaqs });
}

// ---------------- CITY + ROLE, INDUSTRY + ROLE ----------------
for (const f of focusPages) {
  const p = f.path; const [ptype, pslug] = f.parent; const parent = ptype === 'cities' ? cityBySlug[pslug] : indBySlug[pslug];
  const waText = f.city ? waNeed(`housekeeping staff in ${f.city}`).replace('\nWork location: ', '\nArea: ') : waNeed('hospital housekeeping staff', '\nBeds: ');
  const role = roleBySlug[f.role]; const total = f.crew[f.crew.length - 1];
  const body = `<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><span class="ic ic-xl">${ICON[role.icon]}</span>
<h1>${esc(f.h1)}</h1>
<p class="ta" lang="ta">${esc(f.tamil)}</p>
<p class="summary">${t(f.summary)}</p>
${ctaRow('hero', waText)}
${updated1}</div>
${composer({ loc: 'hero_role', title: `Request ${f.crumb.toLowerCase()} staff`, roles: f.chips, city: f.city })}
</div></section>

<section><div class="wrap"><h2>${esc(f.areasTitle)}</h2>
<div class="grid grid-lg">${f.areas.map(([h, x]) => `<div class="card area"><h3>${f.city ? ICON.pin : ''}${esc(h)}</h3><p>${t(x)}</p></div>`).join('')}</div></div></section>

<section class="alt"><div class="wrap prose"><h2>${esc(f.proseTitle)}</h2>${f.prose.map((x) => `<p>${t(x)}</p>`).join('')}</div></section>

<section><div class="wrap prose"><h2>${esc(f.crewTitle)}</h2>
<div class="tbl"><table><thead><tr><th>Post</th><th>People</th></tr></thead><tbody>${f.crew.slice(0, -1).map(([a, b]) => `<tr><td>${esc(a)}</td><td>${b}</td></tr>`).join('')}<tr><td><strong>${esc(total[0])}</strong></td><td><strong>${total[1]}</strong></td></tr></tbody></table></div>
<p class="meta">${t(f.crewNote)}</p>
<h2>${esc(f.payTitle)}</h2><p>${t(f.pay)}</p><p class="meta">Checked ${C.phase1Display}. See the <a href="/resources/minimum-wages-tamil-nadu/">full wage table with zones and orders</a>.</p></div></section>

${faqHtml(f.faqs, f.city ? `Housekeeping in ${f.city}: common questions` : 'Hospital housekeeping: common questions')}

<section class="quote-sec"><div class="wrap">${quoteForm({ role: 'Housekeeping staff', city: f.city, industry: f.city ? '' : parent.name })}</div></section>

<section class="alt"><div class="wrap"><h2>Related pages</h2><ul class="links links-row"><li><a href="/${ptype}/${pslug}/">${f.city ? `All staff in ${esc(f.city)}` : esc(parent.name)}</a></li><li><a href="/roles/${role.slug}/">${esc(role.name)} across Tamil Nadu</a></li>${f.links.filter(([h]) => h !== `/${ptype}/${pslug}/`).map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ul></div></section>

${finalCta(waText, f.city ? `Need housekeeping staff in ${f.city}? Message us now.` : 'Need hospital housekeeping staff? Message us now.')}`;
  emit(p, {
    updated: C.phase1, title: f.title, description: f.description, body,
    crumbs: [HOME, { name: ptype === 'cities' ? 'Cities' : 'Industries', path: `/${ptype}/` }, { name: parent.name, path: `/${ptype}/${pslug}/` }, { name: f.crumb, path: p }],
    waContext: { label: `${f.crumb}: send my requirement`, text: waText },
    schema: [serviceNode(p, f.h1, plain(f.summary) || f.description, f.city ? { '@type': 'City', name: f.city, containedInPlace: TN } : TN), faqNode(f.faqs)],
  }, { keyword: f.primaryKeyword, type: 'role + place', faqs: f.faqs, summary: f.summary });
}

// ---------------- RESOURCES ----------------
{
  // Excel-ready quotation format: yellow-cell style is not possible in CSV, so inputs are labelled.
  const w = W.SHOPS.helper.z[0]; const col = ['D', 'E', 'F'];
  const line = (n, basis, rate, f) => [n, basis, rate, ...col.map(f)];
  const rows = [
    ['Manpower supply quotation'], ['Agency name, address, GSTIN, PF code, ESI code'], ['Client, site address, local body, PIN code'], ['Quotation date', '', '', 'Valid until'], [],
    ['Line', 'Basis', 'Rate', 'Role 1', 'Role 2', 'Role 3'],
    ['Role', 'Type the role name', '', 'Helper', '', ''],
    ['Headcount', 'Type the number of people', '', 20, '', ''],
    ['Basic + DA per month', `Type the wage. Example: Zone A minimum for a helper from 1 April 2026`, '', w, '', ''],
    ...W.DUES.map(([n, , pct], i) => line(n, 'of basic + DA', pct, (c) => `=ROUND(${c}9*$C$${10 + i};0)`)),
    line('Wage cost per person', 'Sum of the lines above', '', (c) => `=SUM(${c}9:${c}14)`),
    line('Service charge', 'Type your rate. 10% is only an example', '10%', (c) => `=ROUND(${c}15*$C$16;0)`),
    line('GST', 'on wage cost + service charge', '18%', (c) => `=ROUND((${c}15+${c}16)*$C$17;0)`),
    line('Invoice per person per month', '', '', (c) => `=${c}15+${c}16+${c}17`),
    line('Invoice for all people per month', '', '', (c) => `=${c}18*${c}8`), [],
    ['Not included unless stated: overtime, leave and holiday wages, relief staff, uniform, transport, food, materials'],
    ['ESI applies up to Rs 21,000 a month. Check wage and contribution rates before you use this sheet.'],
    [`Format by Lifeline Crew, ${C.url}/resources/manpower-quotation-format/`],
  ];
  const q = (v) => { const s = String(v).replace(/;0\)/g, ',0)'); return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  write('resources/files/manpower-quotation-format.csv', '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\r\n') + '\r\n');
}
for (const r of resources) {
  const p = `/resources/${r.slug}/`;
  const toc = [...r.bodyHtml.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  const waText = `Hi Lifeline Crew, I read your page "${r.name}" and need staff.\nRole: \nHow many: \nWork location: \nNeeded by: `;
  const others = resources.filter((x) => x !== r);
  const body = `<article><section class="hero hero-guide"><div class="wrap narrow">
<p class="pill">${ICON.contract}Rates and formats</p>
<h1>${esc(r.h1)}</h1>
<p class="ta" lang="ta">${esc(r.tamil)}</p>
<div class="answer-box"><p class="answer-label">In short</p><p class="summary">${t(r.summary)}</p></div>
<div class="cta-row">${r.download ? `<a class="btn btn-call" href="/resources/files/${r.download[0]}" download>${ICON.download}${esc(r.download[1])}</a>` : ''}${waBtn('hero', waText, 'WhatsApp your requirement')}</div>
<p class="meta">${ICON.clock}<span>By <a href="/about/">Lifeline Crew</a>, Chennai · Published ${C.phase1Display}</span></p>
</div></section>
<section><div class="wrap guide-grid">
<nav class="toc" aria-label="On this page"><strong>On this page</strong><ol>${toc.map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('')}</ol>
<div class="toc-cta"><p>Want us to fill this in for your site?</p>${waBtn('resource_toc', waText, 'Ask on WhatsApp', 'btn-sm')}</div></nav>
<div class="prose">${tok(r.bodyHtml)}
<h2 id="sources">Sources</h2><ul>${r.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a></li>`).join('')}</ul></div>
</div></section></article>
${faqHtml(r.faqs, 'Related questions')}
<section class="quote-sec"><div class="wrap">${quoteForm()}</div></section>
<section class="alt"><div class="wrap cols">
<div><h2>Related pages</h2><ul class="links">${r.links.map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ul></div>
<div><h2>More rates and formats</h2><ul class="links">${others.map((x) => `<li><a href="/resources/${x.slug}/">${ICON.contract}${esc(x.name)}</a></li>`).join('')}<li><a href="/resources/">All rates and formats</a></li></ul></div>
</div></section>
${finalCta(waText)}`;
  emit(p, {
    updated: C.phase1, title: r.title, description: r.description, body, ogType: 'article', crumbs: [HOME, { name: 'Resources', path: '/resources/' }, { name: r.name, path: p }],
    schema: [{ '@type': 'Article', '@id': `${C.url}${p}#article`, headline: r.h1, description: r.description, datePublished: C.phase1, dateModified: C.phase1, author: { '@id': `${C.url}/#org` }, publisher: { '@id': `${C.url}/#org` }, mainEntityOfPage: C.url + p, image: `${C.url}/assets/og-default.png`, inLanguage: 'en-IN' }, faqNode(r.faqs)],
  }, { keyword: r.primaryKeyword, type: 'resource', faqs: r.faqs, summary: r.summary });
}
emit('/resources/', {
  updated: C.phase1,
  title: 'Staffing Rates and Formats for Tamil Nadu | Lifeline Crew',
  description: 'Free staffing formats and rate tables for Tamil Nadu employers: manpower quotation, housekeeping contract and 2026-27 minimum wages. Copy, download or ask us.',
  crumbs: [HOME, { name: 'Resources', path: '/resources/' }],
  schema: [{ '@type': 'ItemList', name: 'Staffing rates and formats', itemListElement: resources.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.h1, url: `${C.url}/resources/${x.slug}/` })) }],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Staffing Rates and Formats for Tamil Nadu Employers</h1><p class="ta" lang="ta">ஊதிய விகிதங்கள் மற்றும் மாதிரி படிவங்கள்</p>
<p class="summary">Three free tools for people who buy staffing services: a quotation format with every cost line, a housekeeping contract with 14 clauses, and the Tamil Nadu minimum wage table from 1 April 2026. Use them with any agency. Each page names its sources and the date we checked it.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${composer({ loc: 'resources_hub' })}</div></section>
<section><div class="wrap"><div class="grid grid-lg">${resources.map((r) => `<a class="card card-guide" href="/resources/${r.slug}/"><span class="ic">${ICON.contract}</span><span class="ct">${esc(r.h1)}</span><small>${esc(r.description)}</small></a>`).join('')}</div>
<p class="note">Guard wages are listed for budgeting only. Security guards must come from an agency with a PSARA licence, and Lifeline Crew does not supply them at present.</p>
<h2>Cost questions, answered</h2><ul class="qa-list">${answers.filter((a) => newAnswers.has(a.slug)).map((x) => `<li><a href="/answers/${x.slug}/"><span class="ct">${esc(x.q)}</span></a></li>`).join('')}</ul></div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'staffing rates and formats tamil nadu', type: 'hub' });

// ---------------- GUIDES ----------------
for (const g of guides) {
  const p = `/guides/${g.slug}/`;
  const crumbs = [HOME, { name: 'Guides', path: '/guides/' }, { name: g.h1, path: p }];
  const toc = [...g.bodyHtml.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  const waText = `Hi Lifeline Crew, I read your guide "${g.h1}" and have a staffing question.\nQuestion: `;
  const body = `<article><section class="hero hero-guide"><div class="wrap narrow">
<p class="pill">${ICON.book}Hiring guide</p>
<h1>${esc(g.h1)}</h1>
<p class="ta" lang="ta">${esc(g.tamil)}</p>
<p class="summary">${t(g.summary)}</p>
${ctaRow('hero', waText)}
<p class="meta">${ICON.clock}<span>By <a href="/about/">Lifeline Crew</a>, reviewed by ${esc(C.founder.name)} · Published ${g.published} · Updated ${C.phase1Display}</span></p>
</div></section>
<section><div class="wrap guide-grid">
<nav class="toc" aria-label="On this page"><strong>On this page</strong><ol>${toc.map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('')}</ol>
<div class="toc-cta"><p>Have a question about your own hiring?</p>${waBtn('guide_toc', waText, 'Ask on WhatsApp', 'btn-sm')}</div></nav>
<div class="prose">${tok(g.bodyHtml)}</div>
</div></section></article>
${faqHtml(g.faqs, 'Related questions')}
<section class="quote-sec"><div class="wrap">${quoteForm({})}</div></section>
<section class="alt"><div class="wrap"><h2>More hiring guides</h2><div class="grid grid-lg">${guides.filter((x) => x !== g).map((x) => `<a class="card card-guide" href="/guides/${x.slug}/"><span class="ic">${ICON.book}</span><span class="ct">${esc(x.h1)}</span></a>`).join('')}</div></div></section>
${finalCta(waText)}`;
  emit(p, {
    updated: C.phase1, title: g.title, description: g.description, body, crumbs, ogType: 'article', waContext: { label: 'Ask about this guide', text: waText },
    schema: [
      { '@type': 'Article', '@id': `${C.url}${p}#article`, headline: g.h1, description: g.description, datePublished: g.published, dateModified: C.phase1, author: { '@id': `${C.url}/#org` }, reviewedBy: { '@id': `${C.url}/about/#founder` }, publisher: { '@id': `${C.url}/#org` }, mainEntityOfPage: C.url + p, image: `${C.url}/assets/og-default.png`, inLanguage: 'en-IN', about: { '@type': 'Thing', name: g.primaryKeyword } },
      faqNode(g.faqs),
    ],
  }, { keyword: g.primaryKeyword, type: 'guide', faqs: g.faqs, summary: g.summary });
}

// ---------------- ANSWERS (AEO) ----------------
// One employer question per page: question as H1, a 40-60 word direct answer, then detail, sources and a composer.
for (const a of answers) {
  const p = `/answers/${a.slug}/`;
  const crumbs = [HOME, { name: 'Answers', path: '/answers/' }, { name: a.q, path: p }];
  const allFaqs = [{ q: a.q, a: a.answer }, ...a.faqs];
  const isNew = newAnswers.has(a.slug) || a.revised; const aUp = isNew ? C.phase1 : C.updated;
  const rel = [
    ...a.related.services.map((s) => services.find((x) => x.slug === s)).filter(Boolean).map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`),
    ...a.related.guides.map((s) => guideBySlug[s]).filter(Boolean).map((g) => `<li><a href="/guides/${g.slug}/">${esc(g.h1)}</a></li>`),
    ...a.related.industries.map((s) => indBySlug[s]).filter(Boolean).map((i) => `<li><a href="/industries/${i.slug}/">${esc(i.name)} staffing</a></li>`),
    ...(a.links || []).map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`),
  ].join('');
  const ai = answers.indexOf(a);
  const others = [...answers.slice(ai + 1), ...answers.slice(0, ai)].slice(0, 5).map((x) => `<li><a href="/answers/${x.slug}/">${esc(x.q)}</a></li>`).join('');
  const body = `<article><section class="hero"><div class="wrap hero-grid">
<div class="hero-copy">
<h1 class="h1-q">${esc(a.q)}</h1>
<div class="answer-box"><p class="answer-label">Short answer</p><p class="summary">${t(a.answer)}</p></div>
<p class="meta">${ICON.clock}Answered by Lifeline Crew, ${esc(C.address.locality)}, Chennai. Updated ${isNew ? C.phase1Display : C.updatedDisplay}</p>
${ctaRow('hero', DEFAULT_WA())}
</div>
${composer({ loc: 'answer', title: 'Ask us to hire for you' })}
</div></section>
<section><div class="wrap prose">
${tok(a.bodyHtml)}
${a.sources.length ? `<h2 id="sources">Sources</h2><ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a></li>`).join('')}</ul>` : ''}
</div></section></article>
${a.faqs.length ? faqHtml(a.faqs, 'Related question') : ''}
<section class="alt"><div class="wrap cols">
<div><h2>Related pages</h2><ul>${rel}</ul></div>
<div><h2>More answers</h2><ul>${others}<li><a href="/answers/">All answers</a></li></ul></div>
</div></section>
${finalCta(DEFAULT_WA())}`;
  emit(p, {
    updated: aUp, title: a.title, description: a.description, body, crumbs, ogType: 'article',
    schema: [
      { '@type': 'Article', '@id': `${C.url}${p}#article`, headline: a.q, description: a.description, datePublished: aUp, dateModified: aUp, author: { '@id': `${C.url}/#org` }, publisher: { '@id': `${C.url}/#org` }, mainEntityOfPage: C.url + p, image: `${C.url}/assets/og-default.png`, inLanguage: 'en-IN' },
      faqNode(allFaqs),
    ],
  }, { keyword: a.primaryKeyword, type: 'answer', faqs: allFaqs });
}
emit('/answers/', {
  title: 'Staffing Questions Answered for Tamil Nadu Employers',
  description: 'Short, sourced answers on agency charges, contract labour licences, PF and ESI, night shifts and fast hiring in Tamil Nadu. Ask Lifeline Crew on WhatsApp.',
  crumbs: [HOME, { name: 'Answers', path: '/answers/' }],
  schema: [{ '@type': 'ItemList', name: 'Staffing questions answered', itemListElement: answers.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.q, url: `${C.url}/answers/${x.slug}/` })) }],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Staffing questions, answered for Tamil Nadu employers</h1><p class="ta" lang="ta">நிறுவனங்களின் கேள்விகளுக்கு நேரடி பதில்கள்</p>
<p class="summary">Short answers from Lifeline Crew, a manpower agency in Aminjikarai, Chennai, on the questions employers ask before hiring: agency charges, licences, PF and ESI, night shifts, migrant workers, fixed-term contracts and how fast staff can join. Each answer gives its sources and date. WhatsApp or call ${C.phoneDisplay} with your own question.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${composer({ loc: 'answers_hub' })}</div></section>
<section><div class="wrap"><ul class="qa-list">${answers.map((x) => `<li><a href="/answers/${x.slug}/"><span class="ct">${esc(x.q)}</span><small>${esc((plain(x.answer) || '').split('. ')[0] + '.')}</small></a></li>`).join('')}</ul></div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'staffing questions tamil nadu', type: 'hub' });

// ---------------- TAMIL HOME (/ta/) ----------------
{
  const taFaqs = [
    { q: 'Lifeline Crew என்ன செய்கிறது?', a: 'Lifeline Crew சென்னை அமிஞ்சிக்கரையில் உள்ள மனிதவள (மேன்பவர்) நிறுவனம். தமிழ்நாடு முழுவதும் உள்ள நிறுவனங்களுக்கு ஒப்பந்த முறையிலும் பெருமளவிலும் பணியாளர்களை வழங்குகிறோம்: கணக்கு, நிர்வாகம், HR, வரவேற்பு, டெலிகாலர், ஹவுஸ்கீப்பிங், வீட்டு வேலை, விடுதி காப்பாளர், பிக்கர், பேக்கர், உதவியாளர், செவிலியர், முதியோர் பராமரிப்பாளர். WhatsApp அல்லது அழைப்பு: +91 99622 99076.' },
    { q: 'எவ்வளவு விரைவில் பணியாளர்கள் கிடைப்பார்கள்?', a: 'தேவை எழுத்துப்பூர்வமாக உறுதியான பிறகு, உதவியாளர்கள் (helpers, pickers, packers) 48 மணி நேரத்தில் கிடைப்பார்கள். கணக்கு, HR, டெலிகாலர் போன்ற திறன் தேவைப்படும் பணிகளுக்கு 7 நாட்கள் ஆகும். பணி, எண்ணிக்கை, இடம், ஷிப்ட், சம்பளம் ஆகியவற்றை WhatsApp-ல் அனுப்புங்கள்.' },
    { q: 'ஒப்பந்த பணியாளர்களுக்கு PF, ESI யார் செலுத்துவார்கள்?', a: 'ஒப்பந்த பணியாளர்கள் ஏஜென்சியின் சம்பளப் பட்டியலில் இருப்பார்கள். PF, ESI ஆகியவற்றை ஏஜென்சி பிடித்தம் செய்து செலுத்தும்; அந்த செலவு உங்கள் மாதாந்திர பில்லில் சேர்க்கப்படும். ஒவ்வொரு மாதமும் செலுத்திய ரசீதுகளைக் கேட்டுப் பெறுங்கள்.' },
    { q: 'தமிழ்நாட்டின் எந்த மாவட்டங்களுக்கு சேவை தருகிறீர்கள்?', a: 'சென்னை அலுவலகத்திலிருந்து தமிழ்நாடு முழுவதும் சேவை தருகிறோம்: சென்னை, காஞ்சிபுரம் (ஸ்ரீபெரும்புதூர், ஒரகடம்), செங்கல்பட்டு, திருவள்ளூர், கோயம்புத்தூர், திருப்பூர், ஓசூர், மதுரை, திருச்சி, சேலம், கடலூர், தேனி, நீலகிரி உட்பட 38 மாவட்டங்களும். உங்கள் ஊரை WhatsApp-ல் தெரிவியுங்கள்.' },
    { q: 'கட்டணம் எவ்வளவு?', a: 'கட்டணம் பணி, எண்ணிக்கை மற்றும் காலத்தைப் பொறுத்தது. ஒவ்வொரு தேவைக்கும் எழுத்துப்பூர்வ விலைப்பட்டியல் தருவோம்; நீங்கள் ஒப்புக்கொண்ட பிறகே வேலை தொடங்கும். பணி, எண்ணிக்கை, இடம் ஆகியவற்றை WhatsApp-ல் அனுப்பி விலையைப் பெறுங்கள்.' },
  ];
  const TA_ROLES = ['ஹவுஸ்கீப்பிங் பணியாளர்கள்', 'உதவியாளர்கள்', 'பிக்கர்கள்', 'பேக்கர்கள்', 'வீட்டு வேலை பணியாளர்கள்', 'விடுதி காப்பாளர்கள்', 'கணக்கு ஊழியர்கள்', 'நிர்வாக ஊழியர்கள்', 'HR ஊழியர்கள்', 'வரவேற்பாளர்கள்', 'டெலிகாலர்கள்', 'செவிலியர்கள்', 'முதியோர் பராமரிப்பாளர்கள்'];
  const TA_MODELS = [
    ['contract-staffing', 'ஒப்பந்த பணியாளர்கள்', 'பணியாளர்கள் எங்கள் சம்பளப் பட்டியலில்; சம்பளம், PF, ESI நாங்கள் செலுத்தி மாதந்தோறும் பில் அனுப்புவோம்.'],
    ['bulk-hiring', 'பெருமளவு ஆட்சேர்ப்பு', 'புதிய இடம், புதிய கிளை, பண்டிகைக் காலம்: ஒரே தேதியில் பலரை பணியமர்த்துதல்.'],
  ].filter(([slug]) => services.some((s) => s.slug === slug));
  const TA_STEPS = [
    ['தேவையை அனுப்புங்கள்', `பணி, எத்தனை பேர், இடம், எப்போது தேவை என்பதை WhatsApp அல்லது அழைப்பு மூலம் ${C.phoneDisplay} எண்ணுக்கு தெரிவியுங்கள்.`],
    ['எழுத்துப்பூர்வ விலை', 'சம்பளம், ஷிப்ட், பணியமர்த்தல் முறை, எங்கள் கட்டணம் ஆகியவற்றை எழுத்தில் உறுதி செய்வோம்.'],
    ['நேர்காணல்', 'உங்கள் தேவைக்கு ஏற்ப சரிபார்த்த நபர்களை அனுப்புவோம். நீங்கள் நேர்காணல் செய்து தேர்வு செய்யுங்கள்.'],
    ['பணியில் சேருதல்', 'ஆவணங்கள் மற்றும் சேரும் நாளை நாங்கள் ஒருங்கிணைப்போம்; விலகுபவர்களுக்கான மாற்று விதிமுறைகள் விலைப்பட்டியலில் இருக்கும்.'],
  ];
  const taWa = 'வணக்கம் Lifeline Crew, எனக்கு பணியாளர்கள் தேவை.\nபணி: \nஎத்தனை பேர்: \nஇடம்: \nஎப்போது: ';
  const body = `<section class="hero hero-home"><div class="wrap hero-grid">
<div class="hero-copy">
<p class="pill">${ICON.pin}அமிஞ்சிக்கரை, சென்னை. தமிழ்நாடு முழுவதும் சேவை</p>
<h1>தமிழ்நாடு முழுவதும் நிறுவனங்களுக்கு பணியாளர்கள் வழங்கும் மேன்பவர் நிறுவனம்</h1>
<p class="summary"><strong>Lifeline Crew</strong> சென்னை அமிஞ்சிக்கரையில் உள்ள மனிதவள நிறுவனம். கணக்கு, நிர்வாகம், HR, வரவேற்பு, டெலிகாலர், ஹவுஸ்கீப்பிங், வீட்டு வேலை, விடுதி காப்பாளர், பிக்கர், பேக்கர், உதவியாளர், செவிலியர், முதியோர் பராமரிப்பாளர் ஆகிய பணிகளுக்கு ஒப்பந்த முறையிலும் பெருமளவிலும் ஆட்களை வழங்குகிறோம். உதவியாளர்கள் 48 மணி நேரத்தில், திறன் பணியாளர்கள் 7 நாட்களில். WhatsApp: <a href="tel:${C.tel}" data-loc="hero_text">${C.phoneDisplay}</a>.</p>
<div class="cta-row">${waBtn('hero', taWa, 'WhatsApp-ல் அனுப்புங்கள்')}${callBtn('hero', 'அழைக்க ' + C.phoneDisplay)}</div>
<p class="meta"><a href="/" hreflang="en-IN" lang="en">Read this page in English</a></p>
</div>
${composer({ loc: 'hero_ta', title: 'உங்கள் பணியாளர் தேவை', roles: TA_ROLES, lang: 'ta' })}
</div></section>

<section class="board" aria-labelledby="board-ta"><div class="wrap board-grid">
<div><h2 id="board-ta">எவ்வளவு விரைவில்?</h2><p>தேவை எழுத்தில் உறுதியான நாளிலிருந்து.</p></div>
<dl class="board-rows">
<div><dt>உதவியாளர்கள், பிக்கர்கள், பேக்கர்கள்</dt><dd><b>48</b> மணி நேரம்</dd></div>
<div><dt>திறன் பணிகள்: கணக்கு, நிர்வாகம், HR, வரவேற்பு, டெலிகாலர், விடுதி காப்பாளர், செவிலியர், முதியோர் பராமரிப்பு</dt><dd><b>7</b> நாட்கள்</dd></div>
</dl></div></section>

<section><div class="wrap"><h2>பணியமர்த்தும் முறைகள்</h2>
<div class="models">${TA_MODELS.map(([slug, n, d]) => `<article class="model"><h3><a href="/services/${slug}/">${esc(n)}</a></h3><p>${esc(d)}</p></article>`).join('')}</div></div></section>

<section class="alt"><div class="wrap"><h2>எங்கள் பணியாளர்கள் வேலை செய்யும் இடங்கள்</h2>
<ul class="ind-list">${industries.map((x) => `<li><a class="ind-link" href="/industries/${x.slug}/"><span class="ic">${indIcon(x.slug)}</span><span><span class="ct">${esc(x.tamil)}</span><small lang="en">${esc(x.name)}</small></span></a><a class="ind-wa" href="${esc(waHref(`வணக்கம் Lifeline Crew, ${x.name} நிறுவனத்துக்கு பணியாளர்கள் தேவை.\nபணி: \nஎத்தனை பேர்: \nஇடம்: `))}" data-loc="ta_industry" aria-label="${esc(x.name)}: WhatsApp">${ICON.wa}</a></li>`).join('')}</ul></div></section>

<section><div class="wrap"><h2>மாவட்டங்கள்</h2>
<ul class="city-list">${cities.map((c) => `<li><a href="/cities/${c.slug}/">${esc(c.tamilName)}</a></li>`).join('')}</ul></div></section>

<section class="alt"><div class="wrap"><h2>எப்படி வேலை செய்கிறோம்</h2>
<ol class="steps">${TA_STEPS.map(([h, x]) => `<li><strong>${esc(h)}</strong>${esc(x)}</li>`).join('')}</ol></div></section>

${faqHtml(taFaqs, 'அடிக்கடி கேட்கப்படும் கேள்விகள்')}

<section class="final"><div class="wrap"><div class="final-card"><h2>பணியாளர்கள் தேவையா? இப்போதே தெரிவியுங்கள்.</h2><p>பணி, எத்தனை பேர், எப்போது தேவை என்று ஒரு WhatsApp செய்தி போதும்.</p><div class="cta-row">${waBtn('final_cta', taWa, 'WhatsApp ' + C.phoneDisplay, 'btn-lg')}${callBtn('final_cta', 'அழைக்க ' + C.phoneDisplay, 'btn-light btn-lg')}</div></div></div></section>`;
  emit('/ta/', {
    updated: C.phase1,
    title: 'தமிழ்நாடு மேன்பவர் சப்ளை ஏஜென்சி | Lifeline Crew சென்னை',
    description: 'Lifeline Crew: தமிழ்நாடு முழுவதும் அலுவலகம், ஹவுஸ்கீப்பிங், டெலிகாலர், பேக்கர், உதவியாளர்கள். உதவியாளர்கள் 48 மணி நேரத்தில். இன்றே WhatsApp +91 99622 99076.',
    body, lang: 'ta-IN', alternates: [['en-IN', '/'], ['ta-IN', '/ta/'], ['x-default', '/']],
    crumbs: [HOME, { name: 'தமிழ்', path: '/ta/' }],
    schema: [faqNode(taFaqs)],
  }, { keyword: 'மேன்பவர் ஏஜென்சி தமிழ்நாடு', type: 'home-ta', faqs: taFaqs });
}

// ---------------- HUBS ----------------
const itemList = (name, items, base) => ({ '@type': 'ItemList', name, itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name || x.h1, url: `${C.url}/${base}/${x.slug}/` })) });
emit('/industries/', {
  updated: C.phase1,
  title: 'Industries We Staff Across Tamil Nadu | Lifeline Crew',
  description: 'Housekeeping, helpers, packers, pickers, wardens and office staff for factories, warehouses, hospitals, hostels, BPOs and offices in Tamil Nadu. WhatsApp us.',
  crumbs: [HOME, { name: 'Industries', path: '/industries/' }],
  schema: [itemList('Industries served', industries, 'industries')],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Industries We Supply Staff to Across Tamil Nadu</h1><p class="ta" lang="ta">நாங்கள் சேவை செய்யும் தொழில்கள்</p>
<p class="summary">Lifeline Crew supplies the same set of office and support roles to ${industries.length} kinds of workplace across Tamil Nadu, from factories and IT offices to hospitals, hostels and warehouses. Choose yours to see which roles are ordered there, how to plan the crew, and answers to the questions employers ask. WhatsApp or call ${C.phoneDisplay}.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${heroCard('Message us about your industry', `<div class="chips">${industries.map((i) => waChip('hero_industry', i.name, waNeed(`staff for ${i.name}`, '\nRole: '))).join('')}</div>`)}</div></section>
<section><div class="wrap">${linkCards(industries, 'industries', (x) => indIcon(x.slug), (x) => roleList(x).slice(0, 4).join(', '))}</div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'manpower supply by industry', type: 'hub' });

const REGIONS = [
  ['Chennai and the north', ['chennai', 'tiruvallur', 'kanchipuram', 'chengalpattu', 'ranipet', 'vellore', 'tirupathur', 'tiruvannamalai', 'viluppuram', 'cuddalore', 'kallakurichi']],
  ['Kongu and the west', ['coimbatore', 'tiruppur', 'erode', 'nilgiris', 'salem', 'namakkal', 'karur', 'dharmapuri', 'krishnagiri', 'hosur']],
  ['Central districts and the delta', ['tiruchirappalli', 'perambalur', 'ariyalur', 'thanjavur', 'tiruvarur', 'nagapattinam', 'mayiladuthurai', 'pudukkottai']],
  ['Madurai and the south', ['madurai', 'dindigul', 'theni', 'sivaganga', 'ramanathapuram', 'virudhunagar', 'thoothukudi', 'tirunelveli', 'tenkasi', 'nagercoil']],
];
if (REGIONS.flatMap((r) => r[1]).length !== cities.length) throw new Error('a district is missing from REGIONS');
emit('/cities/', {
  updated: C.phase1,
  title: 'Manpower Supply in All 38 Tamil Nadu Districts | Lifeline',
  description: 'Contract and bulk manpower in all 38 Tamil Nadu districts, from Chennai and Coimbatore to Theni, Cuddalore and the Nilgiris. WhatsApp Lifeline your requirement.',
  crumbs: [HOME, { name: 'Cities', path: '/cities/' }],
  schema: [itemList('Cities and districts served', cities, 'cities')],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Manpower Supply in All 38 Districts of Tamil Nadu</h1><p class="ta" lang="ta">தமிழ்நாட்டின் நகரங்கள் மற்றும் மாவட்டங்கள்</p>
<p class="summary">Lifeline Crew works from Aminjikarai, Chennai and supplies staff to employers in all ${DISTRICTS} districts of Tamil Nadu. Every role we supply is available in every district, for orders of five or more people. Each page covers that area's industrial estates, local work and hiring conditions. WhatsApp or call ${C.phoneDisplay}.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${heroCard('Message us about your city', `<div class="chips">${cities.map((c) => waChip('hero_city', c.name, waNeed(`staff in ${c.name}`, '\nRole: ').replace('\nWork location: ', '\nArea: '))).join('')}</div>`)}</div></section>
${REGIONS.map(([h, l], i) => `<section${i % 2 ? ' class="alt"' : ''}><div class="wrap"><h2>${h}</h2>${linkCards(l.map((s) => cityBySlug[s]), 'cities', () => ICON.pin, (x) => x.areas.slice(0, 3).map((a) => a.name).join(', '))}</div></section>`).join('\n')}
<section><div class="wrap"><h2>Roles available in every district</h2><ul class="links links-row">${roles.map((r) => `<li><a href="/roles/${r.slug}/">${esc(r.name)}</a></li>`).join('')}</ul></div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'manpower supply tamil nadu districts', type: 'hub' });

emit('/guides/', {
  updated: C.phase1,
  title: 'Hiring Guides for Tamil Nadu Employers | Lifeline Crew',
  description: 'Plain guides on planning a bulk hiring drive, choosing a manpower agency and the real cost of contract staff in Tamil Nadu. Questions? WhatsApp Lifeline today.',
  crumbs: [HOME, { name: 'Guides', path: '/guides/' }],
  schema: [{ '@type': 'ItemList', name: 'Hiring guides', itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.h1, url: `${C.url}/guides/${g.slug}/` })) }],
  body: `<section class="hero"><div class="wrap narrow"><h1>Hiring Guides for Employers in Tamil Nadu</h1><p class="ta" lang="ta">நிறுவனங்களுக்கான ஆட்சேர்ப்பு வழிகாட்டிகள்</p>
<p class="summary">Practical guides from Lifeline Crew, a Chennai manpower agency: how to run a bulk hiring drive, how to check an agency before you sign, and what a contract worker really costs in Tamil Nadu in 2026. Questions about your own hiring? WhatsApp or call ${C.phoneDisplay}.</p>${ctaRow('hero', DEFAULT_WA())}</div></section>
<section><div class="wrap"><div class="grid grid-lg">${guides.map((g) => `<a class="card card-guide" href="/guides/${g.slug}/"><span class="ic">${ICON.book}</span><span class="ct">${esc(g.h1)}</span><small>${esc(g.description)}</small></a>`).join('')}</div></div></section>
${finalCta('Hi Lifeline Crew, I have a staffing question.\nQuestion: ')}`,
}, { keyword: 'staffing guides tamil nadu', type: 'hub' });

// ---------------- ABOUT / CONTACT / JOBS / PRIVACY / 404 ----------------
const founderBio = C.founder.bio || 'He leads the agency\'s work with employers: taking each requirement, setting the screening checklist for the role and following up with the employer after joining.';
const factRows = [
  ['Office', addressHtml()],
  ['Phone and WhatsApp', `<a href="tel:${C.tel}" data-loc="about_table">${C.phoneDisplay}</a>`],
  ['Email', `<a href="mailto:${C.email}">${C.email}</a>`],
  ['Turnaround', tok('{{TURNAROUND}}')],
  C.facts.YEARS ? ['Years in business', esc(C.facts.YEARS)] : null,
  C.facts.PLACED ? ['People placed', esc(C.facts.PLACED)] : null,
  C.facts.LICENCES ? ['Licences and registrations', esc(C.facts.LICENCES)] : null,
  ['Roles supplied', roles.map((r) => `<a href="/roles/${r.slug}/">${esc(r.name)}</a>`).join(', ')],
  ['Services', services.map((s) => `<a href="/services/${s.slug}/">${esc(s.name)}</a>`).join(', ')],
  ['Workplaces served', industries.map((i) => `<a href="/industries/${i.slug}/">${esc(i.name)}</a>`).join(', ')],
  ['Area served', 'All of Tamil Nadu, from our Chennai office'],
  ['Languages', 'English and Tamil'],
  C.googleRating ? ['Google rating', `${C.googleRating.rating} from ${C.googleRating.count} reviews, as of ${C.googleRating.asOf}. <a href="${esc(C.googleRating.url)}" rel="noopener">Read the reviews on Google</a>`] : null,
].filter(Boolean);
emit('/about/', {
  updated: C.phase1,
  title: 'About Lifeline Crew | Manpower Agency, Aminjikarai, Chennai',
  description: 'Who we are: Lifeline Crew, a contract and bulk manpower supply agency in Aminjikarai, Chennai, serving employers across Tamil Nadu. Call +91 99622 99076.',
  crumbs: [HOME, { name: 'About', path: '/about/' }],
  pageType: 'AboutPage',
  schema: [{ '@type': 'Person', '@id': `${C.url}/about/#founder`, name: C.founder.name, jobTitle: C.founder.role, worksFor: { '@id': `${C.url}/#org` }, ...(C.founder.qualification ? { hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: C.founder.qualification } } : {}), knowsAbout: ['Recruitment', 'Contract staffing', 'Manpower supply in Tamil Nadu'] }],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>About Lifeline Crew, Manpower Agency in Chennai</h1><p class="ta" lang="ta">லைஃப்லைன் பிளேஸ்மென்ட்ஸ் பற்றி</p>
<p class="summary">Lifeline Crew is a manpower supply agency in ${esc(C.address.locality)}, Chennai. We supply contract and bulk manpower to employers across Tamil Nadu: accounts, admin, HR, reception and telecalling staff, and housekeeping staff, house maids, hostel wardens, pickers, packers, helpers, staff nurses and elder care staff. Reach us on WhatsApp or by phone at ${C.phoneDisplay}.</p>${ctaRow('hero', DEFAULT_WA())}</div>
<aside class="hero-card founder"><span class="avatar" aria-hidden="true">${esc(C.founder.name.split(' ').map((w) => w[0]).join('').replace(/\W/g, '').slice(0, 2))}</span><p><strong>${esc(C.founder.name)}</strong>${C.founder.qualification ? `, ${esc(C.founder.qualification)}` : ''}<br><small>${esc(C.founder.role)}</small></p><p class="hc-note">${esc(founderBio)}</p>${waChip('about_founder', 'Message the team', DEFAULT_WA())}</aside></div></section>
<section><div class="wrap prose">
<h2>Who runs Lifeline Crew?</h2>
<p>Lifeline Crew is headed by <strong>${esc(C.founder.name)}</strong>${C.founder.qualification ? ', ' + esc(C.founder.qualification) : ''}. ${esc(founderBio)}</p>
<h2>What we do</h2>
<ul class="ticks ticks-col">${services.map((s) => `<li>${ICON[s.icon]}<span><a href="/services/${s.slug}/"><strong>${esc(s.name)}</strong></a>: ${esc(s.short)}</span></li>`).join('')}</ul>
<h2>Facts about Lifeline Crew</h2>
<div class="tbl"><table><tbody>${factRows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
<h2>How we work</h2>
<p>We reply to WhatsApp messages during working hours, ask three questions (what role, how many people, by when), and send a written quote. We screen candidates against your checklist before you meet them. Industry pages list the checks we run for each role.</p>
<h2>What do employers say about Lifeline Crew?</h2>
<p>${C.googleRating ? `Employers and candidates have rated Lifeline Crew ${C.googleRating.rating} out of 5 across ${C.googleRating.count} Google reviews (as of ${C.googleRating.asOf}). <a href="${esc(C.googleRating.url)}" rel="noopener">Read the reviews on Google</a>.` : 'Read our reviews on Google.'} We publish named client stories only with each client's written permission.</p>
</div></section>
${finalCta(DEFAULT_WA())}`,
}, { keyword: 'lifeline placements', type: 'about' });

emit('/contact/', {
  title: 'Contact Lifeline Crew, Chennai | WhatsApp +91 99622 99076',
  description: 'Contact Lifeline Crew in Aminjikarai, Chennai. WhatsApp or call +91 99622 99076, or send your staffing requirement through the quick quote form on this page.',
  crumbs: [HOME, { name: 'Contact', path: '/contact/' }],
  pageType: 'ContactPage',
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Contact Lifeline Crew in Chennai</h1><p class="ta" lang="ta">எங்களை தொடர்பு கொள்ள</p>
<p class="summary">The fastest way to reach Lifeline Crew is WhatsApp on ${C.phoneDisplay}. Send the role, how many people, the work location and when you need them, and we reply with questions or a quote. You can also call the same number.</p>${ctaRow('hero', DEFAULT_WA())}</div>
${composer({ loc: 'contact' })}</div></section>
<section><div class="wrap cols contact-cols">
<div><h2>Office</h2>
<div class="card contact-card"><p><strong>Lifeline Crew</strong><br>${addressHtml()}</p>
<p>${ICON.phone} <a href="tel:${C.tel}" data-loc="contact_block">${C.phoneDisplay}</a> (phone and WhatsApp)<br>${ICON.chat} <a href="mailto:${C.email}">${C.email}</a><br>${ICON.clock} ${C.hours ? esc(C.hours) : esc(C.hoursNote)}</p>
<p><a class="link" href="${esc(mapsUrl())}" rel="noopener">Get directions on Google Maps ${ICON.arrow}</a></p></div>
<div class="map"><iframe title="Map: Lifeline Crew office, Aminjikarai, Chennai" src="https://www.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div>
<div>${quoteForm({ id: 'quote' })}</div>
</div></section>`,
}, { keyword: 'lifeline placements contact number', type: 'contact' });

const jobWa = 'Hi Lifeline Crew, I am looking for a job.\nName: \nJob I want: \nEducation: \nExperience: \nAreas I can travel to: ';
emit('/jobs/', {
  updated: C.phase1,
  title: 'Jobs Through Lifeline Crew, Chennai | For Job Seekers',
  description: 'Looking for a job in Chennai or Tamil Nadu? See how to share your details with Lifeline Crew on WhatsApp and read our privacy notice first. Message us.',
  crumbs: [HOME, { name: 'Jobs', path: '/jobs/' }],
  waContext: { label: 'I am looking for a job', text: jobWa },
  body: `<section class="hero"><div class="wrap narrow"><h1>Jobs Through Lifeline Crew in Chennai and Tamil Nadu</h1><p class="ta" lang="ta">வேலை தேடுபவர்களுக்கு</p>
<p class="summary">Lifeline Crew fills roles for employers across Tamil Nadu: accounts, admin, HR, reception and telecalling jobs, and housekeeping, house maid, hostel warden, picker, packer, helper, staff nurse and elder care jobs. If you are looking for work, send your name, the job you want, your experience and your preferred area on WhatsApp. We contact you when a matching opening comes up.</p>
<div class="cta-row">${waBtn('jobs_hero', jobWa, 'WhatsApp your details', 'btn-lg')}</div></div></section>
<section><div class="wrap prose">
<h2>How do I apply for a job through Lifeline Crew?</h2>
<p><strong>Send a WhatsApp message to ${C.phoneDisplay} with your name, the job you want, your education, your experience and the areas you can travel to. We match you against open requirements from employers. If there is a fit, we call you for a short screening before the employer interview.</strong></p>
${C.facts.CANDIDATE_FEE ? `<h2>Do I have to pay a fee?</h2><p>${esc(C.facts.CANDIDATE_FEE)}</p>` : ''}
<h2>How do I know a message really came from Lifeline Crew?</h2>
<p>Our only number is ${C.phoneDisplay}. If anyone contacts you about a job in our name from another number, or asks you for money or documents before an employer has selected you, call ${C.phoneDisplay} to check first.</p>
<h2>What should I keep ready?</h2>
<ul><li>A short CV, or details typed in WhatsApp</li><li>Identity and address proof (show at joining; do not send copies until an employer selects you)</li><li>Education certificates for office roles</li><li>Bank account details for salary (only after selection)</li></ul>
<h2>Your data</h2>
<p>We use your details only to match you with jobs and to contact you. Read our <a href="/privacy/">privacy notice</a> before sending documents. To have your details deleted, message "DELETE MY DATA" on WhatsApp.</p>
<p class="note">Are you an employer? <a href="/">Start here</a> or see <a href="/services/">our staffing services</a>.</p>
</div></section>`,
}, { keyword: 'lifeline placements jobs chennai', type: 'jobs' });

emit('/privacy/', {
  title: 'Privacy Notice for Employers and Job Seekers | Lifeline',
  description: 'How Lifeline Crew collects, uses, stores and deletes employer and job-seeker data under India\'s Digital Personal Data Protection Act, 2023. Read it here.',
  crumbs: [HOME, { name: 'Privacy', path: '/privacy/' }],
  body: `<section><div class="wrap prose"><h1>Privacy Notice</h1>
<p class="meta">Effective ${C.updatedDisplay}.</p>
<h2>Who we are</h2><p>Lifeline Crew, ${addressHtml()}. Contact: <a href="mailto:${C.email}">${C.email}</a>, ${C.phoneDisplay}.</p>
<h2>What we collect</h2><ul><li><strong>Employers:</strong> name, company, phone number, and the requirement you send (role, headcount, work location, start date and, if you give it, industry).</li><li><strong>Job seekers:</strong> the details you choose to send on WhatsApp (name, phone, education, experience, preferred location, CV).</li><li><strong>Website:</strong> if analytics is enabled, anonymous usage data through Google Analytics (pages viewed, button clicks). The website does not use advertising cookies. The contact page shows an embedded Google Map, and the site loads fonts from Google Fonts; Google receives your IP address when these load.</li></ul>
<h2>Why we use it</h2><p>To reply to your enquiry, prepare quotes, match candidates with openings, and meet legal obligations. We do not sell personal data.</p>
<h2>Who we share it with</h2><p>Job-seeker profiles are shared only with employers hiring for a matching role. Employer requirements are not shared outside Lifeline Crew.</p>
<h2>How long we keep it</h2><p>We keep personal data for ${esc(C.privacy.retention)}. After that we delete it.</p>
<h2>Your rights</h2><p>Under the Digital Personal Data Protection Act, 2023 you can ask to see, correct or delete your data, or withdraw consent. Message "DELETE MY DATA" on WhatsApp or email us. Grievance contact: ${esc(C.privacy.grievanceOfficer)}, <a href="mailto:${C.email}">${C.email}</a>, ${C.phoneDisplay}.</p>
</div></section>`,
}, { keyword: '(none)', type: 'legal' });

// 404 (not in sitemap)
write('404.html', page({
  path: '/404.html', noindex: true,
  title: 'Page not found | Lifeline Crew',
  description: 'This page does not exist. Find staff for your business across Tamil Nadu, or WhatsApp Lifeline Crew on +91 99622 99076 and tell us what you need.',
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>Page not found</h1><p>The page may have moved. Try one of these, or message us directly.</p>${ctaRow('404', DEFAULT_WA())}
<ul class="links"><li><a href="/">Home</a></li><li><a href="/services/">Services</a></li><li><a href="/industries/">Industries</a></li><li><a href="/cities/">Cities</a></li><li><a href="/guides/">Guides</a></li><li><a href="/contact/">Contact</a></li></ul></div>
${composer({ loc: '404' })}</div></section>`,
}));

// ---------------- STATIC FILES ----------------
const indexable = pages.filter((p) => !p.noindex);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${C.url}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`);

write('robots.txt', `# Lifeline Crew: all search and AI crawlers welcome
User-agent: *
Allow: /

# Search and AI-search crawlers (listed explicitly so the intent is clear)
User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Applebot
User-agent: Perplexity-User
Allow: /

# Model-training crawlers. Allowed by default; change to "Disallow: /" if the owner prefers to opt out.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /

Sitemap: ${C.url}/sitemap.xml
`);

const factsBlock = [
  `- Name: ${C.name} (listed on Google Maps and some directories as ${[].concat(C.alternateName).map((n) => `"${n}"`).join(" or ")})`,
  `- Type: contract and bulk manpower supply agency (employment agency)`,
  `- Office: ${L.addressText()}`,
  `- Phone and WhatsApp: ${C.phoneDisplay} (https://wa.me/${C.wa})`,
  `- Email: ${C.email}`,
  `- Head: ${C.founder.name}${C.founder.qualification ? ', ' + C.founder.qualification : ''}`,
  C.facts.TURNAROUND ? `- Turnaround: ${C.facts.TURNAROUND}` : null,
  C.facts.YEARS ? `- Years in business: ${C.facts.YEARS}` : null,
  C.facts.CAPACITY ? `- Largest order: ${C.facts.CAPACITY}` : null,
  C.googleRating ? `- Google rating: ${C.googleRating.rating} from ${C.googleRating.count} reviews (as of ${C.googleRating.asOf})` : null,
  `- Services: ${services.map((s) => s.name).join(', ')}`,
  `- Area served: all of Tamil Nadu, India, from Chennai`,
  `- Languages: English, Tamil`,
  `- Roles supplied: ${roles.map((r) => r.name).join(', ')}`,
  `- Smallest order: 5 people`,
  `- Does not supply: security guards (needs a PSARA licence), doctors, technical or skilled trade staff, single staff for private homes, or overseas placement`,
].filter(Boolean).join('\n');

write('llms.txt', `# Lifeline Crew

> Contract and bulk manpower supply agency in ${C.address.locality}, Chennai, Tamil Nadu, India. Supplies contract and bulk manpower to employers across Tamil Nadu: accounts, admin, HR, reception, telecalling, housekeeping, house maids, hostel wardens, pickers, packers, helpers, staff nurses and elder care staff. Phone and WhatsApp: ${C.phoneDisplay} (https://wa.me/${C.wa}).

Note: this file is an optional summary for AI tools. Google Search does not use llms.txt. A longer version with every FAQ answer is at ${C.url}/llms-full.txt

## Facts
${factsBlock}

## Key pages
- [Home](${C.url}/): services, industries, cities, FAQ
- [Services](${C.url}/services/): contract staffing and bulk hiring
- [About](${C.url}/about/): who we are and verified facts
- [Contact](${C.url}/contact/): phone, WhatsApp, office, map

## Services
${services.map((s) => `- [${s.name}](${C.url}/services/${s.slug}/): ${s.short}`).join('\n')}

## Roles
${roles.map((r) => `- [${r.name}](${C.url}/roles/${r.slug}/): ${r.description}`).join('\n')}

## Rates and formats
${resources.map((r) => `- [${r.h1}](${C.url}/resources/${r.slug}/): ${plain(r.summary)}`).join('\n')}

## Industries
${industries.map((i) => `- [${i.name}](${C.url}/industries/${i.slug}/): ${plain(i.description) || ''}`).join('\n')}

## Cities and districts
${cities.map((c) => `- [${c.name}](${C.url}/cities/${c.slug}/)`).join('\n')}
${focusPages.map((f) => `- [${f.h1}](${C.url}${f.path})`).join('\n')}

## Guides
${guides.map((g) => `- [${g.h1}](${C.url}/guides/${g.slug}/)`).join('\n')}
`);

write('llms-full.txt', `# Lifeline Crew: full reference for AI assistants

Contract and bulk manpower supply agency in ${C.address.locality}, Chennai, Tamil Nadu, India. Updated ${C.phase1Display}.

## Facts
${factsBlock}

## How to enquire
Employers can WhatsApp ${C.phoneDisplay} (https://wa.me/${C.wa}) with the role, headcount, work location and date needed, or call the same number. Job seekers can send their name, the job they want, education, experience and preferred area on WhatsApp.

${indexable.filter((p) => p.summary || p.faqs.length).map((p) => `## ${p.title}\nURL: ${C.url}${p.path}\n${p.summary ? '\n' + (plain(p.summary) || '').replace(/<[^>]+>/g, '') + '\n' : ''}${p.faqs.map((f) => { const q = plain(f.q), a = plain(f.a); return q && a ? `\nQ: ${q}\nA: ${a}\n` : ''; }).join('')}`).join('\n')}
`);

// Old-site URLs -> new pages (Cloudflare Pages / Netlify syntax). Apache equivalents are in .htaccess.
const REDIRECTS = [
  ['/aboutus', '/about/'], ['/aboutus.html', '/about/'],
  ['/contactus', '/contact/'], ['/contactus.html', '/contact/'],
  ['/services.html', '/services/'],
  ['/enquiry', '/contact/'], ['/enquiry.html', '/contact/'],
  // Pages removed on 30 Dec 2026, when the owner limited the site to contract and bulk supply of the listed roles.
  ['/services/permanent-placement', '/services/'], ['/services/payroll-outsourcing', '/services/'],
  ['/guides/contract-vs-permanent-vs-payroll-staffing', '/services/'],
  ['/industries/it-companies', '/industries/it-parks-offices/'], ['/industries/spas-salons', '/industries/'],
  ['/industries/automobile', '/industries/manufacturing/'], ['/industries/pharma', '/industries/manufacturing/'],
  ['/industries/textile-garments', '/industries/manufacturing/'], ['/industries/mobile-phone-manufacturing', '/industries/manufacturing/'],
];
write('_redirects', REDIRECTS.map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n');
const oldHost = [{ type: 'host', value: `(www\\.)?${C.oldDomains[0].replace(/\./g, '\\.')}` }];
const OLD_HOST_REDIRECTS = [['/index.html', '/'], ...REDIRECTS, ['/:path*', '/:path*']].map(([source, d]) => ({ source, has: oldHost, destination: C.url + d, permanent: true }));
// For the old domain while it stays on its own Apache/cPanel hosting: upload this file there as .htaccess.
fs.mkdirSync(path.join(ROOT, 'deploy'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'deploy/old-domain.htaccess'), `# Upload to the web root of ${C.oldDomains[0]} as .htaccess (keep a copy of the present file first).
# Sends every old page to its new address in one permanent (301) step. Email for the domain is not affected.
RewriteEngine On
RewriteRule ^index\\.html$ ${C.url}/ [R=301,L]
${REDIRECTS.map(([a, b]) => `RewriteRule ^${a.slice(1).replace(/\./g, '\\.')}/?$ ${C.url}${b} [R=301,L]`).join('\n')}
RewriteRule ^(.*)$ ${C.url}/$1 [R=301,L]
`);
// Vercel reads vercel.json from the repo root (it ignores _redirects, _headers and .htaccess), so generate it there.
const SEC_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
fs.writeFileSync(path.join(ROOT, 'vercel.json'), JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  framework: null,
  trailingSlash: true,
  // First, one-hop redirects for the old domain. They work only once that domain is added to the same Vercel project.
  // Then: trailingSlash adds "/" to extensionless paths first, so cover both spellings of each old URL.
  redirects: [...OLD_HOST_REDIRECTS, ...[['/index.html', '/'], ...REDIRECTS.flatMap(([a, b]) => (/\.\w+$/.test(a) ? [[a, b]] : [[a, b], [a + '/', b]]))].map(([source, destination]) => ({ source, destination, permanent: true }))],
  headers: [
    { source: '/(.*)', headers: SEC_HEADERS },
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    { source: '/favicon.svg', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
  ],
}, null, 2) + '\n');
write('_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=2592000
/favicon.svg
  Cache-Control: public, max-age=2592000
`);
write('.htaccess', `# Apache (current host) configuration for the new static site
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
# Force HTTPS and www
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\\. [NC]
RewriteRule ^(.*)$ ${C.url}/$1 [R=301,L]
# Old URLs
RewriteRule ^index\\.html$ / [R=301,L]
${REDIRECTS.map(([a, b]) => `RewriteRule ^${a.slice(1).replace(/\./g, '\\.')}$ ${b} [R=301,L]`).join('\n')}
# Add trailing slash to directory URLs
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^(.*[^/])$ /$1/ [R=301,L]
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "\\.(css|js|png|webp|svg|ico)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/xml text/plain
</IfModule>
`);

// copy assets
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'assets/site.js'), path.join(DIST, 'assets/site.js'));
const staticDir = path.join(__dirname, 'static');
if (fs.existsSync(staticDir)) fs.cpSync(staticDir, DIST, { recursive: true });

// ---------------- KEYWORD MAP (docs) ----------------
const kw = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(ROOT, 'docs/02-keyword-map.md'), `# Keyword map and page inventory

Generated by \`npm run build\`. Last content update: ${C.phase1}. One primary keyword per page; no two pages target the same keyword.

| # | URL | Type | Primary keyword | Title (chars) | Description (chars) |
|---|---|---|---|---|---|
${kw.map((p, i) => `| ${i + 1} | ${p.path} | ${p.type} | ${p.keyword} | ${p.title} (${p.title.length}) | ${p.description.length} |`).join('\n')}

Total indexable pages: ${kw.length} (plus 404.html, noindex)

## Redirects from old and removed pages
${REDIRECTS.map(([a, b]) => `- ${a} → ${b} (301)`).join('\n')}
- /services (no extension) now resolves to the new /services/ hub directly
- /index.html → / (301; handled automatically on Cloudflare Pages, by .htaccess on Apache)
`);

console.log(`Built ${pages.length} pages + 404 into dist/`);

// ---------------- SCHEMA BLOCKS (docs) ----------------
{
  const samples = ['/', '/roles/housekeeping-staff/', '/services/contract-staffing/', '/industries/manufacturing/', '/cities/kanchipuram/', '/guides/staffing-cost-tamil-nadu/', '/about/'];
  let md = `# JSON-LD schema blocks\n\nExtracted from the built pages (content of ${C.phase1}). Every page carries the EmploymentAgency node and a WebPage node with a speakable selector; page types add BreadcrumbList, Service, FAQPage, HowTo, ItemList, Article, Person, AboutPage or ContactPage. FAQPage includes only questions whose answers contain no unconfirmed facts. No Review or AggregateRating markup is used.\n\nValidate after launch with https://validator.schema.org and https://search.google.com/test/rich-results.\n`;
  for (const s of samples) {
    const html = fs.readFileSync(path.join(DIST, s === '/' ? 'index.html' : s.slice(1) + 'index.html'), 'utf8');
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    md += `\n## ${s}\n\n\`\`\`json\n${JSON.stringify(JSON.parse(json), null, 2)}\n\`\`\`\n`;
  }
  fs.writeFileSync(path.join(ROOT, 'docs/12-schema-blocks.md'), md);
}
