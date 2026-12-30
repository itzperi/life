// Resource pages (/resources/<slug>/): formats and rate tables. Every figure is computed from wages.js.
const W = require('./wages'); const { rs, SHOPS, SECURITY, HOSPITAL, cost, AS_OF, GO } = W;
const ex = cost(SHOPS.helper.z[0]); const n = (x) => Math.round(x).toLocaleString('en-IN');
const zrow = (r) => `<tr><td>${r.label}</td>${r.z.map((v) => `<td>${n(v)}</td>`).join('')}</tr>`;
const HEADS = 20;
module.exports = [
  {
    slug: 'manpower-quotation-format', name: 'Manpower quotation format', primaryKeyword: 'manpower supply quotation format',
    title: 'Manpower Supply Quotation Format with Example | Lifeline',
    description: 'Free manpower supply quotation format with wage, PF, ESI, bonus, service charge and GST lines, a worked example and an Excel-ready file. Download it here now.',
    h1: 'Manpower Supply Quotation Format, with a Worked Example',
    tamil: 'மேன்பவர் சப்ளை விலைப்பட்டியல் மாதிரி',
    summary: `A manpower supply quotation should list, for each role, the headcount, basic wage and DA, employer PF, ESI, bonus, gratuity, the agency service charge and 18% GST as separate lines. A single lump sum hides underpayment. In our example, a helper at the Zone A minimum of ${rs(ex.wage)} costs ${rs(ex.total)} a month, including a 10% service charge and GST.`,
    download: ['manpower-quotation-format.csv', 'Download the format (CSV, opens in Excel)'],
    sources: [GO.shops, GO.da, { name: 'EPFO: contribution rates', url: 'https://www.epfindia.gov.in/' }, { name: 'ESIC: contribution rates', url: 'https://www.esic.gov.in/' }],
    bodyHtml: `
<h2 id="format">What should a manpower quotation include?</h2>
<p><strong>Eight parts: agency details, client and site, roles with headcount and shift, a cost breakup per person, items charged separately, terms for replacement and absence, payment terms, and validity. If any part is missing, two quotations cannot be compared.</strong></p>
<div class="tbl"><table><thead><tr><th>Section</th><th>What to write</th></tr></thead><tbody>
<tr><td>Agency</td><td>Legal name, address, GSTIN, PF code, ESI code and labour licence number where one is needed</td></tr>
<tr><td>Client and site</td><td>Company, exact work address and local body, because the wage zone depends on it</td></tr>
<tr><td>Requirement</td><td>Role, skill level, headcount, shift hours, working days, start date</td></tr>
<tr><td>Cost breakup</td><td>The table below, per person and for the full crew</td></tr>
<tr><td>Extra items</td><td>Uniform, shoes, transport, food, materials, overtime rate, holiday working</td></tr>
<tr><td>Service terms</td><td>Replacement time, relief staff, supervisor, notice period</td></tr>
<tr><td>Payment</td><td>Invoice date, due date, documents attached to each invoice</td></tr>
<tr><td>Validity</td><td>Usually 30 days, and a line saying statutory changes will be passed on from their effective date</td></tr>
</tbody></table></div>
<h2 id="example">Worked example: 20 helpers in Chennai</h2>
<p>This uses the minimum wage for a helper in a commercial establishment in Zone A. The 10% service charge is only there to show the arithmetic. It is not Lifeline's rate.</p>
<div class="tbl"><table><thead><tr><th>Line</th><th>Basis</th><th>Per person (Rs)</th><th>20 people (Rs)</th></tr></thead><tbody>
<tr><td>Basic + DA</td><td>Minimum wage from 1 April 2026</td><td>${n(ex.wage)}</td><td>${n(ex.wage * HEADS)}</td></tr>
${ex.lines.map((l) => `<tr><td>${l.name}</td><td>${l.pct} of basic + DA</td><td>${n(l.amt)}</td><td>${n(l.amt * HEADS)}</td></tr>`).join('\n')}
<tr><td><strong>Wage cost</strong></td><td></td><td><strong>${n(ex.base)}</strong></td><td><strong>${n(ex.base * HEADS)}</strong></td></tr>
<tr><td>Service charge</td><td>10%, for illustration</td><td>${n(ex.service)}</td><td>${n(ex.service * HEADS)}</td></tr>
<tr><td>GST</td><td>18% on wage cost + service charge</td><td>${n(ex.gst)}</td><td>${n(ex.gst * HEADS)}</td></tr>
<tr><td><strong>Invoice value</strong></td><td></td><td><strong>${n(ex.total)}</strong></td><td><strong>${n(ex.total * HEADS)}</strong></td></tr>
</tbody></table></div>
<p>Leave wages, national holidays, overtime, uniforms and relief staff are not in this total. Ask the agency to state how each one is billed.</p>
<h2 id="compare">How do you compare two manpower quotations?</h2>
<p><strong>Put both into the same table and compare the wage line first. If one agency's wage is below the minimum for your zone and industry, set that quote aside. Then compare statutory dues, which should be nearly equal. The real difference between honest agencies is the service charge and what it covers.</strong></p>
<ul><li>Total suspiciously low: look for missing bonus, gratuity or relief cost.</li><li>PF shown on part of the wage: check the split against the wage definition in the Labour Codes, where excluded allowances above half of total pay count as wages.</li><li>"All inclusive": ask what happens when the minimum wage goes up on 1 April.</li></ul>
<h2 id="text">Text you can copy into your quotation</h2>
<div class="copybox"><p>To: [Company], [site address, local body, PIN code]<br>Subject: Quotation for supply of [headcount] [role] from [date]</p><p>1. Working time: [shift hours], [days] a week. Weekly off by rotation.<br>2. Rates: as per the attached cost breakup, per person per month of 26 working days.<br>3. Billing: actual attendance, invoiced by the [day] of the next month, payable within [days] days.<br>4. With each invoice: attendance sheet, wage register, PF and ESI payment proof with names.<br>5. Absence: relief within [hours] hours, or a pro-rata deduction.<br>6. Overtime: at twice the ordinary rate, only with your written approval.<br>7. Statutory changes to wages or contributions apply from their effective date.<br>8. Validity: 30 days. Notice to end the service: [days] days from either side.</p></div>
<p class="meta">${AS_OF} General information, not legal or tax advice.</p>`,
    faqs: [
      { q: 'Is GST charged on the full manpower invoice or only on the service charge?', a: 'For manpower supply, GST at 18% is generally charged on the full invoice value, including wages and statutory dues, not only on the service charge. Registered businesses can usually claim input credit. Special cases exist, such as some supplies to government bodies, so confirm your own case with a GST adviser.' },
      { q: 'Can I ask for a quotation without fixing the wage?', a: 'You can, but the replies will not be comparable. Each agency will assume a different wage. State the wage you want to pay, or ask every agency to quote at the minimum wage for your zone plus a stated allowance. Then the only open number is the service charge.' },
    ],
    links: [['/resources/minimum-wages-tamil-nadu/', 'Tamil Nadu minimum wages'], ['/answers/minimum-service-charge-manpower-supply/', 'Is there a minimum service charge?'], ['/services/contract-staffing/', 'Contract staffing'], ['/guides/staffing-cost-tamil-nadu/', 'What a contract worker costs']],
  },
  {
    slug: 'housekeeping-contract-format', name: 'Housekeeping contract format', primaryKeyword: 'housekeeping contract agreement format',
    title: 'Housekeeping Contract Agreement Format, India | Lifeline',
    description: 'A housekeeping contract agreement format with scope, headcount, wages, PF and ESI proof, penalties and exit terms. Copy the clauses, then WhatsApp us questions.',
    h1: 'Housekeeping Contract Agreement Format for Companies',
    tamil: 'ஹவுஸ்கீப்பிங் ஒப்பந்த மாதிரி',
    summary: 'A housekeeping contract should fix the areas and cleaning frequency, the headcount for each shift, wages and statutory dues, who supplies materials, how absence is deducted, which documents come with each invoice, and how either side can exit. Copy the 14 clauses below and fill the brackets. Have a labour-law adviser check it before you sign.',
    sources: [{ name: 'Occupational Safety, Health and Working Conditions Code, 2020 (India Code)', url: 'https://www.indiacode.nic.in/bitstream/123456789/22041/1/2020-37.pdf' }, GO.list],
    bodyHtml: `
<h2 id="clauses">Which clauses belong in a housekeeping contract?</h2>
<p><strong>Fourteen, in the format below. The five that prevent most disputes are the area schedule, the headcount by shift, the deduction rule for unfilled posts, monthly proof of PF and ESI, and a handover duty when the contract ends. The rest protect both sides when something unusual happens.</strong></p>
<div class="copybox">
<p><strong>1. Parties and term.</strong> This agreement is between [Client] and [Contractor] for housekeeping at [site address], from [date] to [date], and may be renewed in writing.</p>
<p><strong>2. Scope.</strong> The Contractor will clean the areas in Schedule A at the frequency shown there. Work outside Schedule A needs a written order.</p>
<p><strong>3. Headcount and shifts.</strong> The Contractor will post the number of people shown in Schedule B for each shift, including a working supervisor.</p>
<p><strong>4. Relief.</strong> Schedule B excludes weekly offs. The Contractor will provide trained relief staff at no extra charge beyond the agreed rate.</p>
<p><strong>5. Wages.</strong> The Contractor will pay at least the minimum wage notified for this employment and zone, by bank transfer, on or before the [7th] of each month, whether or not the Client has paid the invoice.</p>
<p><strong>6. Statutory dues.</strong> The Contractor will register the staff under PF and ESI where they apply, and pay contributions on time.</p>
<p><strong>7. Licences.</strong> The Contractor will hold every licence and registration that the law needs for this work and give copies before the start date.</p>
<p><strong>8. Materials and machines.</strong> [Client / Contractor] will supply the items in Schedule C. Chemicals must carry labels and safety data sheets.</p>
<p><strong>9. Safety.</strong> The Client will brief staff on site hazards. The Contractor will provide protective gear and report every injury on the same day.</p>
<p><strong>10. Conduct.</strong> The Client may ask for a person to be replaced for a stated reason. The Contractor will replace that person within [48] hours.</p>
<p><strong>11. Invoice and documents.</strong> Each invoice will attach the attendance sheet, wage register, bank transfer proof, and PF and ESI challans with the names of the staff at this site. Payment is due within [30] days of a complete invoice.</p>
<p><strong>12. Deductions.</strong> For each unfilled post, the Client will deduct the daily rate. If more than [10]% of posts are unfilled in a month, a further [x]% of the service charge will be deducted.</p>
<p><strong>13. Rate revision.</strong> Changes in minimum wages or statutory rates apply from their effective date. The service charge stays fixed for the term.</p>
<p><strong>14. Ending the contract.</strong> Either side may end this agreement with [30] days' written notice. The Contractor will settle all staff dues, return keys and passes, and help hand over the site.</p>
</div>
<h2 id="schedule-a">What does the area schedule look like?</h2>
<p><strong>A table with one row for each area, the task, how often it is done and who signs. It turns "keep the office clean" into something both sides can check. Start with this one and change the frequencies to match how your building is used.</strong></p>
<div class="tbl"><table><thead><tr><th>Area</th><th>Task</th><th>Frequency</th><th>Check</th></tr></thead><tbody>
<tr><td>Reception and lobby</td><td>Mop, dust, clean glass doors</td><td>Twice a day, more in rain</td><td>Reception log</td></tr>
<tr><td>Work area</td><td>Vacuum or mop, empty bins</td><td>Daily, after hours</td><td>Supervisor</td></tr>
<tr><td>Washrooms</td><td>Clean, refill, dry the floor</td><td>Every 2 hours</td><td>Signed card on the door</td></tr>
<tr><td>Pantry</td><td>Clean counters, sink and dispenser</td><td>After each service</td><td>Pantry staff</td></tr>
<tr><td>Stairs and fire exits</td><td>Sweep, keep clear</td><td>Daily</td><td>Security or facility round</td></tr>
<tr><td>Carpets and high glass</td><td>Machine clean</td><td>Monthly or quarterly</td><td>Job sheet</td></tr>
</tbody></table></div>
<h2 id="licence">Does a housekeeping contractor need a labour licence?</h2>
<p><strong>Under the OSH Code, in force since 21 November 2025, a contractor with 50 or more contract workers needs a licence. Tamil Nadu's own rules can add detail, so check the current state position. A contractor below that number still has to pay minimum wages, PF and ESI where they apply.</strong></p>
<p>Read our short answer on <a href="/answers/contract-labour-licence-50-workers/">the contract labour licence and the 50-worker limit</a>.</p>
<p class="meta">Reviewed 30 December 2026. This is a starting format, not legal advice. Stamp duty and state rules differ.</p>`,
    faqs: [
      { q: 'Should a housekeeping contract be for one year or longer?', a: 'One year with a 30-day exit is common, because the minimum wage changes each April and your own space needs may change too. If you sign for two or three years, fix the service charge, let statutory costs move with the law, and add a review after the first 90 days.' },
      { q: 'Who is responsible if the contractor does not pay the staff?', a: 'The contractor must pay first. If it fails, the law can make the principal employer pay the wages and recover them from the contractor. That is why clause 11 ties your payment to proof of wages, PF and ESI, with names that match your site attendance.' },
    ],
    links: [['/roles/housekeeping-staff/', 'Housekeeping staff'], ['/answers/monthly-compliance-documents-contractor/', 'Monthly documents to ask a contractor for'], ['/answers/housekeeping-agency-charges-chennai/', 'Housekeeping agency charges'], ['/cities/chennai/housekeeping/', 'Housekeeping in Chennai']],
  },
  {
    slug: 'minimum-wages-tamil-nadu', name: 'Tamil Nadu minimum wages', primaryKeyword: 'minimum wages in tamilnadu',
    title: 'Minimum Wages in Tamil Nadu 2026-27: Zone Table | Lifeline',
    description: 'Tamil Nadu minimum wages from 1 April 2026 for helpers, clerks, security guards and hospital staff by zone, with the Government Orders. Check your rates here.',
    h1: 'Minimum Wages in Tamil Nadu, 2026-27, by Role and Zone',
    tamil: 'தமிழ்நாடு குறைந்தபட்ச ஊதியம் 2026-27',
    summary: `From 1 April 2026, the minimum wage in Tamil Nadu shops and commercial establishments is ${rs(SHOPS.helper.z[0])} a month for a helper in a corporation area, and ${rs(SHOPS.helper.z[3])} in villages. Security guards and private hospitals have separate, higher orders: ${rs(SECURITY.guard.z[0])} for a guard and ${rs(HOSPITAL.sweeper.z[0])} for a hospital sweeper in corporation areas.`,
    sources: [GO.shops, GO.security, GO.hospital, GO.da, GO.list],
    bodyHtml: `
<h2 id="shops">What is the minimum wage in shops, offices and warehouses?</h2>
<p><strong>The table shows basic wage plus dearness allowance for a month of 26 working days. The 2026-27 allowance for this group is ${rs(W.DA.shops)} a month in every zone, so the difference between zones comes from the basic wage alone.</strong></p>
<div class="tbl"><table><thead><tr><th>Role</th><th>Zone A (Rs)</th><th>Zone B (Rs)</th><th>Zone C (Rs)</th><th>Zone D (Rs)</th></tr></thead><tbody>
${Object.values(SHOPS).map(zrow).join('\n')}
</tbody></table></div>
<p><strong>Zone A:</strong> corporations and special grade municipalities. <strong>Zone B:</strong> other municipalities. <strong>Zone C:</strong> townships, town panchayats and cantonments. <strong>Zone D:</strong> all other places.</p>
<h2 id="security">What is the minimum wage for a security guard in Tamil Nadu?</h2>
<p><strong>${rs(SECURITY.guard.z[0])} a month in corporation areas, ${rs(SECURITY.guard.z[1])} in municipalities and ${rs(SECURITY.guard.z[2])} elsewhere, under the separate order for employment in security guards. The allowance alone is ${rs(W.DA.security)}. The shops order also lists a guard at a lower rate, so confirm which order covers your site.</strong></p>
<div class="tbl"><table><thead><tr><th>Role</th><th>Corporations (Rs)</th><th>Municipalities (Rs)</th><th>Other areas (Rs)</th></tr></thead><tbody>
${Object.values(SECURITY).map(zrow).join('\n')}
</tbody></table></div>
<p>Only agencies licensed under PSARA may supply guards. Lifeline Crew does not supply them at present. The rates are here because facility managers budget for guards and housekeeping together.</p>
<h2 id="hospital">What is the minimum wage in private hospitals?</h2>
<p><strong>Private hospitals and nursing homes follow a May 2025 order with rates by bed strength, group and zone. The table is for up to 50 beds, and larger hospitals pay slightly more. The 2026-27 allowance is ${rs(W.DA.hospital)} a month.</strong></p>
<div class="tbl"><table><thead><tr><th>Role, up to 50 beds</th><th>Zone A (Rs)</th><th>Zone B (Rs)</th><th>Zone C (Rs)</th></tr></thead><tbody>
${Object.values(HOSPITAL).map(zrow).join('\n')}
</tbody></table></div>
<h2 id="daily">How do you work out the daily and hourly rate?</h2>
<p><strong>Divide the monthly wage by 26 for the daily rate, as the orders say, then by 8 for the hourly rate. A helper in Zone A gets ${rs(SHOPS.helper.z[0])} ÷ 26 = ${rs(SHOPS.helper.z[0] / 26)} a day, or about Rs ${(SHOPS.helper.z[0] / 26 / 8).toFixed(2)} an hour. Overtime is paid at twice the ordinary rate.</strong></p>
<h2 id="factories">Which rate applies to a factory?</h2>
<p>Factories do not follow the shops table. The state has separate orders for engineering, food processing, textiles, chemicals, electronics and many other industries, each with its own basic wage and allowance. Find your industry on the Labour Department page listed under Sources, then add the allowance for the year.</p>
<h2 id="mistakes">Three mistakes to look for in quotations</h2>
<ul><li>Using the shops rate for a hospital or for security guards.</li><li>Using Zone A for a site outside the corporation, or Zone D for a site inside it. Check the local body on your property tax receipt.</li><li>Leaving last year's allowance in the sheet after 1 April.</li></ul>
<p class="meta">${AS_OF} Basic rates are from the Government Orders below. The allowance is calculated with the formula in each order and matches the published 2026-27 figures. The state may reissue rates under the Code on Wages, so check the Labour Department page before payroll.</p>`,
    faqs: [
      { q: 'When will Tamil Nadu minimum wages change next?', a: 'The dearness allowance is recalculated on 1 April every year, from the average Chennai consumer price index of the previous January to December. So expect new monthly figures from 1 April 2027. Basic wages change only when the government issues a new order for that type of employment.' },
      { q: 'Is the minimum wage the take-home pay?', a: 'No. The worker\'s own PF contribution of 12% and ESI contribution of 0.75% are deducted from it where those laws apply. The employer pays its own PF and ESI share on top of the wage. It cannot take the employer\'s share out of the minimum wage.' },
      { q: 'Do contract workers get the same minimum wage?', a: 'Yes. The minimum wage depends on the work, the industry and the zone, not on whose payroll the person is on. A contractor who pays less is breaking the law, and the client may have to make good the shortfall as principal employer.' },
    ],
    links: [['/resources/manpower-quotation-format/', 'Manpower quotation format'], ['/answers/security-guard-agency-charges-chennai/', 'Security guard agency charges'], ['/roles/helpers/', 'Helpers'], ['/guides/staffing-cost-tamil-nadu/', 'What a contract worker costs']],
  },
];
