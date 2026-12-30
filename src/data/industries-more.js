// Industry pages added in phase 1. Same fields as industries.js.
module.exports = [
  {
    slug: 'it-parks-offices', name: 'IT parks & corporate offices', primaryKeyword: 'office cleaning services in chennai',
    title: 'Office Cleaning and Facility Staff in Chennai | Lifeline',
    description: 'Office cleaning, pantry, reception and facility staff for IT parks and corporate offices in Chennai and Tamil Nadu. WhatsApp +91 99622 99076 with floor area.',
    h1: 'Office Cleaning and Facility Staff for IT Parks in Chennai',
    tamil: 'ஐடி பார்க் மற்றும் அலுவலகங்களுக்கு பராமரிப்பு பணியாளர்கள்',
    summary: 'Lifeline Crew supplies office cleaning, pantry, reception, help desk and facility support staff to IT parks and corporate offices in Chennai, Coimbatore and other Tamil Nadu cities. This page is for the people who run the building; for software and support engineers, see our IT staffing page. Orders start at five people on one monthly invoice.',
    roles: [
      { group: 'Cleaning and pantry', items: ['Office cleaners', 'Washroom attendants', 'Pantry staff', 'Cafeteria helpers'] },
      { group: 'Front of house', items: ['Receptionists', 'Help desk executives', 'Mailroom assistants'] },
      { group: 'Facility support', items: ['Facility executives', 'Electricians', 'Plumbers', 'Multi-skilled technicians'] },
      { group: 'Movement and stores', items: ['Office assistants', 'Transport desk staff', 'Store assistants'] },
    ],
    models: [
      { model: 'Contract staffing', bestFor: 'Cleaning, pantry and reception desks that must be covered every working day, with relief included.', example: 'A 40,000 sq ft office in Guindy with a day crew and an evening crew on one invoice' },
      { model: 'Permanent placement', bestFor: 'Facility executives and technicians who need to know the building, its vendors and its history.', example: 'A corporate office in Nungambakkam hiring its own facility executive' },
      { model: 'Payroll outsourcing', bestFor: 'Support staff you already trust, when a vendor contract ends and you want to keep the people.', example: 'A software firm moving 15 long-serving pantry and office staff to a new payroll' },
    ],
    context: [
      'Attendance in offices now swings through the week. Tuesday to Thursday can be full while Friday is half empty, so a flat headcount wastes money on some days and fails on others. Share your badge data by weekday, and plan a core crew with part-time support on the busy days. Pantry use follows the same curve.',
      'Tenants and landlords split the work. In most IT parks the park operator cleans lobbies, lifts and grounds, while each tenant cleans its own floor. Get the line in writing, including the lift lobby on your floor, the washrooms if they are shared, and who carries waste to the collection point.',
      'Client audits reach the cleaning crew too. Companies handling customer data often need background checks, signed confidentiality terms, badge rules and escorted access to server or secure rooms for support staff. Tell us the audit standard before we shortlist, because documents take longer to collect than people do.',
    ],
    screening: ['Background check to the level your client contracts require', 'Comfort with lifts, access cards and visitor protocol', 'Polite Tamil or basic English for pantry and front desk posts', 'Trade certificate or licence for electricians', 'Agreement on phone and photo rules inside work areas'],
    faqs: [
      { q: 'How much does office cleaning cost in Chennai?', a: 'For contract crews, work from headcount, not from a rate per square foot. Each person costs at least the minimum wage, plus about 29% in statutory dues, the agency charge and 18% GST. Per-square-foot prices hide how many people will come. Ask for both the headcount and the shift hours.' },
      { q: 'Can one contract cover cleaning, pantry and reception?', a: 'Yes. A single contract with separate lines for each role is simple to manage and gives you shared relief. Keep the job descriptions separate, so that a receptionist is not asked to serve tea and a cleaner is not left at the desk. Each role has its own wage and skills.' },
      { q: 'Do you supply security staff for IT parks?', a: 'Not at present. Private security guards may be supplied only by an agency with a PSARA licence, and we do not offer guard supply. We can supply the other facility roles and work alongside the security agency that you or the park operator appoints.' },
      { q: 'How do we change agencies without losing good staff?', a: 'List the people you want to keep, check their notice and dues with the present contractor, and fix one transfer date. Ask for proof that PF and ESI are paid up to that date. The staff can then move to a new contract payroll with their existing PF account number.' },
    ],
    relatedIndustries: ['it-companies', 'office-staff', 'bpo-call-centres'], relatedCities: ['chennai', 'chengalpattu', 'coimbatore', 'madurai'],
  },
  {
    slug: 'apartments-gated-communities', name: 'Apartments & gated communities', primaryKeyword: 'apartment housekeeping services',
    title: 'Apartment Housekeeping Services in Tamil Nadu | Lifeline',
    description: 'Housekeeping, garden, maintenance and maid crews for apartment associations and gated communities in Tamil Nadu. WhatsApp +91 99622 99076 with your unit count.',
    h1: 'Apartment Housekeeping and Maintenance Staff',
    tamil: 'அடுக்குமாடி குடியிருப்புகளுக்கு பராமரிப்பு பணியாளர்கள்',
    summary: 'Lifeline Crew supplies housekeeping, gardening, maintenance and maid crews to apartment associations, villa communities and facility managers in Tamil Nadu. We quote by post and shift, so that a committee can compare agencies fairly. Orders start at five people. Send the number of towers, units, lifts and common areas, with your current headcount.',
    roles: [
      { group: 'Common areas', items: ['Corridor and stair cleaners', 'Basement and driveway cleaners', 'Waste segregation staff', 'Clubhouse attendants'] },
      { group: 'Grounds', items: ['Gardeners', 'Pool attendants', 'Play area cleaners'] },
      { group: 'Maintenance', items: ['Electricians', 'Plumbers', 'STP and pump operators', 'Lift lobby attendants'] },
      { group: 'Office and homes', items: ['Estate managers', 'Help desk staff', 'House maids for several flats'] },
    ],
    models: [
      { model: 'Contract staffing', bestFor: 'Associations that want one invoice, relief cover and no employees on the association\'s own books.', example: 'A 220-flat complex in Perumbakkam replacing four separate vendors with one crew' },
      { model: 'Permanent placement', bestFor: 'An estate manager who will serve several committees and hold the building\'s records.', example: 'A villa community in Coimbatore hiring its first full-time estate manager' },
      { model: 'Bulk hiring', bestFor: 'Handover, when a builder leaves and the association needs a full crew on one date.', example: 'A new gated community near Sriperumbudur starting operations with 25 people' },
    ],
    context: [
      'Most disputes in apartments begin with scope. "Daily cleaning" means one thing to a resident on the ninth floor and another to the crew. Fix the frequency for each area: corridors, stairs, lifts, terrace, basement, glass and drains. Put it on the notice board, so that residents, committee and staff judge the work by the same list.',
      'Waste is the job that cannot slip. Door collection, segregation into wet, dry and sanitary waste, and moving bins before the municipal vehicle arrives need fixed people and fixed times. Bigger complexes may also have composting or a sewage treatment plant, which needs an operator trained on that equipment, not a cleaner with spare time.',
      'Committees change every year or two. Keep a simple handover file with the contract, the wage sheet, monthly PF and ESI proof, the staff list and pending repairs. A new treasurer can then see at once whether the association\'s contractor is paying the staff properly, which is a risk the association also carries.',
    ],
    screening: ['Address proof and consent for police verification', 'Behaviour around children, elders and pets', 'Fitness for stairs where lifts are off limits to staff', 'STP, pump or electrical experience for technical posts', 'Agreement not to take private paid work during duty hours'],
    faqs: [
      { q: 'How many housekeeping staff does an apartment complex need?', a: 'Count tasks, not flats. Twelve floors of corridor at 25 minutes each take 300 minutes a day in one tower. With 420 productive minutes per person, one cleaner can manage a tower and its lobby. Add basement, waste, clubhouse and relief for weekly offs, and list each one as a post.' },
      { q: 'Does the association have to check PF and ESI?', a: 'It should. Where labour law treats the association as the principal employer, unpaid dues of contract workers can come back to it. Ask for the monthly PF and ESI payment proof with names, and match it with the attendance sheet before you release the invoice.' },
      { q: 'Do you also provide security for apartments?', a: 'No. Guards must come from an agency licensed under PSARA, and we do not supply them at present. Appoint a licensed security agency separately, and ask it for a copy of its Tamil Nadu licence. Our crew can follow the same gate register and ID system.' },
      { q: 'Is GST charged on apartment housekeeping?', a: 'A manpower or housekeeping invoice from a registered agency generally carries 18% GST. Whether your association can claim credit, or must charge GST on maintenance, depends on its turnover and the monthly amount per flat. Ask your auditor before the committee fixes the maintenance charge.' },
    ],
    relatedIndustries: ['hostels-service-apartments', 'it-parks-offices'], relatedCities: ['chennai', 'chengalpattu', 'coimbatore', 'kanchipuram'],
  },
];
