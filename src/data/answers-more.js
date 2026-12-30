// Phase 1 price and hiring answers. Figures come from wages.js.
const W = require('./wages'); const { rs, SHOPS, SECURITY, cost, AS_OF, GO } = W;
const h = cost(SHOPS.helper.z[0]), g = cost(SECURITY.guard.z[0]); const n = (x) => Math.round(x).toLocaleString('en-IN');
const table = (c) => `<div class="tbl"><table><thead><tr><th>Line</th><th>Basis</th><th>Rs a month</th></tr></thead><tbody>
<tr><td>Basic + DA</td><td>Minimum wage, corporation area</td><td>${n(c.wage)}</td></tr>
${c.lines.map((l) => `<tr><td>${l.name}</td><td>${l.pct}</td><td>${n(l.amt)}</td></tr>`).join('\n')}
<tr><td><strong>Wage cost before the agency charge</strong></td><td></td><td><strong>${n(c.base)}</strong></td></tr>
<tr><td>Service charge</td><td>10%, for illustration</td><td>${n(c.service)}</td></tr>
<tr><td>GST</td><td>18%</td><td>${n(c.gst)}</td></tr>
<tr><td><strong>Invoice per person</strong></td><td></td><td><strong>${n(c.total)}</strong></td></tr></tbody></table></div>`;
const EPFO = { name: 'EPFO: contribution rates', url: 'https://www.epfindia.gov.in/' }, ESIC = { name: 'ESIC: contribution rates', url: 'https://www.esic.gov.in/' };
module.exports = [
  {
    slug: 'housekeeping-agency-charges-chennai', q: 'What are housekeeping agency charges in Chennai?', primaryKeyword: 'housekeeping agency charges in chennai',
    title: 'Housekeeping Agency Charges in Chennai, 2026 | Lifeline',
    description: 'What a housekeeping agency costs in Chennai: minimum wage, PF, ESI, bonus, service charge and GST, line by line for 2026. WhatsApp +91 99622 99076 for a quote.',
    answer: `At the legal minimum, one housekeeping person in a Chennai office costs ${rs(h.base)} a month in wages and statutory dues from 1 April 2026. The agency's service charge and 18% GST come on top. With a 10% charge, the invoice is ${rs(h.total)}. Materials, uniforms, overtime and weekly-off relief are extra unless the quote includes them.`,
    bodyHtml: `
<h2 id="breakup">How is the monthly charge made up?</h2>
<p>This table is for one sweeper or general worker in a commercial establishment in the Chennai corporation area, working 26 days of 8 hours.</p>
${table(h)}
<p>The 10% line shows the arithmetic. It is not Lifeline's price. Our fee is {{FEE}}.</p>
<h2 id="higher">What makes the charge higher?</h2>
<ul><li><strong>Hospitals.</strong> They have their own, higher minimum wage order.</li><li><strong>Seven-day sites.</strong> Each post needs one-sixth more people to cover weekly offs.</li><li><strong>Night or split shifts.</strong> Transport and an allowance are usually needed to keep people.</li><li><strong>Skills.</strong> Crew leads and people trained on cleaning machines earn above the sweeper rate.</li><li><strong>Materials.</strong> Chemicals, consumables and scrubbing machines, if the agency buys them.</li></ul>
<h2 id="cheap">Why are some quotes much lower?</h2>
<p><strong>A quote below ${rs(h.base)} per person before charge and GST has left something out: the full minimum wage, PF, bonus, gratuity or the full 26 days. Ask for the breakup in writing. If dues go unpaid, the claim can reach you as the principal employer, so a low price can become an expensive one.</strong></p>
<p>Per-square-foot prices are hard to check. Ask how many people, for how many hours, stand behind the rate.</p>
<p class="meta">${AS_OF} General information, not legal advice.</p>`,
    faqs: [{ q: 'Is there a monthly fee for each housekeeping staff member?', a: 'Yes. Agencies normally quote a monthly rate per person, based on 26 working days, and bill actual attendance. For large sites some quote a fixed monthly amount for the whole crew. In that case, write the headcount and hours into the contract, or the crew may shrink without the price changing.' }],
    sources: [GO.shops, GO.da, EPFO, ESIC], related: { services: ['contract-staffing'], guides: ['staffing-cost-tamil-nadu', 'how-to-choose-a-manpower-agency'], industries: ['it-parks-offices', 'apartments-gated-communities'] },
    links: [['/cities/chennai/housekeeping/', 'Housekeeping services in Chennai'], ['/resources/manpower-quotation-format/', 'Manpower quotation format']],
  },
  {
    slug: 'security-guard-agency-charges-chennai', q: 'How much does a security guard agency charge in Chennai?', primaryKeyword: 'security guard agency charges in chennai',
    title: 'Security Guard Agency Charges in Chennai, 2026 | Lifeline',
    description: 'What a security guard should cost in Chennai in 2026: the minimum wage order, statutory dues, 12-hour shifts, service charge and GST. Check your quote with us.',
    answer: `Under Tamil Nadu's security guards order, a guard in Chennai must get at least ${rs(g.wage)} a month from 1 April 2026 for 26 days of 8 hours. Statutory dues take that to about ${rs(g.base)}, before the agency's service charge and 18% GST. If a quote is lower than that, ask which wage order was used.`,
    bodyHtml: `
<h2 id="breakup">What does one guard cost for an 8-hour shift?</h2>
${table(g)}
<p>The 10% service charge only shows the method. PF is worked out on the full wage, because the PF wage ceiling went up to Rs 25,000 on 17 September 2026.</p>
<h2 id="who">Can any agency supply guards?</h2>
<p><strong>No. An agency needs a licence under the Private Security Agencies (Regulation) Act, 2005, known as PSARA, for the state where the guards work. Ask for the Tamil Nadu licence copy and check its validity date. Lifeline Crew does not supply security guards at present. We publish this answer because clients budget for guards and housekeeping together.</strong></p>
<h2 id="twelve">Why do 12-hour shifts change the price?</h2>
<p><strong>A normal working day is 8 hours. Four extra hours are overtime, payable at twice the ordinary rate. On the minimum wage above, an hour is about Rs ${(g.wage / 26 / 8).toFixed(0)}, so four overtime hours cost about Rs ${(g.wage / 26 / 8 * 8).toFixed(0)} a day in addition to the daily wage. A 12-hour quote close to the 8-hour price is not paying overtime.</strong></p>
<h2 id="post">How many guards does one 24-hour post need?</h2>
<p>Three 8-hour shifts, seven days a week, come to 168 hours. At 48 hours a person, that is 3.5 guards per post, so a gate that never closes needs three guards and shared relief. Compare quotes per post, not per guard.</p>
<h2 id="order">Which wage order applies to guards?</h2>
<p>The state has one order for "employment in security guards", and the shops order also lists a guard at ${rs(SHOPS.reception.z[0])} in corporation areas. For guards deployed by an agency, the security guards order is the natural reading and the safer budget. Confirm it with a labour-law adviser.</p>
<p class="meta">${AS_OF} General information, not legal advice.</p>`,
    faqs: [{ q: 'What should I check before hiring a security agency?', a: 'Check the PSARA licence for Tamil Nadu, police verification and training records for each guard, the wage order used, PF and ESI proof with names, the relief plan, and the insurance cover. Then ask for the rate per post for 24 hours. It shows quickly who has planned for weekly offs.' }],
    sources: [GO.security, GO.shops, GO.da, EPFO], related: { services: [], guides: ['how-to-choose-a-manpower-agency'], industries: ['it-parks-offices', 'apartments-gated-communities'] },
    links: [['/answers/psara-licence-security-guards/', 'What a PSARA licence is'], ['/resources/minimum-wages-tamil-nadu/', 'Tamil Nadu minimum wages']],
  },
  {
    slug: 'minimum-service-charge-manpower-supply', q: 'What is the minimum service charge for manpower supply services?', primaryKeyword: 'minimum service charge for manpower supply',
    title: 'Minimum Service Charge for Manpower Supply in India',
    description: 'No law fixes a minimum service charge for private manpower contracts. Central government tenders use 3.85% to 7%. See the maths, then WhatsApp us for a quote.',
    answer: 'No law sets a minimum service charge for private manpower contracts in India. Central government buyers have a rule of their own: a January 2023 finance ministry memo lets tenders fix a minimum of 3.85%, and never above 7%. Private agencies often quote from about 5% to 15% or more, depending on role, headcount and credit period.',
    bodyHtml: `
<h2 id="government">Where does 3.85% come from?</h2>
<p><strong>It is 3% profit plus 0.85% for transaction charges on the Government e-Marketplace at that time. The Department of Expenditure allowed buyers to fix a higher charge with written reasons, up to 7% in total. A clarification of January 2024 confirmed the range. It applies to central government procurement, not to a private company's contract.</strong></p>
<h2 id="covers">What does the service charge pay for?</h2>
<ul><li>Finding, screening and replacing people</li><li>Payroll, PF and ESI filing, registers and inspections</li><li>Site visits and a coordinator you can call</li><li>Interest on wages, because workers are paid before you pay the invoice</li><li>The agency's own office cost and margin</li></ul>
<h2 id="example">What does each percentage mean in rupees?</h2>
<p>This uses a wage cost of ${rs(h.base)} for a helper at the minimum wage in a corporation area.</p>
<div class="tbl"><table><thead><tr><th>Service charge</th><th>Rs per person a month</th><th>Rs for 50 people a month</th></tr></thead><tbody>
${[3.85, 5, 8, 10, 15].map((p) => `<tr><td>${p}%</td><td>${n(h.base * p / 100)}</td><td>${n(h.base * p / 100 * 50)}</td></tr>`).join('\n')}
</tbody></table></div>
<h2 id="low">Is a very low service charge a warning sign?</h2>
<p><strong>It can be. Paying wages 45 days before a client pays costs money. At 12% yearly interest, 45 days of credit alone is about 1.5% of the invoice. An agency charging 2% has almost nothing left for supervision, so ask how it earns. The usual answers are unpaid dues, deductions from workers or missing headcount.</strong></p>
<p>Fix the charge as a percentage or as a flat amount per person. A flat amount does not rise when overtime does, which many clients prefer. Lifeline Crew's fee is {{FEE}}.</p>
<p class="meta">Checked 30 December 2026. General information, not legal or financial advice.</p>`,
    faqs: [{ q: 'Is the service charge calculated on wages or on the total bill?', a: 'Contracts differ. Some apply it to wages only, others to wages plus PF, ESI and bonus. Eight percent on the larger base can cost more than nine percent on the smaller one. Ask for the rupee amount per person and compare that figure between agencies.' }],
    sources: [{ name: 'Department of Expenditure: clarification on manpower outsourcing contracts based on minimum wages, January 2024', url: 'https://doe.gov.in/files/circulars_document/Manpower_Outsourcing_contracts_based_on_minimum_wages_Clarification_reg.pdf' }, { name: 'The Tribune: manpower outsourcing service charge raised up to 7% by Centre, January 2023', url: 'https://www.tribuneindia.com/news/chandigarh/manpower-outsourcing-service-charge-raised-up-to-7-by-centre-470807' }, GO.shops],
    related: { services: ['contract-staffing', 'bulk-hiring'], guides: ['staffing-cost-tamil-nadu', 'how-to-choose-a-manpower-agency'], industries: ['manufacturing'] },
    links: [['/resources/manpower-quotation-format/', 'Manpower quotation format'], ['/resources/minimum-wages-tamil-nadu/', 'Tamil Nadu minimum wages']],
  },
  {
    slug: 'hire-bulk-housekeeping-staff-coimbatore', q: 'How do I hire bulk housekeeping staff in Coimbatore?', primaryKeyword: 'hire bulk housekeeping staff in coimbatore',
    title: 'How to Hire Bulk Housekeeping Staff in Coimbatore, 2026',
    description: 'Six steps to hire 10 to 100 housekeeping staff in Coimbatore: count posts, set the wage, fix a selection day, check papers. WhatsApp +91 99622 99076 to start.',
    answer: `Write a post list by area and shift, add one-sixth for weekly offs, and fix a wage at or above ${rs(SHOPS.helper.z[0])} for offices inside the corporation. Send the same list to three agencies, compare wage and service charge separately, hold one selection day at your site, and start with a supervisor and half the crew.`,
    bodyHtml: `
<h2 id="steps">What are the steps?</h2>
<ol><li><strong>List posts, not people.</strong> Write "ground floor washrooms, 7 am to 3 pm", not "2 cleaners".</li>
<li><strong>Add relief.</strong> For a seven-day site multiply by 7/6. Thirty posts become 35 people.</li>
<li><strong>Set the wage.</strong> Check your industry's order. Hospitals, mills and engineering units do not use the shops rate.</li>
<li><strong>Ask for a split quote.</strong> Wage, statutory dues, service charge, GST and materials on separate lines.</li>
<li><strong>Hold one selection day.</strong> See everyone at your site, walk them through the hardest area and collect ID, bank and PF details at the same table.</li>
<li><strong>Start in two batches.</strong> The supervisor and the first half on Monday, the rest on Thursday. Faults in the plan show up early and cost less.</li></ol>
<h2 id="time">How long does a bulk housekeeping order take?</h2>
<p><strong>Plan two weeks from the written order for 20 to 30 people, and longer for 50 or more or for hospital crews that need training. The slow parts are usually wage approval and documents, not finding people. A start in the week after Pongal or Deepavali is harder, because many workers are travelling.</strong></p>
<h2 id="local">What should you know about the Coimbatore market?</h2>
<p>Mills, foundries, hospitals and colleges compete for the same people, and many workers come from other districts or states. A room or a bus often fills posts faster than a small rise in pay. Peelamedu and Saravanampatti are easier to staff than sites on the far edges of the city, unless you run transport.</p>
<h2 id="lifeline">Can Lifeline Crew do this from Chennai?</h2>
<p>Yes, with limits we state openly. We have no Coimbatore office. We recruit by phone and video, and you make the final selection at your site. For daily problems, you need a working supervisor in the crew, and we recommend naming that person first.</p>
<p class="meta">The two-week plan is our advice for scheduling, not a promise. We confirm dates in writing for each order. Checked 30 December 2026.</p>`,
    faqs: [{ q: 'What is the smallest bulk order for Coimbatore?', a: 'Five people at one time. Below about ten, the cost of a selection day is spread over few people, so it helps to add other roles such as helpers, pantry staff or a receptionist. Orders of 30 or more are better split into two joining dates.' }],
    sources: [GO.shops, GO.list], related: { services: ['bulk-hiring', 'contract-staffing'], guides: ['bulk-hiring-checklist'], industries: ['hospitals-clinics', 'manufacturing'] },
    links: [['/cities/coimbatore/housekeeping/', 'Housekeeping services in Coimbatore'], ['/cities/coimbatore/', 'Manpower supply in Coimbatore']],
  },
];
