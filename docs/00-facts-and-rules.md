# Lifeline Crew: fact sheet and writing rules

Every page, document and agent works from this file. Last updated 12 Nov 2026.

## A. Facts confirmed by the owner (from the brief)
- Brand name: **Lifeline Crew**
- Business: manpower supply and recruitment for employers (B2B first; job seekers second)
- Phone and WhatsApp (identical everywhere): **+91 99622 99076**, `tel:+919962299076`, `https://wa.me/919962299076`
- **Scope set by the owner on 30 Dec 2026 (overrides older lists below and in other documents):** contract and bulk manpower supply only, for these 14 roles only: Accounts, Admin, HR, Reception, Telecaller; Housekeeping, House Maid, Security, Hostel Warden, Picker, Packer, Helper; Elder care, Staff nurse. Target: all 38 Tamil Nadu districts. Security stays off the website until the PSARA licence number is given.
- Workplaces served (10 pages): BPOs and call centres; offices; factories; showrooms; hospitals and clinics; hostels and service apartments; e-commerce; warehouses; IT parks; apartments. These pages offer only the roles above.
- Older list, no longer used: IT companies; BPO and call centres; general offices; manufacturing; automobile; pharma; textile; showrooms and retail; spas and salons; hospitals and clinics; hostels; service apartments; e-commerce; logistics; mobile-phone manufacturing
- Services: contract staffing and bulk hiring. Permanent placement and payroll outsourcing were removed on 30 Dec 2026
- Geography: all Tamil Nadu. Chennai first (OMR, Guindy, Ambattur, Porur, Sriperumbudur, Oragadam, Tambaram, T Nagar, Anna Nagar), then the other districts

## B. Facts the business has published itself (owner's website, Google Business Profile, directories). To be re-confirmed
- Existing website: https://www.lifelineplacements.com (5 pages, built around 2020)
- Email on the site and Facebook: lifelineplacements@gmail.com
- Head of the company on the old About page: Mr. V. Arun Kumar, B.Sc
- Google Business Profile: listed as "Life Line Placements" (two words), category Employment agency, 4.6 stars from 178 Google reviews (seen 12 Nov 2026), closes 8 pm
- Office: Nelson Towers, 4th Floor, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai, Chennai. **The PIN code conflicts:** 600029 on the website, 600030 on the Business Profile. Older listings also give T Nagar addresses (No. 75 SWB Road; Old 30/B New 40 South West Boag Road; New No. 27 3rd Floor). **Owner confirmed PIN 600029 on 12 Nov 2026.** Canonical address: 4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai, Chennai 600029, Tamil Nadu. The T Nagar addresses and PIN 600030 must be corrected everywhere.
- Second phone on some directories: 98847 63475. **Do not use it.** The rule is one number.
- Services listed on the old site: placement, contract staffing, permanent staffing, payroll outsourcing, labour contractor, housekeeping, security guard services, events, packers and movers

## C. Unknown. Use a visible placeholder token; never guess
| Token | Meaning |
|---|---|
| `{{TURNAROUND}}` | **Confirmed 12 Nov 2026:** 48 hours for helpers and 7 days for skilled roles |
| `{{REPLACEMENT}}` | Replacement guarantee terms |
| `{{FEE}}` | Lifeline's employer fee or service charge |
| `{{CANDIDATE_FEE}}` | Candidate fee policy |
| `{{CAPACITY}}` | Largest headcount delivered or supported in one order |
| `{{YEARS}}` | Years in business |
| `{{PLACED}}` | People placed (only if provable) |
| `{{LICENCES}}` | Licences and registrations held (contract labour licence, GST, PF/ESI codes) |

The build turns each token into a visible yellow "[to confirm]" chip until the owner supplies the value.

