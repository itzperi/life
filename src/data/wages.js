// Tamil Nadu minimum wages from 1 April 2026. Basic rates are read from the Government Orders; dearness allowance (DA) is the
// 2026 figure (Chennai CPI average for 2025: 344). Update this file every April, then rebuild: every page that quotes a wage reads it.
const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-IN');
const GO = {
  shops: { name: 'G.O. (2D) No. 65, 20 August 2024: Shops and Commercial Establishments', url: 'https://www.labour.tn.gov.in/pdf/GO/GO_65_J1_2024.pdf' },
  security: { name: 'G.O. (2D) No. 81, 19 September 2024: Security Guards', url: 'https://www.labour.tn.gov.in/pdf/GO/GO_81_Security_guards.pdf' },
  hospital: { name: 'G.O. (2D) No. 21, 26 May 2025: Hospitals and Nursing Homes', url: 'https://www.labour.tn.gov.in/pdf/GO_21.pdf' },
  list: { name: 'Tamil Nadu Labour Department: minimum wage orders', url: 'https://www.labour.tn.gov.in/minimum-wages.php' },
  da: { name: 'WageIndicator: Tamil Nadu dearness allowance from 1 April 2026', url: 'https://wageindicator.org/work/minimum-wage/countries/india/21743-tamil-nadu' },
};
const DA = { shops: 7353, security: 10248, hospital: 5544 };
const add = (list, da) => list.map((b) => b + da);
// Zones for shops: A = corporations and special grade municipalities, B = other municipalities, C = townships, town panchayats, cantonments, D = everywhere else.
const SHOPS = {
  supervisor: { label: 'Supervisor, accountant, store keeper', z: add([6880, 6815, 6753, 6691], DA.shops) },
  clerk: { label: 'Clerk, cashier, typist', z: add([6829, 6753, 6680, 6619], DA.shops) },
  reception: { label: 'Receptionist, accounts assistant, driver', z: add([6767, 6691, 6619, 6553], DA.shops) },
  helper: { label: 'Helper, packer, sweeper, attender', z: add([6691, 6619, 6541, 6470], DA.shops) },
};
// Zones for security guards: A = corporations, B = municipalities, C = everywhere else.
const SECURITY = {
  guard: { label: 'Security guard', z: add([9915, 9471, 9031], DA.security) },
  senior: { label: 'Chief or senior watchman', z: add([12567, 11683, 10799], DA.security) },
  supervisor: { label: 'Supervisor', z: add([13008, 12123, 10799], DA.security) },
};
// Private hospitals, bed strength 1 to 50.
const HOSPITAL = {
  sweeper: { label: 'Sweeper, sanitary worker, ward boy, attender', z: add([10327, 9954, 9594], DA.hospital) },
  housekeeper: { label: 'Housekeeper or maid, kitchen assistant', z: add([10550, 10154, 9773], DA.hospital) },
  reception: { label: 'Receptionist, front office assistant', z: add([11087, 10671, 10271], DA.hospital) },
  nurse: { label: 'Staff nurse (registered)', z: add([13903, 13382, 12880], DA.hospital) },
  anm: { label: 'ANM registered nurse', z: add([13392, 12890, 12407], DA.hospital) },
  assistant: { label: 'Nursing assistant', z: add([11087, 10671, 10271], DA.hospital) },
};
// Employer cost on top of a wage that is all basic + DA.
const DUES = [['Employer PF', 0.12, '12%'], ['EDLI and PF admin charges', 0.01, '1%'], ['Employer ESI', 0.0325, '3.25%'], ['Bonus, minimum', 0.0833, '8.33%'], ['Gratuity provision', 0.0481, '4.81%']];
function cost(wage, servicePct = 0.10) {
  const lines = DUES.map(([n, r, pct]) => ({ name: n, pct, amt: Math.round(wage * r) }));
  const dues = lines.reduce((a, x) => a + x.amt, 0);
  const base = wage + dues; const service = Math.round(base * servicePct); const gst = Math.round((base + service) * 0.18);
  return { wage, lines, dues, base, service, gst, total: base + service + gst };
}
const AS_OF = 'Rates from 1 April 2026, for 8-hour days; the monthly wage is for 26 working days. Checked 30 December 2026.';
module.exports = { rs, GO, DA, SHOPS, SECURITY, HOSPITAL, cost, DUES, AS_OF };
