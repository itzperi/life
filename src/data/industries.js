// Industry page data for Lifeline Crew.
// Rules: docs/00-facts-and-rules.md. Tokens such as {{TURNAROUND}} render as "[to confirm]" chips.
// Employers named in `context` are local context only, never Lifeline clients.

module.exports = [
  {
    slug: "bpo-call-centres",
    name: "BPO & call centres",
    primaryKeyword: "call centre staffing agency chennai",
    title: "Telecaller Supply for BPOs and Call Centres | Lifeline",
    description: "Telecallers, HR, admin and reception staff for BPOs and call centres in Chennai, Coimbatore and Madurai. Tamil, Hindi and English calling teams. WhatsApp us.",
    h1: "Telecaller Supply for BPOs and Call Centres in Tamil Nadu",
    tamil: "கால் சென்டர்களுக்கு டெலிகாலர்கள்",
    summary: "Lifeline Crew supplies telecallers to BPOs and call centres in Tamil Nadu, on contract or in bulk, for calling in Tamil, English and Hindi. We also supply the staff around them: HR and recruitment assistants, receptionists, admin staff and housekeeping crews. Most seats are in Chennai, at Ambattur, Guindy and along OMR, with growing centres in Coimbatore, Madurai and Tiruchirappalli. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 with your process details.",
    roles: [
      {
        group: "Telecalling",
        items: [
          "Inbound telecallers",
          "Outbound telecallers",
          "Tamil and English telecallers",
          "Hindi telecallers",
          "Appointment and follow-up callers"
        ]
      },
      {
        group: "HR and admin",
        items: [
          "HR executives",
          "Contract recruiters",
          "Admin assistants",
          "Accounts assistants"
        ]
      },
      {
        group: "Front desk and floor",
        items: [
          "Receptionists",
          "Housekeeping staff",
          "Pantry staff"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Seasonal or client-linked campaigns, where the number of callers follows the client's contract.",
        example: "An Ambattur telesales unit adding 15 telecallers for a three-month insurance campaign"
      },
      {
        model: "Bulk hiring",
        bestFor: "New process launches that need a full training batch to join on the same date.",
        example: "A Madurai centre opening a 40-seat Tamil calling process for a telecom client"
      }
    ],
    context: [
      "Telecaller hiring in Tamil Nadu splits by language. Local campaigns need callers who switch easily between Tamil and English, and many national accounts also want Hindi. Telugu, Kannada and Malayalam speakers are in steady demand for south India desks. Madurai and Tiruchirappalli supply many Tamil callers, and some centres place a team there to hire closer to where people live.",
      "Early exits in the first 90 days are the main cost in this industry. Most come from night shifts, long commutes and targets the caller did not understand at hiring. We explain shift timings, cab drop policy, week-offs and incentive structure before the interview, not after it. Every telecaller gives a recorded voice sample, so you hear the person before you spend time on an interview.",
      "Women can work night shifts with their written consent and safe transport. Section 43 of the OSH Code allows work before 6 am and after 7 pm on those terms, subject to state rules (as of Nov 2026). Check the current Tamil Nadu notification for your type of establishment as well. Your cab, escort and drop policy should be ready before night-shift hiring begins."
    ],
    screening: [
      "Recorded voice sample in Tamil, English or Hindi",
      "Short call role-play with a difficult customer",
      "Written confirmation that the candidate accepts night or rotational shifts",
      "Distance from home to the centre and cab route coverage",
      "Previous calling experience checked through payslips or relieving letters"
    ],
    faqs: [
      {
        q: "Can you supply telecallers for night shifts?",
        a: "Yes. We ask about night work in the first call and confirm it again before the interview. For women on night shifts, the OSH Code requires their consent and safe transport, and Tamil Nadu rules add conditions, so share your cab and safety arrangements with us before we start sourcing."
      },
      {
        q: "How many telecallers can you supply for a new process?",
        a: "Batch size depends on language mix, shift and salary. A Tamil and English day-shift batch fills faster than a Hindi night-shift batch. Our turnaround is {{TURNAROUND}}[[, and our capacity for a single order is {{CAPACITY}}]]. Tell us the go-live date and the training start date, and we plan the drive backwards from there."
      },
      {
        q: "What if telecallers leave during training?",
        a: "Training dropouts are normal in this industry, so we plan for them from the start. We usually line up more people than the batch size, so the batch is full on day one. Replacement terms for people who leave after joining are {{REPLACEMENT}}. Tell us the same day someone stops coming."
      },
      {
        q: "Do contract telecallers get PF and ESI?",
        a: "They must. Contract telecallers are covered by EPF, and by ESI when their wages fall within the ESI limit. ESI applies to wages up to Rs 21,000 a month, with 3.25% paid by the employer and 0.75% by the employee (ESIC, as of Nov 2026). These costs are built into the monthly contract billing."
      },
      {
        q: "What is your fee for telecaller supply?",
        a: "Our fee is {{FEE}}. As market context, contract staffing in India is usually billed as salary plus statutory costs plus a service charge of 5% to 15% or more, with 18% GST, generally on the full invoice. Volume, language and shift type move the rate."
      }
    ],
    relatedIndustries: [
      "it-parks-offices",
      "office-staff",
      "ecommerce"
    ],
    relatedCities: [
      "chennai",
      "coimbatore",
      "madurai",
      "tiruchirappalli"
    ]
  },
  {
    slug: "office-staff",
    name: "Office staff",
    primaryKeyword: "office staff supply agency chennai",
    title: "Office Staff Supply Agency in Chennai, TN | Lifeline Crew",
    description: "Accounts, admin, HR, reception and telecalling staff for offices in Chennai and across Tamil Nadu, on contract or in bulk. Orders of 5 or more people. Call us.",
    h1: "Office Staff Supply in Chennai and Tamil Nadu",
    tamil: "அலுவலகப் பணிகளுக்கு நம்பகமான ஊழியர்கள்",
    summary: "Lifeline Crew supplies office staff on contract and in bulk to employers in Tamil Nadu: accounts assistants with Tally, admin assistants, HR executives, receptionists and telecallers, with housekeeping staff for the same office if you need them. Employers include trading companies, builders, CA and law offices, and corporate branch offices. Most requests come from Chennai, around Anna Nagar, T Nagar, Guindy and Ambattur, and from Coimbatore, Madurai and Salem. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076.",
    roles: [
      {
        group: "Accounts",
        items: [
          "Accounts assistants (Tally, GST)",
          "Billing assistants",
          "Accounts payable staff"
        ]
      },
      {
        group: "Admin and HR",
        items: [
          "Admin assistants",
          "Data entry staff",
          "HR executives",
          "Contract recruiters"
        ]
      },
      {
        group: "Reception and calling",
        items: [
          "Receptionists",
          "Front office staff",
          "Telecallers"
        ]
      },
      {
        group: "Office support",
        items: [
          "Housekeeping staff",
          "Pantry staff",
          "Office helpers"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Leave cover, records projects, audit season and teams you prefer to keep off your own payroll.",
        example: "A builder's office in Anna Nagar needing five admin and data entry staff for a six-month records project"
      },
      {
        model: "Bulk hiring",
        bestFor: "A new branch or back office where the whole support team must start in the same week.",
        example: "A trading company setting up a Coimbatore branch office with eight office staff"
      }
    ],
    context: [
      "Office roles look simple, yet a poor choice is costly because these people handle visitors, bills, records and client calls. Accounts assistants should be tested on Tally entries, GST invoice basics and bank reconciliation, not on CV wording. Admin staff who enter data are tested for typing speed and accuracy in English, and sometimes in Tamil. Receptionists are judged on spoken English and Tamil, phone manner and how they deal with a difficult visitor.",
      "Pay expectations for office staff differ sharply across Tamil Nadu. A receptionist in Guindy or on OMR expects more than one in Salem or Madurai, and commute time weighs heavily for women candidates. We match candidates to offices within a practical travel distance, because long bus rides are a frequent reason for resignations in the first few months.",
      "Office staff in shops and commercial establishments are covered by Tamil Nadu's minimum wage notifications, which were revised from 1 April 2026 (TN Labour Department, as of Nov 2026). Staff placed on an agency's payroll must be covered by PF and, for wages up to Rs 21,000 a month, by ESI (ESIC, as of Nov 2026). Check the current notified rate before you fix an offer."
    ],
    screening: [
      "Tally or Excel test for accounts candidates",
      "Typing speed and accuracy check for admin posts with data entry",
      "Spoken English and Tamil check for reception posts",
      "Recorded voice sample from telecallers",
      "Reference call on previous employment and reason for leaving",
      "Commute distance from home to your office"
    ],
    faqs: [
      {
        q: "Can you send a receptionist on short notice?",
        a: "As part of an order of five or more people, yes. Office posts follow our turnaround of {{TURNAROUND}}. Speed depends on your location, timings and salary. A Guindy office with a 9.30 to 6 schedule fills faster than one that needs Saturday evenings. For leave cover, a contract order avoids adding to your rolls."
      },
      {
        q: "Do you test accounts assistants before sending them?",
        a: "Yes, accounts candidates can take a Tally or Excel test before you meet them. A useful test covers voucher entry, a GST invoice and a simple bank reconciliation. Ask us for the result along with the profile, so you see actual skill rather than claims. For senior accounts posts, your own auditor or CA may want to run a second round."
      },
      {
        q: "What does it cost to take office staff on contract?",
        a: "Our charge is {{FEE}}. Contract staff are billed monthly as salary plus PF, ESI and a service charge, with 18% GST, generally on the full invoice. Market service charges are commonly quoted from 5% to 15% or more on top of wages. These are market figures, not our rates."
      },
      {
        q: "What if an office assistant does not fit the job?",
        a: "Tell us in the first week, with one or two examples of what went wrong. Our replacement terms are {{REPLACEMENT}}. Most mismatches come from a job description that left something out, such as Saturday work, cash handling or Hindi calls, so we go through your task list before we search."
      },
      {
        q: "Can one order mix different office roles?",
        a: "Yes. Our minimum is five people, and they can be any mix: two accounts assistants, one HR executive, one receptionist and one admin assistant, for example. You get one contact, one start plan and one monthly invoice with a separate line for each role."
      }
    ],
    relatedIndustries: [
      "it-parks-offices",
      "bpo-call-centres",
      "retail-showrooms"
    ],
    relatedCities: [
      "chennai",
      "coimbatore",
      "madurai",
      "salem"
    ]
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    primaryKeyword: "factory manpower supply tamil nadu",
    title: "Factory Helpers and Packers Supply in TN | Lifeline Crew",
    description: "Contract helpers, packers, housekeeping and time-office staff for factories in Ambattur, Gummidipoondi, Sriperumbudur, Hosur and Coimbatore. WhatsApp us today.",
    h1: "Factory Manpower Supply: Helpers, Packers and Housekeeping",
    tamil: "தொழிற்சாலைகளுக்கு உதவியாளர்கள் மற்றும் பேக்கர்கள்",
    summary: "Lifeline Crew supplies contract and bulk manpower to factories in Tamil Nadu: production helpers, loading helpers, packers, housekeeping crews and hostel wardens, with time-office, HR, accounts and admin staff for the plant office. We work with engineering, automobile, electronics, garment, pharma, plastics and food units. Requests come from Ambattur, Sriperumbudur and Gummidipoondi near Chennai, from Hosur, and from Coimbatore, Tiruppur and Salem. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 with your shift plan and headcount.",
    roles: [
      {
        group: "Shop-floor support",
        items: [
          "Production helpers",
          "Loading helpers",
          "Stores helpers"
        ]
      },
      {
        group: "Packing",
        items: [
          "Packing staff",
          "Carton and label packers",
          "Dispatch helpers"
        ]
      },
      {
        group: "Housekeeping and hostel",
        items: [
          "Shop-floor housekeeping staff",
          "Canteen cleaners",
          "Hostel wardens"
        ]
      },
      {
        group: "Plant office",
        items: [
          "Time-office assistants",
          "HR executives",
          "Accounts assistants",
          "Admin assistants"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Helpers, packers and cleaners on sites where orders swing month to month and headcount must flex.",
        example: "A plastics moulding unit in Thirumazhisai adding 12 helpers for a seasonal order"
      },
      {
        model: "Bulk hiring",
        bestFor: "A new line, plant expansion or added shift that needs a full support crew inducted together.",
        example: "A packaging plant in Hosur starting a third shift with 35 helpers and packers"
      }
    ],
    context: [
      "Tamil Nadu's manufacturing is spread across many estates, and each has its own labour pool. Around Chennai, Ambattur, Thirumazhisai and Gummidipoondi hold engineering, plastics and fabrication units, while Sriperumbudur and Oragadam are known for cars and electronics. Hosur sits close to Bengaluru. Coimbatore is known for pumps, motors and foundries, and Tiruppur for knitwear. Wage expectations for a helper differ from one estate to the next.",
      "Most factories run three eight-hour shifts or two twelve-hour shifts, and the rotation affects who will stay. Helpers and packers leave when the work turns out heavier, hotter or further away than they were told. We describe the load, the floor and the bus route before people travel. A growing share of helpers in the Chennai belt now come from other states, so accommodation, food and language need planning.",
      "Contract labour rules matter more on a factory floor than almost anywhere else. Under the OSH Code, a contractor with 50 or more contract workers needs a licence, and the principal employer can be held liable if the contractor defaults on PF or ESI (as of Nov 2026). Keep monthly challans and wage registers from every contractor you use.[[ Lifeline's own licence details are {{LICENCES}}.]]"
    ],
    screening: [
      "Age proof, so no one under 18 is sent to the shop floor",
      "Fitness for lifting and standing work",
      "Aadhaar, bank and nominee details for PF and ESI enrolment",
      "Acceptance of rotational shifts and the plant's location",
      "Basic safety habits: shoes, gloves and no phone near machines",
      "Label reading and counting for packers"
    ],
    faqs: [
      {
        q: "Can you supply helpers and packers on a contract basis?",
        a: "Yes. Helpers, packers and housekeeping staff are the roles most factories take on contract. They work on our payroll, and we handle wages, PF, ESI and attendance records while your team directs the work. Our turnaround is {{TURNAROUND}}. Share the shift timings, wage and number of heads, and we confirm availability before you commit."
      },
      {
        q: "Do we need a contract labour licence if we use your workers?",
        a: "It depends on numbers. Under the OSH Code, the 50-worker threshold applies to the contractor, so a contractor deploying 50 or more contract workers needs a licence (as of Nov 2026). State rules may add details. As principal employer, keep copies of the contractor's licence, wage records and PF and ESI challans.[[ Our licence status is {{LICENCES}}.]]"
      },
      {
        q: "How fast can you replace a helper who stops coming?",
        a: "People who vanish without notice are a real problem in factories, especially in the first month. Replacement terms for contract helpers and packers are {{REPLACEMENT}}. Agree on one or two standby names for each shift in the order itself, so one absence does not stop the work. Tell us the same day a worker goes missing, not at month end."
      },
      {
        q: "Which factory roles do you not supply?",
        a: "We supply helpers, packers, housekeeping staff, hostel wardens and plant office staff. We do not recruit people to run machines or do skilled trade work. If your order needs both, use a trade recruiter for the skilled posts and send us the support crew, with the same start date for everyone."
      },
      {
        q: "What wages should we offer factory helpers?",
        a: "The floor is the Tamil Nadu minimum wage for your industry schedule, revised from 1 April 2026 (TN Labour Department, as of Nov 2026). Above that, the local market decides. Helpers in the Ambattur and Sriperumbudur belts usually expect more than helpers in Salem or Madurai. Free food, transport or accommodation often matter as much as the cash figure."
      }
    ],
    relatedIndustries: [
      "logistics-warehousing",
      "ecommerce",
      "hostels-service-apartments"
    ],
    relatedCities: [
      "chennai",
      "tiruvallur",
      "hosur",
      "coimbatore"
    ]
  },
  {
    slug: "retail-showrooms",
    name: "Retail & showrooms",
    primaryKeyword: "showroom staff supply chennai",
    title: "Showroom Support Staff Supply in Chennai, TN | Lifeline",
    description: "Packing helpers, housekeeping, reception, telecalling and accounts staff for textile, jewellery and furniture showrooms in Chennai and Tamil Nadu. WhatsApp us.",
    h1: "Showroom and Retail Support Staff in Chennai and Tamil Nadu",
    tamil: "ஷோரூம்களுக்கு உதவிப் பணியாளர்கள்",
    summary: "Lifeline Crew supplies support staff on contract and in bulk to textile, jewellery, footwear, mobile, electronics and furniture showrooms in Tamil Nadu. Roles include packing-counter staff, store helpers, housekeeping crews, receptionists, telecallers for customer follow-up, and accounts and admin assistants. Requests come from T Nagar, Purasawalkam and Anna Nagar in Chennai, from Cross Cut Road in Coimbatore, and from the shopping streets of Madurai and Tirunelveli. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 before the season starts.",
    roles: [
      {
        group: "Packing and stock",
        items: [
          "Packing-counter staff",
          "Stock pickers",
          "Store helpers"
        ]
      },
      {
        group: "Housekeeping",
        items: [
          "Showroom housekeeping staff",
          "Washroom attendants"
        ]
      },
      {
        group: "Customer desk",
        items: [
          "Receptionists",
          "Telecallers for customer follow-up"
        ]
      },
      {
        group: "Back office",
        items: [
          "Accounts assistants",
          "Billing assistants",
          "Admin assistants",
          "Hostel wardens for staff hostels"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Seasonal packing, stock and cleaning staff for Deepavali, Pongal and the wedding season, when footfall jumps for a few weeks.",
        example: "A textile showroom in Purasawalkam adding 15 packing and stock helpers for the Deepavali rush"
      },
      {
        model: "Bulk hiring",
        bestFor: "New store openings that need the full support team trained before the launch date.",
        example: "A furniture chain opening a Coimbatore store with 20 helpers, housekeeping and office staff"
      }
    ],
    context: [
      "Retail demand in Tamil Nadu follows the festival calendar. Deepavali, Pongal, the Aadi sales and the wedding season bring short, intense peaks, especially for textile and jewellery showrooms. In Chennai, Ranganathan Street and Usman Road in T Nagar, Purasawalkam and Anna Nagar draw the biggest crowds. Coimbatore, Madurai, Tiruchirappalli and Tirunelveli have their own showroom streets. Support staff who join four to six weeks before a festival have time to learn the stock rooms.",
      "In peak weeks the queue forms at the packing counter and the stock room, not only on the sales floor. A slow packer keeps a paid customer waiting. Many large Chennai showrooms also house staff from the southern districts in hostels, and those hostels need a warden and cleaners of their own. Working hours, weekly offs and room conditions decide whether people stay until the festival.",
      "Shops come under the Tamil Nadu Shops and Establishments Act. State orders have allowed shops with 10 or more workers to stay open round the clock, with conditions. Under the same orders, women can work between 8 pm and 6 am only with written consent and employer transport. Check the current notification before planning late closing. Retail wages must also meet the shops minimum wage revised from 1 April 2026 (TN Labour Department, as of Nov 2026)."
    ],
    screening: [
      "Counting, folding and packing speed in a short trial",
      "Spoken Tamil for reception and customer calls, with English or Hindi where needed",
      "Tally or Excel test for accounts candidates",
      "Previous showroom employment checked with a reference call",
      "Willingness to work festival-season hours and Sundays"
    ],
    faqs: [
      {
        q: "How early should we book festival support staff?",
        a: "Book four to six weeks before the festival. That leaves time to select people and show them your stock rooms and packing counters. Requests made in Deepavali week are harder, because every showroom in T Nagar is looking for people at once. Our turnaround is {{TURNAROUND}} once the role details and pay are agreed."
      },
      {
        q: "Can women staff work in a showroom till 10 pm?",
        a: "Under Tamil Nadu's orders for shops and establishments, women may work between 8 pm and 6 am only with their written consent, and the employer must provide transport (as of Nov 2026). Check the current notification, because these orders are time-bound. Keep signed consent forms on file and plan drop arrangements before the festival rush begins."
      },
      {
        q: "Do you supply salespeople for the showroom floor?",
        a: "No. We supply the support side: packing, stock help, housekeeping, reception, telecalling, accounts and admin. Showrooms usually choose and train their own sales team, because product knowledge matters there. Moving packing, cleaning and stock work to a contract crew gives that team more time with customers."
      },
      {
        q: "What does seasonal retail staffing cost?",
        a: "Our seasonal staffing rate is {{FEE}}. Market context only: contract staff are billed as wages, plus PF and ESI, plus an agency service charge that vendors quote from 5% to 15% or more. GST of 18% generally applies to the full invoice. Short assignments of a few weeks often carry a higher charge than year-round contracts."
      },
      {
        q: "What if a packing helper leaves in the middle of the season?",
        a: "Mid-season exits hurt, so we try to prevent them by explaining hours, hostel and pay clearly before joining. If someone still leaves early, replacement terms are {{REPLACEMENT}}. For large showrooms, keeping one or two standby helpers during peak weeks is a practical safeguard. Tell us the same day someone stops coming."
      }
    ],
    relatedIndustries: [
      "office-staff",
      "ecommerce",
      "logistics-warehousing"
    ],
    relatedCities: [
      "chennai",
      "coimbatore",
      "madurai",
      "tirunelveli"
    ]
  },
  {
    slug: "hospitals-clinics",
    name: "Hospitals & clinics",
    primaryKeyword: "hospital support staff agency chennai",
    title: "Hospital Staff and Nurse Supply, Tamil Nadu | Lifeline",
    description: "Staff nurses, care attendants, housekeeping, reception, accounts and HR staff for hospitals and clinics across Tamil Nadu. Five or more people. WhatsApp us.",
    h1: "Hospital Staff Nurses and Support Staff in Tamil Nadu",
    tamil: "மருத்துவமனைகளுக்கு உதவிப் பணியாளர்கள்",
    summary: "Lifeline Crew supplies staff nurses, elder care attendants and support staff on contract and in bulk to hospitals, nursing homes, clinics and diagnostic centres in Tamil Nadu. Support roles are housekeeping, reception, admin, accounts, HR, telecalling for appointments, and general helpers. Requests come from Chennai's hospital zones around Greams Road, Vadapalani and Porur, from Vellore, and from Coimbatore, Madurai and Tiruchirappalli. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 to discuss your roster.",
    roles: [
      {
        group: "Nursing and care",
        items: [
          "Staff nurses",
          "Night duty nurses",
          "Elder care attendants"
        ]
      },
      {
        group: "Housekeeping",
        items: [
          "Ward housekeeping staff",
          "Washroom attendants",
          "Outpatient area cleaners",
          "Linen room helpers"
        ]
      },
      {
        group: "Front office",
        items: [
          "Receptionists",
          "Registration desk staff",
          "Telecallers for appointments"
        ]
      },
      {
        group: "Office",
        items: [
          "Accounts assistants",
          "Billing assistants",
          "Admin assistants",
          "HR executives"
        ]
      },
      {
        group: "General support",
        items: [
          "Stores helpers",
          "General helpers",
          "Hostel wardens for staff hostels"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Housekeeping, reception and helper posts that must be covered on every shift, with relief for weekly offs.",
        example: "A nursing home in Madurai adding five housekeeping staff during the monsoon fever season"
      },
      {
        model: "Bulk hiring",
        bestFor: "New wings or diagnostic branches that must open with a full support roster.",
        example: "A diagnostic chain opening a Tiruchirappalli branch with 12 reception, housekeeping and office staff"
      }
    ],
    context: [
      "Chennai is one of India's largest healthcare markets, with dense hospital zones around Greams Road, Vadapalani, Porur and the OMR and GST Road corridors. Vellore draws patients from across India because of its large medical college hospital. Coimbatore, Madurai and Tiruchirappalli have their own big private hospitals. In each of them, patients meet the reception desk and notice the floor long before they meet a doctor.",
      "Support work in a hospital has its own rules. Cleaners follow colour-coded mops and buckets, a fixed order from clean to dirty areas, and the hospital's own infection-control method. Reception staff handle worried families, and must know what they may and may not say about a patient. Tell us which protocols you teach at induction and what a person must already know on day one.",
      "Hospitals run round the clock, so support staff work nights and holidays too. Women on night duty are covered by the consent and safety conditions in Section 43 of the OSH Code and the state's rules (as of Nov 2026). Contract housekeeping and helper staff need PF, and ESI where wages are within Rs 21,000 a month (ESIC, as of Nov 2026). Hospitals also have their own minimum wage order in Tamil Nadu."
    ],
    screening: [
      "Comfort with hospital conditions, smells and dress rules",
      "Hepatitis B vaccination status where the hospital requires it",
      "Spoken Tamil, plus English or Hindi, for reception posts",
      "Recorded voice sample from telecallers for appointment desks",
      "Tally or Excel test for accounts candidates",
      "Acceptance of night duty and rotational shifts"
    ],
    faqs: [
      {
        q: "Which hospital roles do you supply?",
        a: "We supply registered staff nurses, elder care attendants, housekeeping, reception, registration, admin, accounts, HR, appointment telecalling and general helpers. We do not supply doctors, or pharmacy, laboratory and theatre staff. Hospitals should match each nurse's council registration on the council's own site before ward duty begins."
      },
      {
        q: "Can you send relief housekeeping staff for short leave cover?",
        a: "Yes, on a contract order. Write the order as posts for each shift, then add one-sixth for weekly offs, so relief is built in and not arranged each morning. For a sudden gap, give us the ward type and shift timings. Our turnaround is {{TURNAROUND}}, counted from written agreement."
      },
      {
        q: "What is the replacement policy if a support staff member leaves early?",
        a: "Our terms are {{REPLACEMENT}}. Night duty and ward conditions are the usual reasons people leave hospital housekeeping in the first month, so we explain both before joining. Ask any agency to put the replacement window, its conditions and its exclusions in writing before you sign an agreement."
      },
      {
        q: "Do NABH hospitals need anything extra from you?",
        a: "Usually a file for each contract worker: ID and address proof, police verification where asked, vaccination record, and proof of induction and training. Send us your document checklist before we shortlist, so that papers are complete when people arrive. Training on your own infection-control method stays with the hospital."
      },
      {
        q: "How do fees work for hospital support staff?",
        a: "Our fee is {{FEE}}. Contract support staff are billed monthly with wages, PF, ESI and a service charge, plus 18% GST, generally on the full invoice. Wages start from the hospital minimum wage order, which is higher than the one for shops and offices, so compare quotes on the wage line first."
      }
    ],
    relatedIndustries: [
      "hostels-service-apartments",
      "it-parks-offices",
      "office-staff"
    ],
    relatedCities: [
      "chennai",
      "vellore",
      "coimbatore",
      "madurai"
    ]
  },
  {
    slug: "hostels-service-apartments",
    name: "Hostels & service apartments",
    primaryKeyword: "hostel and service apartment staff chennai",
    title: "Hostel Warden and Housekeeping Staff in TN | Lifeline",
    description: "Hostel wardens, housekeeping, house maids and reception staff for hostels, PGs and service apartments in Chennai and Tamil Nadu, on contract or in bulk.",
    h1: "Staff for Hostels and Service Apartments in Chennai and Tamil Nadu",
    tamil: "விடுதிகள் மற்றும் சர்வீஸ் அபார்ட்மென்ட்களுக்கு பணியாளர்கள்",
    summary: "Lifeline Crew supplies staff on contract and in bulk to working women's and men's hostels, student hostels, PG accommodation, elder care homes and service apartments in Tamil Nadu. We supply resident and deputy wardens, housekeeping staff, house maids, elder care attendants, receptionists, helpers, and accounts and admin assistants. Demand is strongest near Chennai's IT corridor on OMR, around Guindy and T Nagar, near the hospitals in Vellore, and in Coimbatore. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 with your property details.",
    roles: [
      {
        group: "Wardens",
        items: [
          "Resident wardens (women and men)",
          "Deputy wardens",
          "Night wardens"
        ]
      },
      {
        group: "Housekeeping",
        items: [
          "Housekeeping staff",
          "Room attendants",
          "Washroom attendants"
        ]
      },
      {
        group: "Elder care homes",
        items: [
          "Elder care attendants",
          "Staff nurses for care homes"
        ]
      },
      {
        group: "Apartments and homes",
        items: [
          "House maids",
          "Laundry helpers",
          "General helpers"
        ]
      },
      {
        group: "Front desk and office",
        items: [
          "Receptionists",
          "Admin assistants",
          "Accounts assistants"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Housekeeping, house maids and helpers, where absence and turnover are frequent and cover must come quickly.",
        example: "A group of service apartments near a Vellore hospital needing six housekeeping staff"
      },
      {
        model: "Bulk hiring",
        bestFor: "A new property, or an operator taking over several buildings, where every post must be filled before residents arrive.",
        example: "An operator opening two OMR hostels with 18 wardens, housekeeping staff and receptionists"
      }
    ],
    context: [
      "Hostels and service apartments in Tamil Nadu cluster where people come for work, study or treatment. In Chennai that means OMR and Sholinganallur for IT staff, Guindy and T Nagar for working women, and the streets around large hospitals. Vellore's service apartments host patients' families for weeks at a time. Coimbatore has many student and working hostels near its colleges and industrial areas. Each type of property needs a different staff mix.",
      "Hostels and homes for women in Tamil Nadu must be registered with the District Collector under the Tamil Nadu Hostels and Homes for Women and Children (Regulation) Act, 2014. Inspections look at safety, staffing and records. Most operators put a woman warden in charge of a women's hostel and keep resident and staff registers up to date. Background checks on live-in staff matter more here than in most industries.",
      "The warden is the hardest post to fill well and the first one parents ask about. Look for calm, record-keeping and the ability to say no, not only for years of service. Agree on the room, food, night duty, weekly off and who takes over on that day. Living on site does not remove PF and ESI obligations for contract staff, and the hours still need to stay within the law."
    ],
    screening: [
      "Identity, address and a previous employer reference for wardens and live-in staff",
      "Documents for police verification where the property requires it",
      "Willingness to live in and the weekly off pattern",
      "Language: Tamil plus Hindi or English for properties with outstation residents",
      "Register-keeping and phone manner for wardens"
    ],
    faqs: [
      {
        q: "Can you supply a woman warden for a ladies hostel?",
        a: "Yes. We look for women with earlier hostel, school or institutional experience who can stay on site and handle residents, parents and staff. We check identity, address and previous employers before sending a profile. Our turnaround is {{TURNAROUND}}. Share the hostel's size, gate timings and whether the warden must live in."
      },
      {
        q: "Do you supply mess and kitchen staff for hostels?",
        a: "We supply cleaners and general helpers for the dining hall and wash area. We do not supply people to prepare the food, so keep that with your caterer or your own team. Many operators find this split easier to manage: one vendor answers for the food, and we answer for wardens, rooms and cleaning."
      },
      {
        q: "Does our women's hostel need registration?",
        a: "Yes. Under the Tamil Nadu Hostels and Homes for Women and Children (Regulation) Act, 2014, hostels and homes for women must be registered with the District Collector, and the rules prescribe the forms and conditions (as of Nov 2026). Registration is your responsibility as the operator. We supply staff; we do not handle the registration."
      },
      {
        q: "Can you supply housekeeping staff on contract?",
        a: "Yes. Contract housekeeping and laundry staff work on our payroll, and we manage their wages, PF, ESI and attendance. You receive one monthly invoice, and absence cover terms are {{REPLACEMENT}}. Our service charge is {{FEE}}. For comparison, vendors in the market quote a markup of 5% to 15% or more on wages, plus 18% GST."
      },
      {
        q: "What hours do hostel staff usually work?",
        a: "Hours depend on the role. Housekeeping works day shifts, with an early start for bathrooms before residents leave. Wardens stay on call through the night and need fixed rest time in the day. Working hours, overtime and the weekly off must stay within the law, so write them into the appointment letter."
      }
    ],
    relatedIndustries: [
      "hospitals-clinics",
      "apartments-gated-communities",
      "office-staff"
    ],
    relatedCities: [
      "chennai",
      "vellore",
      "coimbatore",
      "chengalpattu"
    ]
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    primaryKeyword: "ecommerce warehouse manpower chennai",
    title: "Pickers and Packers for E-commerce, Chennai | Lifeline",
    description: "Pickers, packers and warehouse helpers for e-commerce warehouses, dark stores and hubs in Chennai and Tamil Nadu. Bulk batches for sale events. WhatsApp us.",
    h1: "Pickers and Packers for E-commerce Warehouses in Tamil Nadu",
    tamil: "இ-காமர்ஸ் கிடங்குகளுக்கு பணியாளர்கள்",
    summary: "Lifeline Crew supplies pickers, packers and warehouse helpers to e-commerce sellers, marketplace warehouses, quick-commerce dark stores and hubs in Tamil Nadu. We also supply telecallers for order follow-up, admin staff for inventory and returns entry, and housekeeping crews. Most demand sits in Chennai's warehouse belts at Sriperumbudur, Oragadam and Red Hills, in dark stores across the city, and in Coimbatore. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 well before your peak.",
    roles: [
      {
        group: "Picking",
        items: [
          "Pickers",
          "Dark store pickers",
          "Returns sorting helpers"
        ]
      },
      {
        group: "Packing",
        items: [
          "Packers",
          "Gift and fragile item packers",
          "Labelling staff"
        ]
      },
      {
        group: "Helpers and housekeeping",
        items: [
          "Loading helpers",
          "Warehouse housekeeping staff"
        ]
      },
      {
        group: "Office and calling",
        items: [
          "Data entry staff",
          "Admin assistants",
          "Telecallers for order follow-up",
          "HR assistants"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Pickers, packers and helpers whose numbers follow monthly order volume and must flex quickly.",
        example: "A dark store in Velachery adding six pickers when it extends its hours"
      },
      {
        model: "Bulk hiring",
        bestFor: "Sale events and festival peaks, when warehouses add large temporary batches for a few weeks.",
        example: "A fulfilment warehouse near Sriperumbudur adding 120 packers for a Deepavali sale"
      }
    ],
    context: [
      "E-commerce demand in Tamil Nadu is driven by sale events. The weeks before Deepavali and the big online sales bring the sharpest peaks, followed by a dip in the new year. Warehouses on the Sriperumbudur–Oragadam corridor and around Red Hills serve the whole state, while dark stores sit inside Chennai's neighbourhoods. Coimbatore has its own regional hubs. Planning for a sale should start about two months ahead.",
      "Warehouse roles need speed and accuracy more than experience. Pickers and packers must read English product labels, use a handheld scanner and stay on their feet through a long shift. Helpers who sort returns need care with damaged items, since errors there cost money directly. A paid half-day trial on your own shelves tells you more than an interview.",
      "Night shifts are routine in large warehouses. Women can work them with written consent and safe transport under Section 43 of the OSH Code (as of Nov 2026). Pickers, packers and helpers on an agency's payroll are employees, so PF and ESI apply to them even when the contract lasts only for a sale."
    ],
    screening: [
      "Reading English labels and using a handheld scanner",
      "Counting and packing accuracy in a short trial",
      "Willingness for night shifts and standing work",
      "Bus route or shared transport to the warehouse",
      "Address proof and an emergency contact"
    ],
    faqs: [
      {
        q: "Can you supply 100 or more packers for a sale event?",
        a: "Large sale batches are possible with enough lead time. Share the headcount, shifts, site location and exact sale dates six to eight weeks ahead. Our turnaround is {{TURNAROUND}}[[, and our capacity for one order is {{CAPACITY}}]]. Transport from the city to the Sriperumbudur or Red Hills belt often decides how many people actually turn up."
      },
      {
        q: "Do you supply delivery riders?",
        a: "No. We supply people who work inside the warehouse or store: pickers, packers, loading helpers and housekeeping, with office and telecalling staff. For the last mile, use a delivery partner. Keep the handover point clear in both contracts, so that a missing parcel is not blamed on the packing table."
      },
      {
        q: "What happens if temporary staff do not turn up on day one?",
        a: "No-shows are common on short sale contracts, so we plan for them. We confirm each candidate the evening before joining and keep standby candidates ready for the first week. Replacement terms beyond that are {{REPLACEMENT}}. Free transport or a pickup point near a bus terminus also helps first-day turnout."
      },
      {
        q: "How is short-term warehouse staffing billed?",
        a: "Our billing terms are {{FEE}}. As market context, short-term warehouse staff are usually billed per head per day or per month, covering wages, statutory costs and a service charge of 5% to 15% or more, plus 18% GST, generally on the full invoice. Overtime during sale weeks is paid at the statutory overtime rate and billed separately."
      },
      {
        q: "Do warehouse staff need any certification?",
        a: "Pickers, packers and helpers need no formal certificate, only basic reading, fitness and willingness to work shifts. They do need an induction on your scanner, your aisles and your safety rules. Anyone who runs lifting equipment must be separately trained for it, so do not ask a helper to do that work."
      }
    ],
    relatedIndustries: [
      "logistics-warehousing",
      "retail-showrooms",
      "bpo-call-centres"
    ],
    relatedCities: [
      "chennai",
      "kanchipuram",
      "tiruvallur",
      "coimbatore"
    ]
  },
  {
    slug: "logistics-warehousing",
    name: "Logistics & warehousing",
    primaryKeyword: "logistics manpower supply chennai",
    title: "Warehouse Helpers and Packers Supply, Chennai | Lifeline",
    description: "Loading helpers, pickers, packers, housekeeping and office staff for warehouses, freight stations and transporters near Chennai and across Tamil Nadu. Call us.",
    h1: "Logistics and Warehousing Manpower Supply in Chennai and Tamil Nadu",
    tamil: "சரக்கு மற்றும் கிடங்கு நிறுவனங்களுக்கு பணியாளர்கள்",
    summary: "Lifeline Crew supplies loading helpers, pickers, packers and housekeeping crews to 3PL warehouses, container freight stations, transporters and cold chain sites in Tamil Nadu. We also supply accounts, admin, HR and telecalling staff for their offices. Demand centres on Chennai's port belt at Ennore, Manali and Madhavaram, on the Sriperumbudur corridor, and in Thoothukudi and Coimbatore. Our turnaround is {{TURNAROUND}}. WhatsApp or call +91 99622 99076 with your site and shift.",
    roles: [
      {
        group: "Loading and moving",
        items: [
          "Loading helpers",
          "Unloading helpers",
          "Stores helpers"
        ]
      },
      {
        group: "Picking and packing",
        items: [
          "Pickers",
          "Packers",
          "Repacking and labelling staff"
        ]
      },
      {
        group: "Site upkeep",
        items: [
          "Warehouse housekeeping staff",
          "Washroom attendants"
        ]
      },
      {
        group: "Office",
        items: [
          "Accounts assistants",
          "Admin assistants",
          "HR and time-office assistants",
          "Telecallers for dispatch follow-up"
        ]
      }
    ],
    models: [
      {
        model: "Contract staffing",
        bestFor: "Loading, picking and packing crews at warehouses and freight stations, where volume follows vessel schedules and client contracts.",
        example: "A freight station near Ennore adding a 10-person loading crew for a new client"
      },
      {
        model: "Bulk hiring",
        bestFor: "New warehouse handovers and 3PL contract starts, where a site must run at full strength from the first week.",
        example: "A 3PL taking over an Oragadam warehouse with 60 helpers, pickers and packers across three shifts"
      }
    ],
    context: [
      "Chennai's logistics work concentrates around its ports and highways. Container freight stations and yards cluster near Ennore, Manali and Madhavaram, close to Chennai Port, Kamarajar Port and Kattupalli. Large warehouses line the Sriperumbudur–Oragadam corridor along NH 48. Thoothukudi's V.O. Chidambaranar Port serves the south, and Coimbatore and Hosur have growing inland warehouses. Workers prefer sites near home, so location shapes availability.",
      "Count work, not heads. A crew plan starts with cartons or tonnes for each truck, the minutes allowed at the dock, and the number of trucks that arrive together. Two crews of six with staggered starts often clear more than one crew of fifteen that waits for the first lorry. Tell us the heaviest unit, the lifting aids on site and whether people work in cold rooms.",
      "Work runs around the clock at ports and in many warehouses. Loading crews often work long shifts, which must still respect daily and weekly hour limits and overtime pay rules. Contract labour licensing under the OSH Code starts at 50 contract workers per contractor (as of Nov 2026), a level many warehouse sites cross quickly. Keep PF and ESI challans for every contract worker on your site."
    ],
    screening: [
      "Fitness for lifting, with the heaviest load stated in advance",
      "Previous warehouse or freight station experience",
      "Label reading and counting for pickers and packers",
      "Willingness for night shifts and travel to the site",
      "ID papers ready for gate pass and police verification"
    ],
    faqs: [
      {
        q: "Can you supply loading helpers at short notice?",
        a: "Yes. Helpers are our fastest role, and our turnaround is {{TURNAROUND}}. Tell us the truck timings, the heaviest unit, the number of people for each shift and the nearest bus stop. If your site needs gate passes or police verification, start those papers with the order, because they can take longer than the search."
      },
      {
        q: "Which logistics roles do you not supply?",
        a: "We do not supply people to drive vehicles or run lifting equipment, or customs filing staff. Our part is the manual and office side: loading helpers, pickers, packers, housekeeping, accounts, admin, HR and telecalling. That keeps our screening honest, because each of those roles is one we recruit every time."
      },
      {
        q: "Can you run a full loading crew for our warehouse?",
        a: "Yes, as contract staffing. We supply the crew on our payroll and manage attendance, wages, PF and ESI, and replace absentees; replacement terms are {{REPLACEMENT}}. You direct the work and site safety. Crew size and shift pattern decide the cost, and our service charge is {{FEE}}. Share your expected daily volumes and we plan the headcount."
      },
      {
        q: "Who is responsible for the safety of contract loading helpers?",
        a: "Both parties. The contractor must train and equip its workers, while the principal employer controls the site, the equipment and the hazards. Under the OSH Code, the principal employer also has welfare and safety duties toward contract workers on its premises (as of Nov 2026). Keep an induction record, a PPE issue log and an incident register."
      },
      {
        q: "How many helpers do we need to unload a container?",
        a: "Work it out from your own numbers. Divide the cartons in the container by the cartons one person can move in an hour, then by the hours allowed. For example, 1,200 cartons at 60 an hour is 20 working hours, so five helpers need about four hours. Add relief for breaks and heavy items."
      }
    ],
    relatedIndustries: [
      "ecommerce",
      "manufacturing",
      "retail-showrooms"
    ],
    relatedCities: [
      "chennai",
      "tiruvallur",
      "kanchipuram",
      "thoothukudi"
    ]
  }
];