## D. Hard rules
1. Never invent clients, testimonials, ratings, awards, statistics, headcounts, turnaround times, fees, licences, branches or years.
2. You may name well-known public employers or industrial estates in a city **only as local context** (for example "Hyundai's plant at Irungattukottai"). Never imply that they are Lifeline clients. City pages carry a note saying so. Include only facts you are highly confident about, or that you verified with a search. If unsure, leave the fact out.
3. **Security guards:** supplying private security guards in India needs a PSARA licence. Do **not** offer security guard supply anywhere until the owner confirms the licence. Housekeeping, facility support and front-office staff are fine.
4. **Overseas placement:** do not mention it. It needs an MEA recruiting-agent licence.
5. **Candidates:** never say or imply that candidates pay a fee. Job-seeker content goes on /jobs/ only.
6. Write for employers: plant HR managers, facility managers, clinic owners, operations heads. Use plain Indian English and short sentences. No hype words: "best", "leading", "No. 1", "world-class", "100%".
7. Under every question heading, start with a direct answer of 40 to 60 words, then add detail.
8. Each industry or city page must say something specific that no other page says. Do not write near-duplicate pages from a template.
9. Every page ends with a next step: Call or WhatsApp +91 99622 99076.
11. **Only the 14 roles, only contract and bulk.** Do not offer operators, technicians, trades, drivers, cooks, sales staff, IT staff, permanent placement or payroll outsourcing. Local facts about an industry may stay as background. `npm run check` fails if an off-list role or service appears. Nurses and elder care staff are for organisations that order five or more people, not for single homes. Do not build role x district pages: they would be doorway pages.
10. Statutory figures (EPF, ESI, wages, labour codes) must carry an "as of" date and a source.

## E. Regulatory context (verify before quoting; as of Nov 2026)
- The four Labour Codes took effect on 21 Nov 2025. Under the OSH Code, the contract labour licence applies to contractors with 50 or more contract workers (up from 20 under the old CLRA Act). State rules vary. Sources: treelife.in, india-briefing.com.
- ESI: employer 3.25%, employee 0.75%, for wages up to Rs 21,000 a month.
- EPF: 12% employer + 12% employee. Several sources report the wage ceiling rose from Rs 15,000 to Rs 25,000 on 17 Sep 2026 (S.O. 5109(E)). Confirm with EPFO.
- Tamil Nadu minimum wages were revised from 1 Apr 2026 (notification dated 18 Feb 2026). The reported shops-and-establishments VDA is Rs 7,353 a month. Confirm with the TN Labour Department.
- Market fee ranges published by vendors (not Lifeline's prices): permanent placement 8.33% to 16.67% of annual CTC; contract staffing markup quoted from 5% up to 15% or more, plus 18% GST (for manpower supply, generally charged on the full invoice; confirm with a GST adviser). Replacement windows of 30 to 90 days are common.

## F. What discovery found (12 Nov 2026)
- Google India results for employer queries mix three things: a local pack (proximity-bound), JustDial and IndiaMART directory pages, and agency pages (Randstad, TeamLease, Alp, CIEL HR, TalentPro, Seven Consultancy). Job boards (Indeed, Naukri, Apna) crowd out many queries, so Ads need strong negative keywords.
- Outside Chennai, the local packs show agencies with a local office (Hosur, Tiruppur, Madurai, Coimbatore). Lifeline cannot win those packs without a real branch. City pages compete for the organic results below the pack.
- ChatGPT (logged out, web search) named "Life Line Placements, Aminjikarai, +91 99622 99076" as a secondary option for Chennai housekeeping and factory staff. Its top picks were agencies whose websites state explicit capacity ("10 to 500 workers"), mobilisation time ("24 to 72 hours"), PF/ESI/payroll compliance and named industrial areas (Sriperumbudur SIPCOT, Oragadam). **The new pages must state those things plainly, once the owner confirms the numbers.**
- Google's AI Overview for "pharma manpower consultancy tamil nadu" already lists Life Line Placements (Aminjikarai).

## Working practices confirmed 30 December 2026
1. Orders start at 5 people. No single home maids and no one-time cleaning.
2. Outside Chennai, candidates are recruited by phone and video. The client makes the final selection at its own site on one agreed day.
3. Telecallers give a recorded voice sample. Accounts candidates can take a Tally or Excel test.
4. Workers from other states can be included if the client gives a room and food.
5. Clients in Chennai can ask for a site visit before a quote.
6. Contract recruiters and hostel wardens (men and women) can be supplied.
